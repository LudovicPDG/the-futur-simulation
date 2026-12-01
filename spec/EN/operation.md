🌐 **Language:** **English** · [Français](../FR/operation.md) · [Español](../ES/operacion.md) · [Deutsch](../DE/berechnung.md)

---

# Proof System

## Text and array

In the proof system, when a text value or an array is challenged, the displayed value is that of the proof with the highest score. This score is simply the product of the proof's veracity, relevance and certainty (100 − uncertainty); the winning value replaces the previously displayed value.

$$
X_{\text{new}}=X_{\arg\max_i(V_iR_i(100-I_i))}
$$

- $X_{\text{new}}$: new displayed value.
- $X_i$: value defended by proof $i$.
- $V_i$: veracity of proof $i$.
- $R_i$: relevance of proof $i$.
- $I_i$: uncertainty of proof $i$.
- $\arg\max$: selects the proof with the maximum score.

## Numeric value and function

In the proof system, when a numeric value is challenged, the weighted average of all the proposed values is computed, where the weight is veracity × originality × relevance × certainty. The certainty is the average of $100-Ih_i$ and $100-Ib_i$, i.e. of the high uncertainty and the low uncertainty, flipped so that a high uncertainty lowers the weight. Proofs whose veracity, originality, relevance or certainty is below 10 are not counted, to avoid spam and certain outlier data.

$$
X_{\text{new}}=
\frac{\sum_i X_i\,w_i}
{\sum_i w_i}
\qquad\text{with}\qquad
w_i=V_iO_iR_i\,\frac{(100-Ih_i)+(100-Ib_i)}{2}
$$

- $X_{\text{new}}$: new computed value.
- $X_i$: value defended by proof $i$.
- $V_i$: veracity of proof $i$.
- $O_i$: originality of proof $i$.
- $R_i$: relevance of proof $i$.
- $Ih_i$: high uncertainty of proof $i$.
- $Ib_i$: low uncertainty of proof $i$.
- $w_i$: weight of proof $i$.
- $\sum_i$: sum over all the proofs considered.

**Exclusion condition:** Proofs with a veracity, originality or relevance below 10 are not taken into account in the calculation. The same goes for certainty: a proof whose high or low uncertainty exceeds 90 (i.e. $100-Ih_i<10$ or $100-Ib_i<10$) is ignored.

**Function (evolution).** In this simulation, a function is a value in time. The exact same operations are therefore performed, simply by computing the value of the function at a moment $t$.

## Boolean

A boolean is not averaged: it is decided by a weighted vote. Each counted proof votes for `true` or `false` with the weight $w_i = V_iO_iR_i(100-I_i)$ (same exclusion condition as for a numeric value, applied to $100-I_i$).

$$
B=\sum_{i:\,X_i=\text{true}} w_i-\sum_{i:\,X_i=\text{false}} w_i
$$

- If $B>0$, the new value is `true`.
- If $B<0$, the new value is `false`.
- If $B=0$ (tie, or no counted proof), the previous value is kept.

## Link


---

← [Previous: How it works](./functioning.md) · [Next: Programming](./programing.md) →

| 📖 **Contents** |
| :--- |
| [Presentation](./presentation.md) |
| [How it works](./functioning.md) |
| ▶ **Proof system** |
| [Programming](./programing.md) |
| [Structure](./structure.md) |
