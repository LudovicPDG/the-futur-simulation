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

## Numerischer Wert, Boolescher Wert und Funktion

Wird im Beweissystem ein Wert angefochten, wird der gewichtete Mittelwert aller vorgeschlagenen Werte berechnet, wobei das Gewicht Wahrheitsgrad × Originalität × Relevanz ist. Beweise, deren Wahrheitsgrad, Originalität oder Relevanz unter 10 liegt, werden nicht berücksichtigt, um Spam und bestimmte Ausreißerdaten zu vermeiden.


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
