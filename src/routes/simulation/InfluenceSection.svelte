<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import type { ValueInfluence } from './ValueParameters.svelte';
	import {
		influenceWeights,
		linkedEvolutionOf,
	linkedScoresOf,
	linkedValueAt,
		variableAt,
		type InfluenceVariable,
	type LinkedValue,
		type ProofInfluences
	} from '$lib/simulation/Influence';
	import { scoreAt } from '$lib/simulation/event/EvolutionFunction';
	import { getLocale } from '$lib/paraglide/runtime';
	import { SCORE_THRESHOLD } from '$lib/simulation/CountThreshold';
	import { splineExpression } from '$lib/simulation/event/EvolutionFunction';
	import DatedValue from './DatedValue.svelte';
	import ScoreFunction from './ScoreFunction.svelte';

	let {
		relations = [],
		influences,
		year,
		format,
		elements = []
	}: Partial<Pick<ValueInfluence, 'relations'>> & {
		/** The elements of the simulation at the date, to read the values of the linked values. */
		elements?: object[];
		influences?: ProofInfluences;
		/** The date of the time machine, as a decimal year. */
		year: number;
		format: (value: unknown) => string;
	} = $props();

	/** The influences are shown on demand. */
	let shown = $state(false);
	/** The values of the simulation that influence this one, through its links. */
	const linked = $derived(
		relations.flatMap(({ relation, entries }) => entries.map((entry) => ({ relation, entry })))
	);
	const count = $derived(
		linked.length +
			(influences?.linked.length ?? 0) +
			(influences?.variables.length ?? 0) +
			(influences?.unknowns.length ?? 0)
	);

	/** The Shapley value and the percentage of every influence, at the date of the time machine. */
	const weights = $derived.by(() => {
		const values: Record<string, number | undefined> = {};
		for (const item of influences?.linked ?? []) values[item.symbol] = linkedValueAt(elements, item, year);
		for (const item of [...(influences?.variables ?? []), ...(influences?.unknowns ?? [])]) {
			values[item.symbol] = variableAt(item, year).value;
		}
		return influenceWeights(influences?.points, values, year);
	});

	/** The values of the influences at the moment t. */
	function valuesAt(t: number): Record<string, number | undefined> {
		const values: Record<string, number | undefined> = {};
		for (const item of influences?.linked ?? []) values[item.symbol] = linkedValueAt(elements, item, t);
		for (const item of [...(influences?.variables ?? []), ...(influences?.unknowns ?? [])]) {
			values[item.symbol] = variableAt(item, t).value;
		}
		return values;
	}

	/** The dates where the weights are calculated for the curves: the interpolation points of the value itself. */
	const dates = $derived(
		[...new Set((influences?.points ?? []).map((point) => point.date))].sort((a, b) => a - b)
	);

	/**
	 * The function of t of the Shapley value or of the percentage of an influence, as a spline through the weights
	 * calculated at the dates. Only built when its chart is shown.
	 */
	function weightFunction(symbol: string, part: 'shapley' | 'percentage'): string {
		const points: [number, number][] = [];
		for (const date of dates) {
			const own = influenceWeights(influences?.points, valuesAt(date), date)[symbol];
			const value = own?.[part];
			// A Shapley value that cannot be calculated at a date leaves a gap: the spline goes through the others.
			if (value !== undefined && Number.isFinite(value)) points.push([date, value]);
		}
		return splineExpression({ points, before: null, after: null });
	}

	function number(value: number): string {
		return Number.isFinite(value)
			? new Intl.NumberFormat(getLocale(), { maximumSignificantDigits: 4 }).format(value)
			: '—';
	}

	function percent(score: number): string {
		return Number.isFinite(score) ? `${Math.round(score)}%` : '—';
	}
</script>

