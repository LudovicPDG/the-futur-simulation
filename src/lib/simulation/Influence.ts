import {
	buildEvolutionFunction,
	type EvolutionComponent,
	functionalValueAt,
	hasConstantTerm,
	isComputableExpression,
	parseEvolutionValue,
	scoreAt,
	valueAt
} from './event/EvolutionFunction';
import type { TranslationData as Translation } from './Translation';
import { resolveValueFunctions } from './ProofResolution';
import type { ProofData } from './Proof';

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

/**
 * The value of a linked value that is a property of its element, as an evolution (a number is a constant one);
 * undefined when it is not found.
 */
export function linkedEvolutionOf(elements: object[], linked: LinkedValue): EvolutionComponent[] | undefined {
	const element = elements.find((each) => (each as { id?: unknown }).id === linked.element_id) as
		| Record<string, unknown>
		| undefined;
	if (!element || typeof linked.value_name !== 'string' || !(linked.value_name in element)) return undefined;
	const raw = element[linked.value_name];
	if (typeof raw === 'number' && Number.isFinite(raw)) {
		return [{ function: String(raw), weight: 1, uncertainty_down: '0', uncertainty_up: '0' }];
	}
	return parseEvolutionValue(raw)?.evolution;
}

/** The numeric value, at the year, of a linked value that is a property of its element; undefined when it is not found. */
export function linkedValueAt(elements: object[], linked: LinkedValue, year: number): number | undefined {
	const evolution = linkedEvolutionOf(elements, linked);
	const value = evolution ? buildEvolutionFunction(evolution)(year) : Number.NaN;
	return Number.isFinite(value) ? value : undefined;
}

/** The veracity, relevance and originality of a linked value, as functions of t: those its proofs vote for. */
export function linkedScoresOf(elements: object[], linked: LinkedValue) {
	const name = (value: unknown): string[] =>
		typeof value === 'string'
			? [value.toLowerCase()]
			: typeof value === 'object' && value !== null
				? Object.values(value).filter((each): each is string => typeof each === 'string').map((each) => each.toLowerCase())
				: [];
	const keys = name(linked.value_name);
	const proofs = elements.filter((each) => {
		const proof = each as { type?: unknown; fact_id?: unknown; parent_proof_id?: unknown; value_name?: unknown };
		return (
			proof.type === 'proof' &&
			proof.fact_id === linked.element_id &&
			!proof.parent_proof_id &&
			name(proof.value_name).some((key) => keys.includes(key))
		);
	}) as ProofData[];
	const { veracity, relevance, originality } = resolveValueFunctions(proofs);
	return { veracity, relevance, originality };
}

/** The Shapley value of an influence (its contribution to the value) and its share of the influence, from 0 to 100. */
export interface InfluenceWeight {
	shapley: number | undefined;
	percentage: number;
}

/** Above this number of influences, the contributions are estimated from random orders instead of all the subsets. */
const EXACT_LIMIT = 10;
const SAMPLED_ORDERS = 2000;

/**
 * The Shapley values and the percentages of influence of the influences of a proof at the moment t. An influence that
 * is left out takes its reference: 0, or 1 when 0 makes the calculation impossible. Without a value for every influence,
 * or when the calculation stays impossible, or when every contribution is 0, they share the percentage equally.
 */
export function influenceWeights(
	points: FunctionalPoint[] | undefined,
	values: Record<string, number | undefined>,
	t: number
): Record<string, InfluenceWeight> {
	const symbols = Object.keys(values);
	const n = symbols.length;
	const equal = () =>
		Object.fromEntries(symbols.map((symbol) => [symbol, { shapley: undefined, percentage: n > 0 ? 100 / n : 0 }]));
	if (!points || points.length === 0 || n === 0 || symbols.some((symbol) => !Number.isFinite(values[symbol]))) {
		return equal();
	}
	const actual = values as Record<string, number>;
	const calculate = (scope: Record<string, number>) => functionalValueAt(points, scope, t);
	// The reference of an influence: 0, or 1 when 0 makes the function impossible to calculate.
	const reference: Record<string, number> = {};
	for (const symbol of symbols) reference[symbol] = Number.isFinite(calculate({ ...actual, [symbol]: 0 })) ? 0 : 1;
	const worth = (kept: Set<string>) =>
		calculate(Object.fromEntries(symbols.map((symbol) => [symbol, kept.has(symbol) ? actual[symbol] : reference[symbol]])));

	const contribution: Record<string, number> = Object.fromEntries(symbols.map((symbol) => [symbol, 0]));
	if (n <= EXACT_LIMIT) {
		const factorial = (k: number): number => (k <= 1 ? 1 : k * factorial(k - 1));
		const cache = new Map<number, number>();
		const worthOf = (mask: number) => {
			let known = cache.get(mask);
			if (known === undefined) {
				known = worth(new Set(symbols.filter((_, bit) => mask & (1 << bit))));
				cache.set(mask, known);
			}
			return known;
		};
		for (let mask = 0; mask < 1 << n; mask++) {
			const size = [...Array(n).keys()].filter((bit) => mask & (1 << bit)).length;
			for (let bit = 0; bit < n; bit++) {
				if (mask & (1 << bit)) continue;
				const weight = (factorial(size) * factorial(n - size - 1)) / factorial(n);
				contribution[symbols[bit]] += weight * (worthOf(mask | (1 << bit)) - worthOf(mask));
			}
		}
	} else {
		// A fixed seed: the same influences always give the same estimate.
		let seed = 12345;
		const random = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
		for (let round = 0; round < SAMPLED_ORDERS; round++) {
			const order = [...symbols];
			for (let i = n - 1; i > 0; i--) {
				const j = Math.floor(random() * (i + 1));
				[order[i], order[j]] = [order[j], order[i]];
			}
			const kept = new Set<string>();
			let before = worth(kept);
			for (const symbol of order) {
				kept.add(symbol);
				const after = worth(kept);
				contribution[symbol] += (after - before) / SAMPLED_ORDERS;
				before = after;
			}
		}
	}
	const total = symbols.reduce((sum, symbol) => sum + Math.abs(contribution[symbol]), 0);
	if (!Number.isFinite(total)) return equal();
	// No contribution at all: the Shapley values are really 0, and the percentage is shared equally.
	if (total === 0) return Object.fromEntries(symbols.map((symbol) => [symbol, { shapley: 0, percentage: 100 / n }]));
	return Object.fromEntries(
		symbols.map((symbol) => [symbol, { shapley: contribution[symbol], percentage: (Math.abs(contribution[symbol]) / total) * 100 }])
	);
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
