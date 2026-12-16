<script lang="ts">
	import type { ProofData } from '$lib/simulation/Proof';
	import type { RelationData } from '$lib/simulation/Relation';
	import * as m from '$lib/paraglide/messages';
	import ProofList from './ProofList.svelte';
	import ScoreFunction from './ScoreFunction.svelte';
	import { RELATION_IMPACT_THRESHOLD, SCORE_THRESHOLD } from '$lib/simulation/CountThreshold';

	/** A change made by a relation on the value: the property it comes from, its impact. */
	export interface RelationInfluenceEntry {
		from: string;
		to: string;
		impact: number;
	}

	/** An independent variable or an unknown declared inside the value. */
	export interface InfluenceVariable {
		name: string;
		value: string;
	}

	export interface ValueInfluence {
		/** Veracity now and its uncertainty, already formatted. */
		veracity: string | null;
		uncertainty: string | null;
		/** True for an evolution: it has no general uncertainty, only the one above and below its function. */
		hideUncertainty?: boolean;
		/** Originality of the relation (for its values) or of the latest proof of the value. */
		originality: string | null;
		/** How much a value of a relation counts in the final score (only for a value of a relation). */
		percentage?: string | null;
		/** Relevance of an entry of a list in its list (only for a value in a list). */
		relevance?: string | null;
		/** Impact of the value: the one of its relation, or of its latest proof. */
		impact?: string | null;
		/** Number of people impacted by the value now (already formatted), from its proofs. */
		peopleImpacted?: string | null;
		/** Every proof, to find the sub-proofs, and the top-level proofs of this value (newest first). */
		allProofs: (ProofData & { id: string })[];
		proofs: (ProofData & { id: string })[];
		relations: { relation: RelationData; entries: RelationInfluenceEntry[] }[];
		/** The independent variables and the unknowns of the value. */
		variables?: InfluenceVariable[];
		unknowns?: InfluenceVariable[];
		/** The expression that combines the influences. */
		expression?: string;
		/** The date of the time machine, as a decimal year. */
		year: number;
		/** Veracity, uncertainty, impact and originality as functions of t (expressions). */
		functions?: { veracity?: string; uncertainty?: string; impact?: string; people_impacted?: string; relevance?: string; originality?: string; percentage?: string };
		/** Existence of the element and color of the value: the evolutions of the proofs are drawn like the value. */
		existence?: unknown;
		accent?: { dark: string; light: string };
		/** The scores of the value under their threshold (veracity, impact, originality): they take it out of the votes. */
		belowThreshold?: string[];
		/** True when the impact is the ratio of a relation (threshold 0.1) and not a score from 0 to 100. */
		relationImpact?: boolean;
		/** Ask the genie for a new proof / a new relation of this value. */
		addProof?: () => void;
		addRelation?: () => void;
	}

	let {
		info,
		format,
		label
	}: { info: ValueInfluence; format: (value: unknown) => string; label?: string } = $props();

	/** The proof system can be hidden to keep only the scores. */
	let showProofs = $state(false);
	/** The links that influence the value can be shown on demand. */
	let showInfluence = $state(false);
	/** The values of the simulation that influence this one, through its links. */
	const linked = $derived(
		info.relations.flatMap(({ relation, entries }) => entries.map((entry) => ({ relation, entry })))
	);
	const influenceCount = $derived(
		linked.length + (info.variables?.length ?? 0) + (info.unknowns?.length ?? 0)
	);
</script>

