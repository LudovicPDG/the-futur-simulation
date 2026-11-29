# Proof System

## Text and array

In the proof system, when a text value or an array is challenged, the displayed value is that of the proof with the highest score. This score is simply the product of the proof's veracity and relevance; the winning value replaces the previously displayed value.

$$
X_{\text{new}}=X_{\arg\max_i(V_iR_i)}
$$

- $X_{\text{new}}$: new displayed value.
- $X_i$: value defended by proof $i$.
- $V_i$: veracity of proof $i$.
- $R_i$: relevance of proof $i$.
- $\arg\max$: selects the proof with the maximum score.

## Numeric value and function

In the proof system, when a numeric value is challenged, the weighted average of all the proposed values is computed, where the weight is veracity × originality × relevance. Proofs whose veracity, originality or relevance is below 10 are not counted, to avoid spam and certain outlier data.


$$
X_{\text{new}}=
\frac{\sum_i X_i(V_iO_iR_i)}
{\sum_i(V_iO_iR_i)}
$$

- $X_{\text{new}}$: new computed value.
- $X_i$: value defended by proof $i$.
- $V_i$: veracity of proof $i$.
- $O_i$: originality of proof $i$.
- $R_i$: relevance of proof $i$.
- $V_iO_iR_i$: weight of proof $i$.
- $\sum_i$: sum over all the proofs considered.

**Exclusion condition:** Proofs with a veracity, originality or relevance below 10 are not taken into account in the calculation.

**Function (evolution).** A function is a value in time: the same weighted average is applied to the functions $X_i(t)$, with the same weights and the same exclusion condition. The weights are evaluated at the current moment $t$ of the simulation and then applied to the whole curve. The uncertainty above and the uncertainty below follow the same average, but each side is decided separately, only by the proofs that modified it (if none did, the existing one is kept). The result is never negative:

$$
U_{\text{new}}(t)=\frac{\sum_i U_i(t)\,(V_iO_iR_i)}{\sum_i(V_iO_iR_i)}\quad(\geq 0)
$$

## Boolean

A boolean is not averaged: it is decided by a weighted vote. Each counted proof votes for `true` or `false` with the weight $w_i = V_iO_iR_i$ (same weight and same exclusion condition as for a numeric value).

$$
B=\sum_{i:\,X_i=\text{true}} w_i-\sum_{i:\,X_i=\text{false}} w_i
$$

- If $B>0$, the new value is `true`.
- If $B<0$, the new value is `false`.
- If $B=0$ (tie, or no counted proof), the previous value is kept.