<!-- How much an influence weighs on the value: its Shapley value and its share. -->
{#snippet weight(symbol: string)}
	{@const own = influences?.points ? weights[symbol] : undefined}
	{#if own}
		<dl class="influence-weight">
			<div>
				<dt>{m.simulation_influence_shapley()}</dt>
				<dd>{own.shapley === undefined ? '—' : number(own.shapley)}</dd>
				<ScoreFunction expression={() => weightFunction(symbol, 'shapley')} fit />
			</div>
			<div>
				<dt>{m.simulation_influence_percentage()}</dt>
				<dd>{percent(own.percentage)}</dd>
				<ScoreFunction expression={() => weightFunction(symbol, 'percentage')} />
			</div>
		</dl>
	{/if}
{/snippet}

<!-- A score of a variable: its value at the date of the time machine, and its function of t. -->
{#snippet variableScore(label: string, score: number, expression: string)}
	<div>
		<dt>{label}</dt>
		<dd>{percent(score)}</dd>
		<ScoreFunction {expression} threshold={SCORE_THRESHOLD} />
	</div>
{/snippet}

<!-- A linked value: its value with its uncertainties, then its veracity, relevance and originality, as functions of t. -->
{#snippet linkedParameters(item: LinkedValue)}
	{@const evolution = linkedEvolutionOf(elements, item)}
	{@const scores = linkedScoresOf(elements, item)}
	{#if evolution}
		<DatedValue {evolution} {year} />
	{/if}
	{#if scores.veracity || scores.relevance || scores.originality}
		<dl class="influence-scores">
			{#if scores.veracity}
				{@render variableScore(m.simulation_veracity_label(), scoreAt(scores.veracity, year), scores.veracity)}
			{/if}
			{#if scores.relevance}
				{@render variableScore(`${m.proof_relevance()}:`, scoreAt(scores.relevance, year), scores.relevance)}
			{/if}
			{#if scores.originality}
				{@render variableScore(m.simulation_originality_label(), scoreAt(scores.originality, year), scores.originality)}
			{/if}
		</dl>
	{/if}
{/snippet}

{#snippet variableList(title: string, items: InfluenceVariable[] | undefined)}
	<h5>{title}</h5>
	{#if items && items.length > 0}
		<ul class="influence-list">
			{#each items as item}
				{@const now = variableAt(item, year)}
				<li class="relation-entry variable">
					<span><code>{item.symbol}</code> {format(item.name)}</span>
					{@render weight(item.symbol)}
					<!-- Every part of a variable is a function of t: its value with its uncertainty, then its scores. -->
					<DatedValue
						evolution={[
							{
								function: item.value,
								weight: 1,
								uncertainty_down: item.uncertainty_down,
								uncertainty_up: item.uncertainty_up
							}
						]}
						{year}
					/>
					<dl class="influence-scores">
						{@render variableScore(m.simulation_veracity_label(), now.veracity, item.veracity)}
						{@render variableScore(`${m.proof_relevance()}:`, now.relevance, item.relevance)}
						{@render variableScore(m.simulation_originality_label(), now.originality, item.originality)}
					</dl>
				</li>
			{/each}
		</ul>
	{:else}
		<p class="influence-empty">—</p>
	{/if}
{/snippet}

<!-- A value without influence has no Influence button. -->
{#if count > 0}
	<section class="influence-section">
		<button type="button" class="influence-toggle" aria-expanded={shown} onclick={() => (shown = !shown)}>
			<span class="chevron" aria-hidden="true">▸</span>
			<span class="label">{m.simulation_influence()}</span>
			<span class="count">{count}</span>
		</button>
		{#if shown}
			<div>
				<h6>{m.simulation_influence()}</h6>
				<h5>{m.simulation_influence_linked()}</h5>
				{#if linked.length > 0 || influences?.linked.length}
					<ul class="influence-list">
						{#each influences?.linked ?? [] as item}
							<li class="relation-entry variable">
									<span><code>{item.symbol}</code> {format(item.element_name)} · {format(item.value_name)}</span>
								{@render weight(item.symbol)}
								{@render linkedParameters(item)}
							</li>
						{/each}
						{#each linked as { relation, entry }}
							<li class="relation-entry">
								<span>{entry.from} → {entry.to}</span>
								<span class="relation-impact">
									{m.simulation_field_impact()}: <strong>{format(entry.impact)}</strong>
								</span>
								<span class="relation-name" title={format(relation.description)}>{format(relation.name)}</span>
							</li>
						{/each}
					</ul>
				{:else}
					<p class="influence-empty">—</p>
				{/if}
				{@render variableList(m.simulation_influence_variables(), influences?.variables)}
				{@render variableList(m.simulation_influence_unknowns(), influences?.unknowns)}
			</div>
		{/if}
	</section>
{/if}

<style>
	/* A discreet neutral frame, to tell the influences apart from the rest of the value or of the proof. */
	.influence-section {
		/* The value around it keeps the line breaks of its text: here they would add empty lines. */
		white-space: normal;
		margin: 10px 0;
		padding: 6px 8px;
		border: 1px solid rgb(148 163 184 / 35%);
		border-radius: 8px;
		background: rgb(148 163 184 / 6%);
	}

	.influence-toggle {
		display: flex;
		align-items: center;
		gap: 8px;
		width: 100%;
		padding: 2px;
		color: #cbd5e1;
		background: transparent;
		border: 0;
		border-radius: 4px;
		font-size: 11px;
		font-weight: 600;
		text-align: left;
		cursor: pointer;
		transition: background 0.15s, border-color 0.15s;
	}

	.influence-toggle:hover {
		background: rgb(148 163 184 / 12%);
	}

	.influence-toggle:focus-visible {
		outline: 2px solid #94a3b8;
		outline-offset: 2px;
	}

	.chevron {
		color: #94a3b8;
		transition: transform 0.15s;
	}

	.influence-toggle[aria-expanded='true'] .chevron {
		transform: rotate(90deg);
	}

	.label {
		flex: 1;
	}

	.count {
		min-width: 18px;
		padding: 0 6px;
		color: #cbd5e1;
		background: rgb(148 163 184 / 18%);
		border-radius: 999px;
		font-variant-numeric: tabular-nums;
		text-align: center;
	}

	h5,
	h6 {
		margin: 8px 0 4px;
		color: #cbd5e1;
		font-size: 11px;
	}

	h6 {
		color: #94a3b8;
		font-size: 10px;
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}

	.influence-list {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.relation-entry {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 3px 8px;
		margin-bottom: 6px;
		padding: 6px 8px;
		border-left: 3px solid #64748b;
		border-radius: 4px;
		background: rgb(148 163 184 / 8%);
	}

	.relation-entry.variable {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.influence-weight {
		grid-column: 1 / -1;
		display: flex;
		flex-direction: column;
		gap: 4px;
		margin: 0;
		font-size: 11px;
	}

	.influence-weight div {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 4px 6px;
	}

	.influence-weight dt {
		opacity: 0.7;
	}

	.influence-weight dd {
		margin: 0;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.influence-scores {
		display: flex;
		flex-direction: column;
		gap: 4px;
		margin: 0;
		font-size: 11px;
	}

	.influence-scores div {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 4px 6px;
	}

	.influence-scores dt {
		opacity: 0.7;
	}

	.influence-scores dd {
		margin: 0;
		font-variant-numeric: tabular-nums;
	}

	.relation-name {
		grid-column: 1 / -1;
		font-size: 11px;
		opacity: 0.7;
	}

	.relation-impact {
		color: #94a3b8;
		font-size: 11px;
		white-space: nowrap;
	}

	.influence-empty {
		margin: 0;
		color: #94a3b8;
	}

	:global(body.light) .influence-toggle {
		color: #334155;
	}

	:global(body.light) .chevron,
	:global(body.light) .count {
		color: #475569;
	}

	:global(body.light) h5 {
		color: #475569;
	}

	:global(body.light) h6,
	:global(body.light) .influence-empty,
	:global(body.light) .relation-impact {
		color: #64748b;
	}
</style>
