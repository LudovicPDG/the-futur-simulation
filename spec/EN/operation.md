🌐 **Language:** **English** · [Français](../FR/operation.md) · [Español](../ES/operacion.md) · [Deutsch](../DE/berechnung.md)

---

# Operations

## Interpolation and interpolation points

A numeric value that depends only on time is a function $f(t)$. Instead of writing it by hand, the user places **interpolation points** $(t_k, y_k)$, with $t_0 < t_1 < \dots < t_{m}$, and an **interpolation function** draws the curve that passes through all these points.

In this simulation, the interpolation function is of the **PCHIP** type (_Piecewise Cubic Hermite Interpolating Polynomial_). It was chosen because it does not "overshoot": between two points, the curve never goes beyond their values, and it is monotonic where the points are. A classic cubic interpolation would create oscillations that make no sense (a price that becomes negative between two positive points, for example).

Before the first point and after the last one, the curve is extended by **extrapolation functions**. The user or the Genie chooses them freely, one for each side. They join the curve with the same value and the same slope. Without extrapolation, the curve keeps the value of the nearest point.

### Function-valued interpolation point

When a value also depends on other values $x = (x_1, \dots, x_n)$ (its influences, see [Influence](#influence)), an interpolation point is no longer a number $y_k$ but a **function** $g_k(x)$ that describes, at the moment $t_k$, how the value depends on these influences. For example, at $t_k = 2030$: $g_k(a, s) = a + s$ (the price of jam is the sum of the price of apricots and of sugar), and at $t_{k+1} = 2040$: $g_{k+1}(a, s) = a + 1.5\,s$.

The curve is drawn as for simple points, with a PCHIP interpolation function, but **with the influences held fixed**: at a given moment $t$, with the current values $x$ of the influences, we obtain the points $(t_k,\; g_k(x))$ and evaluate the PCHIP described above on these points.

$$f(t, x) = \text{PCHIP}\big(\{(t_k,\; g_k(x))\}_k\big)(t)$$

Thus, at each moment $t_k$ the value is exactly equal to $g_k(x)$, and between two moments it moves progressively from one function to the other, without overshooting. If an influence changes, all the $g_k(x)$ are recomputed and the curve is redrawn. Outside the points, the same extrapolation functions as above apply, applied to the values $g_k(x)$.

## Numbers that are too large

A value can grow faster and faster, because of an [influence loop](#influence-loops) or simply because of its own function ($f(t) = 3^t$, for example). This is not prevented: hyperinflation or an epidemic really does behave this way. The natural bounds of a value are still respected (for example 0 to 100 for a satisfaction).

If a calculation exceeds what the machine can represent (an infinite or undefined result), the value keeps its last computable result and it is flagged to the user.

## Proof system

### Calculation order

1. Each proof is computed with its [influences](#influence): its value, then its value parameters.
2. The proofs are then combined to obtain the value and its value parameters.
3. The result can in turn serve as an influence for other values.

The value parameters (veracity, high and low uncertainty) are combined like the values, by a **weighted average** of the counted proofs, with the same weights $w_i$. For example, for veracity:

```math
V = \frac{\sum_i V_i\,w_i}{\sum_i w_i}
```

For a text or an array, which cannot be averaged, the parameters of the winning proof are kept. For a boolean, the average is taken over the proofs of the winning side.

### Text and array

In the proof system, when a text value or an array is challenged, the displayed value is that of the proof with the highest score. This score is simply the product of the proof's veracity, relevance and certainty (100 − uncertainty); the winning value replaces the previously displayed value.

$$
X_{\text{new}}=X_{\arg\max_i(V_iR_i(100-I_i))}
$$

- $X_{\text{new}}$: new displayed value.
- $X_i$: value defended by proof $i$.
- $V_i$: veracity of proof $i$.
- $R_i$: relevance of proof $i$.
- $I_i$: uncertainty of proof $i$. A text or an array has only one uncertainty: there is no high and low uncertainty to combine.
- $\arg\max$: selects the proof with the maximum score.

### Numeric value and function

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

### Boolean

A boolean is not averaged: it is decided by a weighted vote. Each counted proof votes for `true` or `false` with the weight $w_i = V_iO_iR_i(100-I_i)$ where $I_i = \dfrac{Ih_i+Ib_i}{2}$ is the average of the high uncertainty and the low uncertainty, as for a [numeric value](#numeric-value-and-function). The exclusion condition is also the same: a proof whose high or low uncertainty exceeds 90 is ignored.

$$
B=\sum_{i:\,X_i=\text{true}} w_i-\sum_{i:\,X_i=\text{false}} w_i
$$

- If $B>0$, the new value is `true`.
- If $B<0$, the new value is `false`.
- If $B=0$ (tie, or no counted proof), the previous value is kept.

## Influence

### How influences act

When a value takes influences linked to the simulation in its function, [as said above](./functioning.md#declaring-influences), if the value of these influences changes, the value changes.

For example, if the price of a kilo of apricot jam follows this function:

$$f(t, a(t), s(t), i(t)) = a(t) + s(t) + i(t)$$

- $t$: simulation time;
- $a$: price of a kilo of apricots as a function of time;
- $s$: price of a kilo of sugar as a function of time;
- $i$: an unknown that evolves over time.

If in 2030 we have $a(2030) = 10$, $s(2030) = 20$ and $i(2030) = 10$, then $f(2030, a(2030), s(2030), i(2030)) = 40$.

If someone changes the price of sugar and in 2030 it rises to €24, the price of a kilo of jam will be €44 if the value follows this law.

#### How influences act on value parameters

**1. Computing the influence percentage of each element**

In addition to influencing the value, influences also act on its value parameters. The calculations that follow give the scores of the **proof** that declares the influences (in the formulas, "the value" refers to the one this proof proposes); the proofs of a same value are then [combined as usual](#numeric-value-and-function).

To know how much an influence weighs on the value, **Shapley values** are used. Nothing is deleted from the function: to "remove" an influence, it is replaced by its **reference value**.

**Reference value.** The reference of an influence is $0$. If $0$ makes the calculation impossible (the influence is a divisor or the argument of a logarithm), its reference is $1$.

Let $N$ be the set of influences, $n$ their number, and $v(S)$ the value of the function at the moment $t$ when the influences of the set $S$ keep their value and all the others take their reference. The contribution of influence $i$ is the average of what it changes when it is added, over all the possible orders of adding the influences:

```math
\phi_i = \sum_{S \subseteq N \setminus \{i\}} \frac{|S|!\,(n-|S|-1)!}{n!}\,\big(v(S \cup \{i\}) - v(S)\big)
```

Since a contribution can be negative, the percentage is computed on absolute values:

```math
p_i = \frac{|\phi_i|}{\sum_{j \in N}|\phi_j|}\times 100
```

If the calculation remains impossible with the references, or if all the contributions are $0$, the influences share the percentage equally: $p_i = \dfrac{100}{n}$.

For example, for $(a + b) \times s$ with $a = 2$, $b = 3$ and $s = 4$, we obtain $\phi_a = 4$, $\phi_b = 6$ and $\phi_s = 10$, i.e. $20\,\%$, $30\,\%$ and $50\,\%$.

The number of combinations doubles with each added influence: beyond about ten influences, the contributions are estimated by randomly drawing a portion of the adding orders.

**2. Modification of each value parameter**

**2.1 Veracity and uncertainty**

**Veracity.** The veracity of a value that has influences is computed as follows:

$$V(t) = V_{\min} + (V_{\max} - V_{\min}) \times \frac{\sum_{i=1}^{n} v_i(t)\,p_i(t)}{100 \sum_{i=1}^{n} p_i(t)}$$

| Parameter  | Meaning                                      | Values                        |
| ---------- | -------------------------------------------- | ----------------------------- |
| $V(t)$     | veracity of the value at the moment $t$      | from $V_{\min}$ to $V_{\max}$ |
| $t$        | time                                         | according to the chosen unit  |
| $V_{\min}$ | minimum veracity of the value                | from $0$ to $V_{\max}$        |
| $V_{\max}$ | maximum veracity of the value                | from $V_{\min}$ to $100$      |
| $n$        | number of influences on the value            | integer $\geq 1$              |
| $i$        | index of an influence                        | from $1$ to $n$               |
| $v_i(t)$   | veracity of influence $i$ at the moment $t$  | from $0$ to $100$             |
| $p_i(t)$   | influence percentage of $i$ at the moment $t$ | $\geq 0$, with a non-zero sum |

The Genie assigns $V_{\min}$ and $V_{\max}$:

- $V_{\max}$ prevents someone from declaring a nonsensical relation with many very truthful influences in order to mechanically obtain a high veracity. It must correspond to the veracity the Genie would normally have assigned to this value. This may seem harsh, but, as said above, values that have influences often have a lower veracity because it is difficult to determine the influences of a value.
- $V_{\min}$ is the veracity the value keeps even if its influences have a very low one. The Genie chooses it freely, down to $0$: for a proof it judges absurd, it can let it fall below the [exclusion threshold](#numeric-value-and-function).

**Uncertainty.** A value cannot be more certain than what it uses. Its uncertainty (high and low) therefore starts from the average $M$ of the uncertainties of its influences, then the Genie **adds** its doubt $G$ about the formula itself:

$$M(t) = \frac{\sum_{i=1}^{n} u_i(t)\,p_i(t)}{\sum_{i=1}^{n} p_i(t)} \qquad U(t) = M(t) + \big(100 - M(t)\big) \times \frac{G}{100}$$

- $U(t)$: high or low uncertainty of the value at the moment $t$, from $M(t)$ to $100$.
- $u_i(t)$: uncertainty of influence $i$ that counts on this side, chosen according to its direction (below).
- $G$: the Genie's doubt about the formula, from $0$ to $100$, assigned separately for the high uncertainty and for the low uncertainty. It is $0$ for a certain formula ("100 jars × price of one jar") and high for a doubtful formula.

Doubt accumulates along a chain of influences: a series of assumptions is less and less certain.

**Direction of influences (uncertainty only).** An influence can push the value in the opposite direction: in $a - b$, if $b$ is much larger than expected, the result is much smaller. Before computing $M$, the direction of each influence at the moment $t$ is therefore determined: it is increased then decreased by a small amount $\varepsilon$, without touching the others, and the value is observed.

| Direction | When the influence increases              | $u_i$ for high uncertainty | $u_i$ for low uncertainty |
| --------- | ----------------------------------------- | -------------------------- | ------------------------- |
| direct    | the value goes up                         | $H_i$                      | $B_i$                     |
| inverse   | the value goes down                       | $B_i$                      | $H_i$                     |
| undecided | it does not move, or forms a dip or a bump | $\max(H_i, B_i)$          | $\max(H_i, B_i)$          |

$H_i$ and $B_i$ are the high and low uncertainties of influence $i$. Veracity is not affected by direction.

For example, for $\text{profit} = \text{price} - \text{cost}$, with $50\,\%$ influence each and $G = 0$: the price (direct) has a high uncertainty of $20$ and a low one of $10$, the cost (inverse) a high one of $60$ and a low one of $10$. The high uncertainty of the profit is $(20 + 10)/2 = 15$ and the low one $(10 + 60)/2 = 35$.

The direction cannot be deduced from the [Shapley values](#how-influences-act-on-value-parameters): they measure how much an influence weighs, not in which direction it pushes.

**2.2 Originality and relevance**

The originality and relevance of a value that has influences are computed as follows:

$$r(t) = V_{\min} + (V_{\max} - V_{\min}) \times \frac{100 - \max\limits_{i \in N \setminus (I \cup U)} p_i(t)}{100}$$

| Parameter  | Meaning                                        | Values                                             |
| ---------- | ---------------------------------------------- | -------------------------------------------------- |
| $r(t)$     | originality or relevance at the moment $t$     | from $V_{\min}$ to $V_{\max}$                      |
| $t$        | time                                           | according to the chosen unit                       |
| $V_{\min}$ | minimum value the variable can take            | from $0$ to $V_{\max}$                             |
| $V_{\max}$ | maximum value the variable can take            | from $V_{\min}$ to $100$                           |
| $N$        | set of influences on the variable              | finite set                                         |
| $I$        | set of independent variables                   | included in $N$                                    |
| $U$        | set of unknown influences                      | included in $N$                                    |
| $i$        | index of a retained influence                  | $i \in N \setminus (I \cup U)$, non-empty set      |
| $p_i(t)$   | influence percentage of $i$ at the moment $t$  | from $0$ to $100$                                  |

The more a value is determined by another value of the simulation, the less it brings that is new: its originality and relevance therefore decrease, from $V_{\max}$ towards $V_{\min}$, when the percentage of the strongest influence (excluding independent variables and unknowns) increases. If there is no influence of this kind, the maximum is taken equal to $0$ and we obtain $V_{\max}$.

The Genie assigns $V_{\min}$ and $V_{\max}$, separately for originality and for relevance:

- $V_{\max}$ corresponds to what the Genie would have assigned if it had had to estimate the originality or relevance of this value. Without this maximum, all values without a large external influence (excluding independent variables and unknowns) would have a high originality and relevance.
- $V_{\min}$ is the score the value keeps even if it depends entirely on another value. The Genie chooses it freely, down to $0$: it sets it high enough for a legitimate proof (for example "price of 100 jars = 100 × price of one jar"), and below the [exclusion threshold](#numeric-value-and-function) for a copied or worthless proof.

### Influence loops

Two values can influence each other: wages push prices up, which push wages up. The loop can also be longer ($A$ depends on $B$, which depends on $C$, which depends on $A$). Computed at the same date, these values would wait for one another endlessly.

**Detection.** Influences are represented by a graph, and **Tarjan's algorithm** finds in it the groups of values that depend on one another. It is linear, in $O(V + E)$, where $V$ is the number of values and $E$ the number of dependencies. It is only rerun when a dependency changes.

**Priority to the oldest.** In such a group, a value reads without delay the values created **after** it. It reads with a delay of one step $d$ the values created **before** it (and itself, if it references itself). If two values were created at the same time, the one with the smallest identifier is considered the oldest. Every loop thus contains at least one delay.

For example, if $A$ is older than $B$:

$$A(t) = f\big(B(t)\big) \qquad B(t) = g\big(A(t - d)\big)$$

The influence remains mutual, but the back and forth unfolds over time, and each value remains exactly equal to its function. Values that are not part of any loop undergo no delay.

**Duration of a step.** The step $d$ is one year by default. The Genie can choose another one for each influence, according to the real speed of the reaction (a few days for an epidemic, several months for wages).

**Starting point.** The loop begins at the first date where all its values have an interpolation point. For any date read before this start, the delayed influence takes the value computed without the proofs that form the loop. If there is no other proof, the proof must provide an **initial value**, rated by the Genie like other values.

**Scores in a loop.** Veracity and uncertainty are not recomputed at each step: otherwise they would be reduced at each round, and a proof would eventually fall below the [exclusion threshold](#numeric-value-and-function) although nothing has changed. An influence read with a delay therefore brings its value from the previous step, but its scores computed **without the proofs that form the loop** (or those of the initial value if there is no other proof). The scores thus go around the loop only once.

**Calculation limit.** The first $1000$ steps last $d$; after that, the duration of a step doubles every $100$ steps. This division always starts from the beginning of the loop and does not depend on the date being viewed: moving the time machine therefore never changes the past. Distant dates are slightly less precise, but remain fast to compute.

---

← [Previous: How it works](./functioning.md) · [Next: Programming](./programing.md) →

| 📖 **Contents** |
| :--- |
| [Presentation](./presentation.md) |
| [How it works](./functioning.md) |
| ▶ **Proof system** |
| [Programming](./programing.md) |
| [Structure](./structure.md) |
