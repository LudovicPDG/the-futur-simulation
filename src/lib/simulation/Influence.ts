import { hasConstantTerm, isComputableExpression, scoreAt, valueAt } from './event/EvolutionFunction';
import type { TranslationData as Translation } from './Translation';

/**
 * The influences a proof declares for its value, and the functional interpolation points that combine them. They are
 * stored in the desired value of the proof ("influences"), so that they are debated with it.
 */

/** A value of the simulation, of the same element or of another one. */
export interface LinkedValue {
	/** Its name in the functions. */
	symbol: string;
	element_id: string;
	element_name: Translation | string;
	value_name: Translation | string;
}

/** An independent variable or an unknown: declared inside the value, each of its parts is a function of t. */
export interface InfluenceVariable {
	symbol: string;
	name: Translation;
	value: string;
	uncertainty_up: string;
	uncertainty_down: string;
	veracity: string;
	relevance: string;
	originality: string;
}

/** An interpolation point of the value whose value is a function g(x) of the influences, at its date. */
export interface FunctionalPoint {
	date: number;
	expression: string;
}

export interface ProofInfluences {
	linked: LinkedValue[];
	variables: InfluenceVariable[];
	unknowns: InfluenceVariable[];
	/** One function for each interpolation point of the value (absent from the influences stored before them). */
	points?: FunctionalPoint[];
}

/** True when two dates of points are the same one. */
export function sameDate(a: number, b: number): boolean {
	return Math.abs(a - b) < 1e-3;
}

/** A variable and its own parameters at the date of the time machine. */
export function variableAt(variable: InfluenceVariable, year: number) {
	return {
		value: valueAt(variable.value, year),
		veracity: scoreAt(variable.veracity, year),
		relevance: scoreAt(variable.relevance, year),
		originality: scoreAt(variable.originality, year)
	};
}

/**
 * Why the influences and the functional points do not fit together, or undefined when they do: one point for each date
 * of the value, functions of the symbols only (never t), without constant term, every symbol used.
 */
export function findInfluenceError(points: FunctionalPoint[], symbols: string[], dates: number[]): string | undefined {
	const invalid = symbols.find((symbol) => !/^[a-zA-Z][a-zA-Z0-9_]*$/.test(symbol) || symbol === 't');
	if (invalid !== undefined) return `"${invalid}" is not a valid symbol (letters, digits and _, never "t").`;
	if (new Set(symbols).size !== symbols.length) return 'every influence needs its own symbol.';
	const missing = dates.find((date) => !points.some((point) => sameDate(point.date, date)));
	if (missing !== undefined) return `there is no function for the point of ${missing}.`;
	const extra = points.find((point) => !dates.some((date) => sameDate(point.date, date)));
	if (extra !== undefined) return `${extra.date} is not a date of the points of the value.`;
	for (const { date, expression } of points) {
		if (/\bt\b/.test(expression)) return `the function of ${date} uses t: it only takes the influences.`;
		if (!isComputableExpression(expression, symbols)) {
			return `the function of ${date} does not compile, or uses a symbol that is not declared.`;
		}
		if (hasConstantTerm(expression, symbols)) {
			return `the function of ${date} has a constant term: use an independent variable or an unknown.`;
		}
	}
	const unused = symbols.find((symbol) => !points.some(({ expression }) => new RegExp(`\\b${symbol}\\b`).test(expression)));
	if (unused !== undefined) return `the influence "${unused}" is not used in any function.`;
	return undefined;
}
