import { z } from 'zod';
import {
	findInfluenceError,
	findSymbolConflict,
	sameDate,
	type FunctionalPoint,
	type InfluenceVariable,
	type LinkedValue,
	type ProofInfluences
} from '$lib/simulation/Influence';
import { TranslationSchema } from '$lib/simulation/Translation';
import { curveExpression, curvesSchema, evolutionColumns, type CurveColumns, type CurvesInput } from '$lib/simulation/event/EvolutionType';
import { SCORE_COLUMNS, VALUE_RELEVANCE_COLUMN } from '$lib/simulation/Proof';

/** A value of the simulation the genie can take as an influence. */
export type LinkableValue = Omit<LinkedValue, 'symbol'>;

/** Every part of a variable is a function of t: its value, its uncertainty above and below, and its scores. */
const VARIABLE_COLUMNS: CurveColumns = {
	...evolutionColumns('The value of the variable at this date.'),
	veracity: SCORE_COLUMNS.veracity,
	relevance: VALUE_RELEVANCE_COLUMN,
	originality: {
		description:
			'The originality of the variable at this date: how new it is compared with the values of the simulation, from 0 (a copy of an existing value) to 100 (completely new).',
		min: 0,
		max: 100
	}
};

const SymbolSchema = z
	.string()
	.describe('The name of this influence in the functions: short, letters, digits and _ only, never "t", each one different.');

const VariableSchema = z.object({
	symbol: SymbolSchema,
	name: TranslationSchema.describe('What this variable is'),
	curves: curvesSchema(VARIABLE_COLUMNS)
});

export const InfluencesSchema = z.object({
	linked: z
		.array(z.object({ ref: z.string().describe('The "ref" of the value in the list given'), symbol: SymbolSchema }))
		.describe('The existing values of the simulation that influence the value'),
	variables: z
		.array(VariableSchema)
		.describe('Independent variables: not values of the simulation, they make the functions more readable'),
	unknowns: z
		.array(VariableSchema)
		.describe('Unknowns: factors that are not identified or cannot be explained, but that move the value'),
	points: z
		.array(
			z.object({
				date: z.number().describe('One of the dates of the interpolation points of the value, exactly as given'),
				expression: z
					.string()
					.describe(
						'A mathjs expression of the symbols of the influences only (never t), that gives the value at this date, e.g. "a + 1.5 * s + i"'
					)
			})
		)
		.describe(
			'The functional interpolation points of the value: one function of the influences for EACH date given. Empty when the value has no influence.'
		)
});

export const INFLUENCES_TASK = `Declare the influences of the value of a proof, and how they act on this value.
A proof may have no influence at all (the value only depends on the time): then give empty lists. Only declare influences that really determine the value.
There are three types: linked values (existing values of the simulation, of the same element or of another one: when they change, the value changes), independent variables (declared inside the value, they make the functions more readable) and unknowns (factors not identified, but that move the value). Every part of a variable or of an unknown is a function of the time t, given as interpolation points: its value, its uncertainty above and below, its veracity, its relevance and its originality.
The value is drawn through interpolation points: when it has influences, each point is not a number but a function of the influences, which gives the value at its date. Give one function for each date of the interpolation points of the value. Each function only takes the symbols (the time is the date of its point), and together the functions use every declared symbol. With the values of the influences at its date, a function must give about the value the proof proposes at this date. A function cannot have a constant term: use an independent variable or an unknown instead.
The other proofs of the same value may already declare influences: the symbols they use are given. In one value, a symbol always stands for the same thing: reuse the symbol of an influence that already exists (the same value of the simulation, or the same variable or unknown), and never give an existing symbol to something else.`;

/** The influences as stored, or the reason why the answer of the genie cannot be used. */
export function toInfluences(
	answer: z.infer<typeof InfluencesSchema>,
	values: Map<string, LinkableValue>,
	dates: number[],
	/** The influences of the other proofs of the same value: a symbol stands for the same thing in all of them. */
	others: ProofInfluences[] = []
): { influences?: ProofInfluences; error?: string } {
	const symbols = [...answer.linked, ...answer.variables, ...answer.unknowns].map((item) => item.symbol);
	if (symbols.length === 0) return {};
	const unknownRef = answer.linked.find((item) => !values.has(item.ref));
	if (unknownRef) return { error: `there is no value with the ref "${unknownRef.ref}".` };
	const error = findInfluenceError(answer.points, symbols, dates);
	if (error) return { error };

	const variable = ({ symbol, name, curves }: z.infer<typeof VariableSchema>): InfluenceVariable => {
		const column = (key: string) => curveExpression(curves as CurvesInput, key, VARIABLE_COLUMNS[key]);
		return {
			symbol,
			name,
			value: column('value'),
			uncertainty_up: column('uncertainty_above'),
			uncertainty_down: column('uncertainty_below'),
			veracity: column('veracity'),
			relevance: column('relevance'),
			originality: column('originality')
		};
	};
	// Each function is kept at the exact date of the point of the value.
	const points: FunctionalPoint[] = dates.map((date) => ({
		date,
		expression: answer.points.find((point) => sameDate(point.date, date))!.expression
	}));
	const influences: ProofInfluences = {
		linked: answer.linked.map(({ ref, symbol }) => ({ symbol, ...values.get(ref)! })),
		variables: answer.variables.map(variable),
		unknowns: answer.unknowns.map(variable),
		points
	};
	const conflict = findSymbolConflict(influences, others);
	return conflict ? { error: conflict } : { influences };
}
