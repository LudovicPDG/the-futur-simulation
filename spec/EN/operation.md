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

## Numeric value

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

## Boolean

A boolean is not averaged: it is decided by a weighted vote. Each counted proof votes for `true` or `false` with the weight $w_i = V_iO_iR_i$ (same weight and same exclusion condition as for a numeric value).

$$
B=\sum_{i:\,X_i=\text{true}} w_i-\sum_{i:\,X_i=\text{false}} w_i
$$

- If $B>0$, the new value is `true`.
- If $B<0$, the new value is `false`.
- If $B=0$ (tie, or no counted proof), the previous value is kept.

## Function (evolution)

An evolution is a value that changes over time. It is made of one or several weighted functions, plus an uncertainty above and an uncertainty below. When an evolution is challenged, three things are decided separately, each one only by the proofs that actually modified it. A proof can therefore change the function without touching its uncertainty, and the reverse.

**1. The function.** The functions of all counted proofs are put together. Each proof $i$ has a total weight $W_i = V_iO_iR_i$, normalized over all counted proofs, and it shares this weight between its own functions according to their internal weights $c_{i,k}$:

$$
w_{i,k}=\frac{W_i}{\sum_j W_j}\cdot\frac{c_{i,k}}{\sum_{k'} c_{i,k'}}
$$

The resulting evolution is therefore the weighted average of the proposed evolutions. Its unit is that of the first counted proof.

**2. The uncertainty above and the uncertainty below.** Each side is decided by the proofs that modified it. The new expression is the weighted average of their expressions, with the same normalized weights $W_i/\sum_j W_j$:

$$
U_{\text{new}}(t)=\sum_i \frac{W_i}{\sum_j W_j}\max\bigl(0,\,U_i(t)\bigr)
$$

If a single proof modified a side, its expression is used as it is. If no proof modified a side, the existing one is kept.

**Exclusion condition:** the same as for a numeric value (veracity, originality or relevance below 10).

If no proof is counted, the evolution does not change.
