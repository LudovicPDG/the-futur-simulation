# Beweissystem

## Text und Tabelle

Wird im Beweissystem ein Textwert oder eine Tabelle angefochten, ist der angezeigte Wert der des Beweises mit der höchsten Bewertung. Diese Bewertung ist einfach das Produkt aus Wahrheitsgrad und Relevanz des Beweises; der Gewinnerwert ersetzt den bisher angezeigten Wert.

$$
X_{\text{new}}=X_{\arg\max_i(V_iR_i)}
$$

- $X_{\text{new}}$: neuer angezeigter Wert.
- $X_i$: vom Beweis $i$ vertretener Wert.
- $V_i$: Wahrheitsgrad des Beweises $i$.
- $R_i$: Relevanz des Beweises $i$.
- $\arg\max$: wählt den Beweis mit der maximalen Bewertung aus.

## Numerischer Wert

Wird im Beweissystem ein numerischer Wert angefochten, wird der gewichtete Mittelwert aller vorgeschlagenen Werte berechnet, wobei das Gewicht Wahrheitsgrad × Originalität × Relevanz ist. Beweise, deren Wahrheitsgrad, Originalität oder Relevanz unter 10 liegt, werden nicht berücksichtigt, um Spam und bestimmte Ausreißerdaten zu vermeiden.


$$
X_{\text{new}}=
\frac{\sum_i X_i(V_iO_iR_i)}
{\sum_i(V_iO_iR_i)}
$$

- $X_{\text{new}}$: neuer berechneter Wert.
- $X_i$: vom Beweis $i$ vertretener Wert.
- $V_i$: Wahrheitsgrad des Beweises $i$.
- $O_i$: Originalität des Beweises $i$.
- $R_i$: Relevanz des Beweises $i$.
- $V_iO_iR_i$: Gewicht des Beweises $i$.
- $\sum_i$: Summe über alle berücksichtigten Beweise.

**Ausschlussbedingung:** Beweise mit einem Wahrheitsgrad, einer Originalität oder einer Relevanz unter 10 werden bei der Berechnung nicht berücksichtigt.

## Boolescher Wert

Ein boolescher Wert wird nicht gemittelt, sondern durch eine gewichtete Abstimmung entschieden. Jeder berücksichtigte Beweis stimmt mit dem Gewicht $w_i = V_iO_iR_i$ für `true` oder `false` (gleiches Gewicht und gleiche Ausschlussbedingung wie bei einem numerischen Wert).

$$
B=\sum_{i:\,X_i=\text{true}} w_i-\sum_{i:\,X_i=\text{false}} w_i
$$

- Ist $B>0$, ist der neue Wert `true`.
- Ist $B<0$, ist der neue Wert `false`.
- Ist $B=0$ (Gleichstand oder kein berücksichtigter Beweis), bleibt der bisherige Wert erhalten.

## Funktion (Entwicklung)

Eine Entwicklung ist ein Wert, der sich mit der Zeit ändert. Sie besteht aus einer oder mehreren gewichteten Funktionen sowie einer oberen und einer unteren Unsicherheit. Wird eine Entwicklung angefochten, werden drei Elemente getrennt entschieden, jeweils nur von den Beweisen, die sie tatsächlich verändert haben. Ein Beweis kann also die Funktion ändern, ohne ihre Unsicherheit anzutasten, und umgekehrt.

**1. Die Funktion.** Die Funktionen aller berücksichtigten Beweise werden zusammengeführt. Jeder Beweis $i$ hat ein Gesamtgewicht $W_i = V_iO_iR_i$, normiert über alle berücksichtigten Beweise, und verteilt dieses Gewicht gemäß den internen Gewichten $c_{i,k}$ auf seine eigenen Funktionen:

$$
w_{i,k}=\frac{W_i}{\sum_j W_j}\cdot\frac{c_{i,k}}{\sum_{k'} c_{i,k'}}
$$

Die resultierende Entwicklung ist somit der gewichtete Mittelwert der vorgeschlagenen Entwicklungen. Ihre Einheit ist die des ersten berücksichtigten Beweises.

**2. Die obere und die untere Unsicherheit.** Jede Seite wird von den Beweisen entschieden, die sie verändert haben. Der neue Ausdruck ist der gewichtete Mittelwert ihrer Ausdrücke mit denselben normierten Gewichten $W_i/\sum_j W_j$:

$$
U_{\text{new}}(t)=\sum_i \frac{W_i}{\sum_j W_j}\max\bigl(0,\,U_i(t)\bigr)
$$

Hat nur ein Beweis eine Seite verändert, wird sein Ausdruck unverändert verwendet. Hat kein Beweis eine Seite verändert, bleibt der bestehende erhalten.

**Ausschlussbedingung:** dieselbe wie bei einem numerischen Wert (Wahrheitsgrad, Originalität oder Relevanz unter 10).

Wird kein Beweis berücksichtigt, ändert sich die Entwicklung nicht.