<!-- A score as a card with a gauge from 0 to 100, like the scores of a desired value in the proofs. -->
{#snippet score(key: string, label: string, text: string | null | undefined, fn: string | undefined)}
	{@const isCount = key === 'people_impacted'}
	{@const value = parseFloat(text?.match(/-?\d+(\.\d+)?/)?.[0] ?? '')}
	<div class="score {key}" class:below={info.belowThreshold?.includes(key)}>
		<dt>{label}</dt>
		<dd>
			<strong>{text ?? '—'}</strong>
			{#if Number.isFinite(value) && !isCount}
				<span class="gauge" aria-hidden="true">
					<span style:width="{Math.min(100, Math.max(0, value))}%"></span>
				</span>
			{/if}
		</dd>
		{#if fn && key !== 'originality'}<ScoreFunction expression={fn} fit={isCount || (key === 'impact' && !!info.relationImpact)} unit={isCount ? m.simulation_people_unit() : undefined} threshold={key === 'uncertainty' || key === 'percentage' || isCount ? undefined : key === 'impact' && info.relationImpact ? RELATION_IMPACT_THRESHOLD : SCORE_THRESHOLD} />{/if}
	</div>
{/snippet}

{#snippet variableList(title: string, items: InfluenceVariable[] | undefined)}
	<h5>{title}</h5>
	{#if items && items.length > 0}
		<ul class="influence-list">
			{#each items as item}
				<li class="relation-entry">
					<span>{item.name}</span>
					<strong>{item.value}</strong>
				</li>
			{/each}
		</ul>
	{:else}
		<p class="influence-empty">—</p>
	{/if}
{/snippet}

<details class="value-parameters">
	<summary>
		<span>{label ?? m.simulation_value_parameters()}</span>
		{#if info.belowThreshold && info.belowThreshold.length > 0}
			<span class="not-counted" title={m.not_counted_hint()}>{m.not_counted()}</span>
		{/if}
		{#if info.veracity}
			<span class="summary-score">{m.simulation_veracity_label()} {info.veracity}</span>
		{/if}
	</summary>
	<button
		type="button"
		class="proofs-toggle influence-toggle"
		aria-expanded={showInfluence}
		onclick={() => (showInfluence = !showInfluence)}
	>
		<span class="chevron" aria-hidden="true">▸</span>
		<span class="label">{m.simulation_influence()}</span>
		<span class="count">{influenceCount}</span>
	</button>
	{#if showInfluence}
		<h6>{m.simulation_influence()}</h6>
		<h5>{m.simulation_influence_linked()}</h5>
		{#if linked.length > 0}
			<ul class="influence-list">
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
		{@render variableList(m.simulation_influence_variables(), info.variables)}
		{@render variableList(m.simulation_influence_unknowns(), info.unknowns)}
		<h6>{m.simulation_influence_expression()}</h6>
		{#if info.expression}
			<code class="influence-expression">{info.expression}</code>
		{:else}
			<p class="influence-empty">—</p>
		{/if}
		{#if info.addRelation}
			<button type="button" class="influence-add" onclick={info.addRelation}>+ {m.relation_add()}</button>
		{/if}
	{/if}
	<dl class="value-scores">
		{@render score('veracity', m.simulation_veracity_label(), info.veracity, info.functions?.veracity)}
		{#if !info.hideUncertainty}
			{@render score('uncertainty', m.simulation_uncertainty_label(), info.uncertainty, info.functions?.uncertainty)}
		{/if}
		{#if info.relevance}
			{@render score('relevance', m.proof_relevance(), info.relevance, info.functions?.relevance)}
		{/if}
		{#if info.originality}
			{@render score('originality', m.simulation_originality_label(), info.originality, info.functions?.originality)}
		{/if}
		{#if info.percentage}
			{@render score('percentage', m.simulation_percentage_label(), info.percentage, info.functions?.percentage)}
		{/if}
	</dl>
	{#if info.impact || info.peopleImpacted}
		<!-- The impact of a value: a category with its average impact and the number of people it impacts. -->
		<section class="impact-group">
			<h5 class="impact-heading">{m.simulation_section_impact()}</h5>
			<dl class="value-scores">
				{#if info.impact}
					{@render score('impact', m.simulation_field_average_impact(), info.impact, info.functions?.impact)}
				{/if}
				{#if info.peopleImpacted}
					{@render score('people_impacted', m.simulation_field_people_impacted(), info.peopleImpacted, info.functions?.people_impacted)}
				{/if}
			</dl>
		</section>
	{/if}

	<button
		type="button"
		class="proofs-toggle"
		aria-expanded={showProofs}
		onclick={() => (showProofs = !showProofs)}
	>
		<span class="chevron" aria-hidden="true">▸</span>
		<span class="label">{showProofs ? m.proof_system_hide() : m.proof_system_show()}</span>
		<span class="count">{info.proofs.length}</span>
	</button>
	{#if showProofs}
	<h6>{m.simulation_influence_proofs()}</h6>
	{#if info.proofs.length > 0}
		<ProofList
			proofs={info.allProofs}
			roots={info.proofs}
			{format}
			year={info.year}
			existence={info.existence}
			accent={info.accent}
		/>
	{:else}
		<p class="influence-empty">—</p>
	{/if}
	<button type="button" class="influence-add" onclick={info.addProof}>+ {m.proof_add()}</button>
	{/if}
</details>

<style>
	.value-parameters {
		grid-column: 1 / -1;
		margin-top: 8px;
		font-size: 12px;
		white-space: normal;
	}

	summary {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		padding: 5px 10px;
		color: #7dd3fc;
		background: transparent;
		border: 1px solid rgb(125 211 252 / 40%);
		border-radius: 999px;
		font-size: 11px;
		font-weight: 600;
		cursor: pointer;
		list-style: none;
		user-select: none;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary::before {
		content: '▸';
		margin-right: 6px;
		transition: transform 0.15s;
	}

	.value-parameters[open] > summary::before {
		transform: rotate(90deg);
	}

	summary > span:first-child {
		flex: 1;
	}

	summary:hover {
		background: rgb(125 211 252 / 12%);
	}

	summary:focus-visible {
		outline: 2px solid #7dd3fc;
		outline-offset: 2px;
	}

	.summary-score {
		color: #94a3b8;
		font-variant-numeric: tabular-nums;
		font-weight: 400;
	}

	.value-parameters[open] summary {
		margin-bottom: 6px;
	}

	.value-parameters[open] {
		padding: 8px 10px;
		background: rgb(148 163 184 / 8%);
		border-radius: 6px;
	}

	.value-scores {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
		gap: 6px;
		margin: 0 0 8px;
	}

	.score.below {
		outline: 2px solid #ef4444;
		outline-offset: 2px;
		border-radius: 6px;
	}
	.not-counted {
		margin-left: 8px;
		padding: 1px 8px;
		border: 1px solid #ef4444;
		border-radius: 999px;
		color: #ef4444;
		font-size: 0.75em;
		font-weight: 600;
	}
	.score {
		--accent: #7dd3fc;
		padding: 6px 8px;
		border: 1px solid rgb(148 163 184 / 18%);
		border-radius: 6px;
		background: rgb(15 23 42 / 30%);
	}

	/* A score whose function is open takes the whole row. */
	.score:has(:global(.score-chart)) {
		grid-column: 1 / -1;
	}

	.score.veracity {
		--accent: #22c55e;
	}

	.score.uncertainty {
		--accent: #f59e0b;
	}

	.score.impact {
		--accent: #a78bfa;
	}

	.score.people_impacted {
		--accent: #fbbf24;
	}

	.score.relevance {
		--accent: #34d399;
	}

	.score.originality {
		--accent: #38bdf8;
	}

	.score.percentage {
		--accent: #f472b6;
	}

	.impact-group {
		margin: 0 0 8px;
		padding: 6px 8px 2px;
		border: 1px solid rgb(56 189 248 / 24%);
		border-radius: 8px;
		background: rgb(56 189 248 / 5%);
	}

	.impact-heading {
		margin: 0 0 6px;
		color: #7dd3fc;
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.score dt {
		color: #94a3b8;
		font-size: 10px;
		font-weight: 600;
	}

	.score dd {
		display: flex;
		flex-direction: column;
		gap: 4px;
		margin: 2px 0 0;
	}

	.score strong {
		color: #f1f5f9;
		font-size: 15px;
		font-variant-numeric: tabular-nums;
	}

	.gauge {
		height: 4px;
		overflow: hidden;
		border-radius: 999px;
		background: rgb(148 163 184 / 20%);
	}

	.gauge span {
		display: block;
		height: 100%;
		border-radius: inherit;
		background: var(--accent);
	}

	h5,
	h6 {
		margin: 8px 0 4px;
		color: #7dd3fc;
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
		border-left: 3px solid #a78bfa;
		border-radius: 4px;
		background: rgb(167 139 250 / 8%);
	}

	.relation-name {
		grid-column: 1 / -1;
		font-size: 11px;
		opacity: 0.7;
	}

	.influence-expression {
		display: block;
		padding: 6px 8px;
		margin-bottom: 6px;
		border: 1px solid rgb(148 163 184 / 22%);
		border-radius: 6px;
		overflow-wrap: anywhere;
	}

	.relation-impact {
		color: #94a3b8;
		font-size: 11px;
		white-space: nowrap;
	}

	:global(body.light) .relation-impact {
		color: #64748b;
	}

	.influence-empty {
		margin: 0;
		color: #94a3b8;
	}

	.influence-add {
		display: block;
		margin: 6px 0 10px;
		padding: 3px 10px;
		color: inherit;
		background: transparent;
		border: 1px dashed currentColor;
		border-radius: 8px;
		font-size: 12px;
		opacity: 0.8;
		cursor: pointer;
	}

	.proofs-toggle {
		display: flex;
		align-items: center;
		gap: 8px;
		width: 100%;
		margin: 8px 0 4px;
		padding: 6px 10px;
		color: #cbd5e1;
		background: rgb(148 163 184 / 8%);
		border: 1px solid rgb(148 163 184 / 22%);
		border-radius: 8px;
		font-size: 11px;
		font-weight: 600;
		text-align: left;
		cursor: pointer;
		transition: background 0.15s, border-color 0.15s;
	}

	.proofs-toggle:hover {
		background: rgb(125 211 252 / 12%);
		border-color: rgb(125 211 252 / 45%);
	}

	.proofs-toggle:focus-visible {
		outline: 2px solid #7dd3fc;
		outline-offset: 2px;
	}

	.proofs-toggle .chevron {
		color: #7dd3fc;
		transition: transform 0.15s;
	}

	.proofs-toggle[aria-expanded='true'] .chevron {
		transform: rotate(90deg);
	}

	.proofs-toggle .label {
		flex: 1;
	}

	.proofs-toggle .count {
		min-width: 18px;
		padding: 0 6px;
		color: #7dd3fc;
		background: rgb(125 211 252 / 15%);
		border-radius: 999px;
		font-variant-numeric: tabular-nums;
		text-align: center;
	}

	:global(body.light) .proofs-toggle {
		color: #334155;
	}

	:global(body.light) .proofs-toggle .chevron,
	:global(body.light) .proofs-toggle .count {
		color: #087e8b;
	}

	.influence-add:hover {
		opacity: 1;
	}

	:global(body.light) .score strong {
		color: #0f172a;
	}

	:global(body.light) .score {
		background: rgb(255 255 255 / 60%);
	}

	:global(body.light) summary {
		color: #087e8b;
		border-color: rgb(8 126 139 / 40%);
	}

	:global(body.light) .score dt,
	:global(body.light) h6,
	:global(body.light) .influence-empty {
		color: #64748b;
	}

	:global(body.light) h5 {
		color: #087e8b;
	}

</style>
