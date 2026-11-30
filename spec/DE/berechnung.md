🌐 **Sprache:** [English](../EN/operation.md) · [Français](../FR/operation.md) · [Español](../ES/operacion.md) · **Deutsch**

---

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

## Numerischer Wert und Funktion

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

**Funktion (Entwicklung).** In dieser Simulation ist eine Funktion ein Wert in der Zeit. Es werden daher genau dieselben Operationen durchgeführt, wobei einfach der Wert der Funktion zu einem Zeitpunkt $t$ berechnet wird.

## Boolescher Wert

Ein boolescher Wert wird nicht gemittelt, sondern durch eine gewichtete Abstimmung entschieden. Jeder berücksichtigte Beweis stimmt mit dem Gewicht $w_i = V_iO_iR_i$ für `true` oder `false` (gleiches Gewicht und gleiche Ausschlussbedingung wie bei einem numerischen Wert).

$$
B=\sum_{i:\,X_i=\text{true}} w_i-\sum_{i:\,X_i=\text{false}} w_i
$$

- Ist $B>0$, ist der neue Wert `true`.
- Ist $B<0$, ist der neue Wert `false`.
- Ist $B=0$ (Gleichstand oder kein berücksichtigter Beweis), bleibt der bisherige Wert erhalten.

---

← [Zurück: Funktionsweise](./funktionsweise.md) · [Weiter: Programmierung](./programmierung.md) →

| 📖 **Inhalt** |
| :--- |
| [Präsentation](./praesentation.md) |
| [Funktionsweise](./funktionsweise.md) |
| ▶ **Beweissystem** |
| [Programmierung](./programmierung.md) |
| [Struktur](./structure.md) |
