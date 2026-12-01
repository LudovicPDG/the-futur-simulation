🌐 **Sprache:** [English](../EN/operation.md) · [Français](../FR/operation.md) · [Español](../ES/operacion.md) · **Deutsch**

---

# Beweissystem

## Text und Tabelle

Wird im Beweissystem ein Textwert oder eine Tabelle angefochten, ist der angezeigte Wert der des Beweises mit der höchsten Bewertung. Diese Bewertung ist einfach das Produkt aus Wahrheitsgrad, Relevanz und Sicherheit (100 − Unsicherheit) des Beweises; der Gewinnerwert ersetzt den bisher angezeigten Wert.

$$
X_{\text{new}}=X_{\arg\max_i(V_iR_i(100-I_i))}
$$

- $X_{\text{new}}$: neuer angezeigter Wert.
- $X_i$: vom Beweis $i$ vertretener Wert.
- $V_i$: Wahrheitsgrad des Beweises $i$.
- $R_i$: Relevanz des Beweises $i$.
- $I_i$: Unsicherheit des Beweises $i$.
- $\arg\max$: wählt den Beweis mit der maximalen Bewertung aus.

## Numerischer Wert und Funktion

Wird im Beweissystem ein numerischer Wert angefochten, wird der gewichtete Mittelwert aller vorgeschlagenen Werte berechnet, wobei das Gewicht Wahrheitsgrad × Originalität × Relevanz × Sicherheit ist. Die Sicherheit ist der Mittelwert aus $100-Ih_i$ und $100-Ib_i$, also der hohen und der niedrigen Unsicherheit, umgekehrt, sodass eine hohe Unsicherheit das Gewicht verringert. Beweise, deren Wahrheitsgrad, Originalität, Relevanz oder Sicherheit unter 10 liegt, werden nicht berücksichtigt, um Spam und bestimmte Ausreißerdaten zu vermeiden.

$$
X_{\text{new}}=
\frac{\sum_i X_i\,w_i}
{\sum_i w_i}
\qquad\text{mit}\qquad
w_i=V_iO_iR_i\,\frac{(100-Ih_i)+(100-Ib_i)}{2}
$$

- $X_{\text{new}}$: neuer berechneter Wert.
- $X_i$: vom Beweis $i$ vertretener Wert.
- $V_i$: Wahrheitsgrad des Beweises $i$.
- $O_i$: Originalität des Beweises $i$.
- $R_i$: Relevanz des Beweises $i$.
- $Ih_i$: hohe Unsicherheit des Beweises $i$.
- $Ib_i$: niedrige Unsicherheit des Beweises $i$.
- $w_i$: Gewicht des Beweises $i$.
- $\sum_i$: Summe über alle berücksichtigten Beweise.

**Ausschlussbedingung:** Beweise mit einem Wahrheitsgrad, einer Originalität oder einer Relevanz unter 10 werden bei der Berechnung nicht berücksichtigt. Dasselbe gilt für die Sicherheit: Ein Beweis, dessen hohe oder niedrige Unsicherheit 90 übersteigt (also $100-Ih_i<10$ oder $100-Ib_i<10$), wird ignoriert.

**Funktion (Entwicklung).** In dieser Simulation ist eine Funktion ein Wert in der Zeit. Es werden daher genau dieselben Operationen durchgeführt, wobei einfach der Wert der Funktion zu einem Zeitpunkt $t$ berechnet wird.

## Boolescher Wert

Ein boolescher Wert wird nicht gemittelt, sondern durch eine gewichtete Abstimmung entschieden. Jeder berücksichtigte Beweis stimmt mit dem Gewicht $w_i = V_iO_iR_i(100-I_i)$ für `true` oder `false` (gleiche Ausschlussbedingung wie bei einem numerischen Wert, angewendet auf $100-I_i$).

$$
B=\sum_{i:\,X_i=\text{true}} w_i-\sum_{i:\,X_i=\text{false}} w_i
$$

- Ist $B>0$, ist der neue Wert `true`.
- Ist $B<0$, ist der neue Wert `false`.
- Ist $B=0$ (Gleichstand oder kein berücksichtigter Beweis), bleibt der bisherige Wert erhalten.

## Verknüpfung


---

← [Zurück: Funktionsweise](./funktionsweise.md) · [Weiter: Programmierung](./programmierung.md) →

| 📖 **Inhalt** |
| :--- |
| [Präsentation](./praesentation.md) |
| [Funktionsweise](./funktionsweise.md) |
| ▶ **Beweissystem** |
| [Programmierung](./programmierung.md) |
| [Struktur](./structure.md) |
