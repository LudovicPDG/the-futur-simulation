🌐 **Sprache:** [English](../EN/operation.md) · [Français](../FR/operation.md) · [Español](../ES/operacion.md) · **Deutsch**

---

# Berechnung

## Interpolation und Interpolationspunkte

Ein numerischer Wert, der nur von der Zeit abhängt, ist eine Funktion $f(t)$. Statt sie von Hand zu schreiben, setzt der Nutzer **Interpolationspunkte** $(t_k, y_k)$ mit $t_0 < t_1 < \dots < t_{m}$, und eine **Interpolationsfunktion** zeichnet die Kurve, die durch all diese Punkte verläuft.

In dieser Simulation ist die Interpolationsfunktion vom Typ **PCHIP** (_Piecewise Cubic Hermite Interpolating Polynomial_). Sie wurde gewählt, weil sie nicht „überschwingt“: Zwischen zwei Punkten geht die Kurve nie über deren Werte hinaus, und sie ist dort monoton, wo es die Punkte sind. Eine klassische kubische Interpolation würde Schwingungen erzeugen, die keinen Sinn ergeben (zum Beispiel ein Preis, der zwischen zwei positiven Punkten negativ wird).

Vor dem ersten und nach dem letzten Punkt wird die Kurve durch **Extrapolationsfunktionen** fortgesetzt. Der Nutzer oder der Dschinn wählt sie frei, eine für jede Seite. Sie schließen mit demselben Wert und derselben Steigung an die Kurve an. Ohne Extrapolation behält die Kurve den Wert des nächstgelegenen Punkts.

### Interpolationspunkt mit Funktionswert

Wenn ein Wert außerdem von anderen Werten $x = (x_1, \dots, x_n)$ abhängt (seinen Einflüssen, siehe [Einfluss](#einfluss)), ist ein Interpolationspunkt keine Zahl $y_k$ mehr, sondern eine **Funktion** $g_k(x)$, die beschreibt, wie der Wert zum Zeitpunkt $t_k$ von diesen Einflüssen abhängt. Zum Beispiel bei $t_k = 2030$: $g_k(a, s) = a + s$ (der Preis der Marmelade ist die Summe aus Aprikosen- und Zuckerpreis), und bei $t_{k+1} = 2040$: $g_{k+1}(a, s) = a + 1{,}5\,s$.

Die Kurve wird wie bei einfachen Punkten mit einer PCHIP-Interpolationsfunktion gezeichnet, jedoch **bei festgehaltenen Einflüssen**: Zu einem gegebenen Zeitpunkt $t$ erhält man mit den aktuellen Werten $x$ der Einflüsse die Punkte $(t_k,\; g_k(x))$ und wertet die oben beschriebene PCHIP auf diesen Punkten aus.

$$f(t, x) = \text{PCHIP}\big(\{(t_k,\; g_k(x))\}_k\big)(t)$$

So ist der Wert zu jedem Zeitpunkt $t_k$ genau gleich $g_k(x)$, und zwischen zwei Zeitpunkten geht er allmählich von einer Funktion zur anderen über, ohne Überschwingen. Ändert sich ein Einfluss, werden alle $g_k(x)$ neu berechnet und die Kurve neu gezeichnet. Außerhalb der Punkte gelten dieselben Extrapolationsfunktionen wie oben, angewendet auf die Werte $g_k(x)$.

## Zu große Zahlen

Ein Wert kann immer schneller wachsen, wegen einer [Einflussschleife](#einflussschleifen) oder einfach wegen seiner eigenen Funktion (zum Beispiel $f(t) = 3^t$). Das wird nicht verhindert: Eine Hyperinflation oder eine Epidemie verhält sich tatsächlich so. Die natürlichen Grenzen eines Werts werden weiterhin eingehalten (zum Beispiel 0 bis 100 für eine Zufriedenheit).

Übersteigt eine Berechnung das, was die Maschine darstellen kann (ein unendliches oder undefiniertes Ergebnis), behält der Wert sein letztes berechenbares Ergebnis, und er wird dem Nutzer gemeldet.

## Beweissystem

### Berechnungsreihenfolge

1. Jeder Beweis wird mit seinen [Einflüssen](#einfluss) berechnet: zuerst sein Wert, dann seine Wertparameter.
2. Die Beweise werden anschließend kombiniert, um den Wert und seine Wertparameter zu erhalten.
3. Das Ergebnis kann seinerseits anderen Werten als Einfluss dienen.

Die Wertparameter (Wahrheitsgrad, hohe und niedrige Unsicherheit) werden wie die Werte kombiniert, durch einen **gewichteten Mittelwert** der berücksichtigten Beweise, mit denselben Gewichten $w_i$. Zum Beispiel für den Wahrheitsgrad:

```math
V = \frac{\sum_i V_i\,w_i}{\sum_i w_i}
```

Bei einem Text oder einer Tabelle, die sich nicht mitteln lassen, werden die Parameter des Gewinnerbeweises übernommen. Bei einem booleschen Wert wird der Mittelwert über die Beweise der Gewinnerseite gebildet.

### Text und Tabelle

Wird im Beweissystem ein Textwert oder eine Tabelle angefochten, ist der angezeigte Wert der des Beweises mit der höchsten Bewertung. Diese Bewertung ist einfach das Produkt aus Wahrheitsgrad, Relevanz und Sicherheit (100 − Unsicherheit) des Beweises; der Gewinnerwert ersetzt den bisher angezeigten Wert.

$$
X_{\text{new}}=X_{\arg\max_i(V_iR_i(100-I_i))}
$$

- $X_{\text{new}}$: neuer angezeigter Wert.
- $X_i$: vom Beweis $i$ vertretener Wert.
- $V_i$: Wahrheitsgrad des Beweises $i$.
- $R_i$: Relevanz des Beweises $i$.
- $I_i$: Unsicherheit des Beweises $i$. Ein Text oder eine Tabelle hat nur eine Unsicherheit: Es gibt keine hohe und niedrige Unsicherheit zu kombinieren.
- $\arg\max$: wählt den Beweis mit der maximalen Bewertung aus.

### Numerischer Wert und Funktion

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

### Boolescher Wert

Ein boolescher Wert wird nicht gemittelt, sondern durch eine gewichtete Abstimmung entschieden. Jeder berücksichtigte Beweis stimmt mit dem Gewicht $w_i = V_iO_iR_i(100-I_i)$ für `true` oder `false`, wobei $I_i = \dfrac{Ih_i+Ib_i}{2}$ der Mittelwert aus hoher und niedriger Unsicherheit ist, wie bei einem [numerischen Wert](#numerischer-wert-und-funktion). Auch die Ausschlussbedingung ist dieselbe: Ein Beweis, dessen hohe oder niedrige Unsicherheit 90 übersteigt, wird ignoriert.

$$
B=\sum_{i:\,X_i=\text{true}} w_i-\sum_{i:\,X_i=\text{false}} w_i
$$

- Ist $B>0$, ist der neue Wert `true`.
- Ist $B<0$, ist der neue Wert `false`.
- Ist $B=0$ (Gleichstand oder kein berücksichtigter Beweis), bleibt der bisherige Wert erhalten.

## Einfluss

### Wirkung der Einflüsse

Wenn ein Wert in seiner Funktion Einflüsse aus der Simulation verwendet, [wie oben beschrieben](./funktionsweise.md#deklaration-der-einflüsse), und sich der Wert dieser Einflüsse ändert, ändert sich auch der Wert.

Wenn zum Beispiel der Preis eines Kilos Aprikosenmarmelade dieser Funktion folgt:

$$f(t, a(t), s(t), i(t)) = a(t) + s(t) + i(t)$$

- $t$: Zeit der Simulation;
- $a$: Preis eines Kilos Aprikosen in Abhängigkeit von der Zeit;
- $s$: Preis eines Kilos Zucker in Abhängigkeit von der Zeit;
- $i$: Unbekannte, die sich mit der Zeit entwickelt.

Gilt 2030 $a(2030) = 10$, $s(2030) = 20$ und $i(2030) = 10$, dann ist $f(2030, a(2030), s(2030), i(2030)) = 40$.

Ändert jemand den Zuckerpreis und steigt dieser 2030 auf 24 €, beträgt der Preis eines Kilos Marmelade 44 €, wenn der Wert diesem Gesetz folgt.

#### Wirkung der Einflüsse auf die Wertparameter

**1. Berechnung des prozentualen Einflusses jedes Elements**

Die Einflüsse wirken nicht nur auf den Wert, sondern auch auf seine Wertparameter. Die folgenden Berechnungen ergeben die Bewertungen des **Beweises**, der die Einflüsse deklariert (in den Formeln bezeichnet „der Wert“ den von diesem Beweis vorgeschlagenen); die Beweise desselben Werts werden anschließend [wie gewohnt kombiniert](#numerischer-wert-und-funktion).

Um zu bestimmen, wie stark ein Einfluss auf den Wert wirkt, werden die **Shapley-Werte** verwendet. In der Funktion wird nichts gestrichen: Um einen Einfluss zu „entfernen“, wird er durch seinen **Referenzwert** ersetzt.

**Referenzwert.** Die Referenz eines Einflusses ist $0$. Macht $0$ die Berechnung unmöglich (der Einfluss ist ein Divisor oder das Argument eines Logarithmus), ist seine Referenz $1$.

Sei $N$ die Menge der Einflüsse, $n$ ihre Anzahl und $v(S)$ der Wert der Funktion zum Zeitpunkt $t$, wenn die Einflüsse der Menge $S$ ihren Wert behalten und alle anderen ihre Referenz annehmen. Der Beitrag des Einflusses $i$ ist der Mittelwert dessen, was er beim Hinzufügen verändert, über alle möglichen Reihenfolgen, in denen die Einflüsse hinzugefügt werden:

```math
\phi_i = \sum_{S \subseteq N \setminus \{i\}} \frac{|S|!\,(n-|S|-1)!}{n!}\,\big(v(S \cup \{i\}) - v(S)\big)
```

Da ein Beitrag negativ sein kann, wird der Prozentsatz aus den Absolutwerten berechnet:

```math
p_i = \frac{|\phi_i|}{\sum_{j \in N}|\phi_j|}\times 100
```

Bleibt die Berechnung mit den Referenzen unmöglich oder sind alle Beiträge $0$, teilen sich die Einflüsse den Prozentsatz zu gleichen Teilen: $p_i = \dfrac{100}{n}$.

Zum Beispiel erhält man für $(a + b) \times s$ mit $a = 2$, $b = 3$ und $s = 4$ die Werte $\phi_a = 4$, $\phi_b = 6$ und $\phi_s = 10$, also $20\,\%$, $30\,\%$ und $50\,\%$.

Die Anzahl der Kombinationen verdoppelt sich mit jedem hinzugefügten Einfluss: Ab etwa zehn Einflüssen werden die Beiträge geschätzt, indem ein Teil der Reihenfolgen zufällig gezogen wird.

**2. Änderung jedes Wertparameters**

**2.1 Wahrheitsgrad und Unsicherheit**

**Wahrheitsgrad.** Der Wahrheitsgrad eines Werts mit Einflüssen wird so berechnet:

$$V(t) = V_{\min} + (V_{\max} - V_{\min}) \times \frac{\sum_{i=1}^{n} v_i(t)\,p_i(t)}{100 \sum_{i=1}^{n} p_i(t)}$$

| Parameter  | Bedeutung                                        | Werte                              |
| ---------- | ------------------------------------------------ | ---------------------------------- |
| $V(t)$     | Wahrheitsgrad des Werts zum Zeitpunkt $t$        | von $V_{\min}$ bis $V_{\max}$      |
| $t$        | Zeit                                             | je nach gewählter Einheit          |
| $V_{\min}$ | minimaler Wahrheitsgrad des Werts                | von $0$ bis $V_{\max}$             |
| $V_{\max}$ | maximaler Wahrheitsgrad des Werts                | von $V_{\min}$ bis $100$           |
| $n$        | Anzahl der Einflüsse auf den Wert                | ganze Zahl $\geq 1$                |
| $i$        | Index eines Einflusses                           | von $1$ bis $n$                    |
| $v_i(t)$   | Wahrheitsgrad des Einflusses $i$ zum Zeitpunkt $t$ | von $0$ bis $100$                |
| $p_i(t)$   | prozentualer Einfluss von $i$ zum Zeitpunkt $t$  | $\geq 0$, mit Summe ungleich null  |

Der Dschinn vergibt $V_{\min}$ und $V_{\max}$:

- $V_{\max}$ verhindert, dass jemand eine völlig sinnlose Beziehung mit vielen sehr wahren Einflüssen deklariert, um rein mechanisch einen hohen Wahrheitsgrad zu erhalten. Er muss dem Wahrheitsgrad entsprechen, den der Dschinn diesem Wert normalerweise gegeben hätte. Das mag streng erscheinen, aber wie oben gesagt haben Werte mit Einflüssen oft einen niedrigeren Wahrheitsgrad, weil es schwierig ist, die Einflüsse eines Werts zu bestimmen.
- $V_{\min}$ ist der Wahrheitsgrad, den der Wert behält, selbst wenn seine Einflüsse einen sehr niedrigen haben. Der Dschinn wählt ihn frei, bis hinab zu $0$: Bei einem Beweis, den er für absurd hält, kann er ihn unter die [Ausschlussschwelle](#numerischer-wert-und-funktion) fallen lassen.

**Unsicherheit.** Ein Wert kann nicht sicherer sein als das, was er verwendet. Seine Unsicherheit (hoch und niedrig) geht daher vom Mittelwert $M$ der Unsicherheiten seiner Einflüsse aus, dann **addiert** der Dschinn seinen Zweifel $G$ an der Formel selbst:

$$M(t) = \frac{\sum_{i=1}^{n} u_i(t)\,p_i(t)}{\sum_{i=1}^{n} p_i(t)} \qquad U(t) = M(t) + \big(100 - M(t)\big) \times \frac{G}{100}$$

- $U(t)$: hohe oder niedrige Unsicherheit des Werts zum Zeitpunkt $t$, von $M(t)$ bis $100$.
- $u_i(t)$: Unsicherheit des Einflusses $i$, die auf dieser Seite zählt, gewählt nach seiner Richtung (siehe unten).
- $G$: Zweifel des Dschinns an der Formel, von $0$ bis $100$, getrennt für die hohe und die niedrige Unsicherheit vergeben. Er ist $0$ bei einer sicheren Formel („100 Gläser × Preis eines Glases“) und hoch bei einer zweifelhaften Formel.

Der Zweifel summiert sich entlang einer Kette von Einflüssen: Eine Folge von Annahmen wird immer unsicherer.

**Richtung der Einflüsse (nur Unsicherheit).** Ein Einfluss kann den Wert in die entgegengesetzte Richtung drängen: Bei $a - b$ ist das Ergebnis viel kleiner, wenn $b$ viel größer als erwartet ist. Vor der Berechnung von $M$ wird daher die Richtung jedes Einflusses zum Zeitpunkt $t$ ermittelt: Er wird um eine kleine Menge $\varepsilon$ erhöht und dann verringert, ohne die anderen zu verändern, und man betrachtet den Wert.

| Richtung    | Wenn der Einfluss steigt                              | $u_i$ für die hohe Unsicherheit | $u_i$ für die niedrige Unsicherheit |
| ----------- | ----------------------------------------------------- | ------------------------------- | ----------------------------------- |
| direkt      | steigt der Wert                                       | $H_i$                           | $B_i$                               |
| invers      | sinkt der Wert                                        | $B_i$                           | $H_i$                               |
| unbestimmt  | bewegt er sich nicht oder bildet eine Senke oder Kuppe | $\max(H_i, B_i)$               | $\max(H_i, B_i)$                    |

$H_i$ und $B_i$ sind die hohe und die niedrige Unsicherheit des Einflusses $i$. Der Wahrheitsgrad ist von der Richtung nicht betroffen.

Zum Beispiel bei $\text{Gewinn} = \text{Preis} - \text{Kosten}$ mit je $50\,\%$ Einfluss und $G = 0$: Der Preis (direkt) hat eine hohe Unsicherheit von $20$ und eine niedrige von $10$, die Kosten (invers) eine hohe von $60$ und eine niedrige von $10$. Die hohe Unsicherheit des Gewinns ist $(20 + 10)/2 = 15$ und die niedrige $(10 + 60)/2 = 35$.

Die Richtung lässt sich nicht aus den [Shapley-Werten](#wirkung-der-einflüsse-auf-die-wertparameter) ableiten: Sie messen, wie stark ein Einfluss wiegt, nicht in welche Richtung er drängt.

**2.2 Originalität und Relevanz**

Originalität und Relevanz eines Werts mit Einflüssen werden so berechnet:

$$r(t) = V_{\min} + (V_{\max} - V_{\min}) \times \frac{100 - \max\limits_{i \in N \setminus (I \cup U)} p_i(t)}{100}$$

| Parameter  | Bedeutung                                        | Werte                                             |
| ---------- | ------------------------------------------------ | ------------------------------------------------- |
| $r(t)$     | Originalität oder Relevanz zum Zeitpunkt $t$     | von $V_{\min}$ bis $V_{\max}$                     |
| $t$        | Zeit                                             | je nach gewählter Einheit                         |
| $V_{\min}$ | minimaler Wert, den die Variable annehmen kann   | von $0$ bis $V_{\max}$                            |
| $V_{\max}$ | maximaler Wert, den die Variable annehmen kann   | von $V_{\min}$ bis $100$                          |
| $N$        | Menge der Einflüsse auf die Variable             | endliche Menge                                    |
| $I$        | Menge der unabhängigen Variablen                 | in $N$ enthalten                                  |
| $U$        | Menge der unbekannten Einflüsse                  | in $N$ enthalten                                  |
| $i$        | Index eines berücksichtigten Einflusses          | $i \in N \setminus (I \cup U)$, nichtleere Menge  |
| $p_i(t)$   | prozentualer Einfluss von $i$ zum Zeitpunkt $t$  | von $0$ bis $100$                                 |

Je stärker ein Wert durch einen anderen Wert der Simulation bestimmt wird, desto weniger Neues bringt er: Seine Originalität und Relevanz sinken daher von $V_{\max}$ in Richtung $V_{\min}$, wenn der Prozentsatz des stärksten Einflusses (ohne unabhängige Variablen und Unbekannte) steigt. Gibt es keinen Einfluss dieser Art, wird das Maximum gleich $0$ gesetzt, und man erhält $V_{\max}$.

Der Dschinn vergibt $V_{\min}$ und $V_{\max}$, getrennt für Originalität und Relevanz:

- $V_{\max}$ entspricht dem, was der Dschinn vergeben hätte, wenn er die Originalität oder Relevanz dieses Werts hätte schätzen müssen. Ohne dieses Maximum hätten alle Werte ohne großen äußeren Einfluss (ohne unabhängige Variablen und Unbekannte) eine hohe Originalität und Relevanz.
- $V_{\min}$ ist die Bewertung, die der Wert behält, selbst wenn er vollständig von einem anderen Wert abhängt. Der Dschinn wählt sie frei, bis hinab zu $0$: Er setzt sie für einen legitimen Beweis hoch genug an (zum Beispiel „Preis von 100 Gläsern = 100 × Preis eines Glases“) und für einen kopierten oder wertlosen Beweis unter die [Ausschlussschwelle](#numerischer-wert-und-funktion).

### Einflussschleifen

Zwei Werte können sich gegenseitig beeinflussen: Die Löhne treiben die Preise, die wiederum die Löhne treiben. Die Schleife kann auch länger sein ($A$ hängt von $B$ ab, $B$ von $C$, $C$ von $A$). Am selben Datum berechnet, würden diese Werte endlos aufeinander warten.

**Erkennung.** Die Einflüsse werden als Graph dargestellt, und der **Algorithmus von Tarjan** findet darin die Gruppen von Werten, die voneinander abhängen. Er ist linear, in $O(V + E)$, wobei $V$ die Anzahl der Werte und $E$ die Anzahl der Abhängigkeiten ist. Er wird nur erneut ausgeführt, wenn sich eine Abhängigkeit ändert.

**Vorrang für den ältesten.** In einer solchen Gruppe liest ein Wert die **nach** ihm erstellten Werte ohne Verzögerung. Die **vor** ihm erstellten Werte (und sich selbst, falls er sich referenziert) liest er mit einer Verzögerung von einem Schritt $d$. Wurden zwei Werte gleichzeitig erstellt, gilt der mit der kleinsten Kennung als der älteste. So enthält jede Schleife mindestens eine Verzögerung.

Ist zum Beispiel $A$ älter als $B$:

$$A(t) = f\big(B(t)\big) \qquad B(t) = g\big(A(t - d)\big)$$

Der Einfluss bleibt gegenseitig, aber das Hin und Her läuft in der Zeit ab, und jeder Wert bleibt genau gleich seiner Funktion. Werte, die zu keiner Schleife gehören, erfahren keine Verzögerung.

**Dauer eines Schritts.** Der Schritt $d$ beträgt standardmäßig ein Jahr. Der Dschinn kann für jeden Einfluss einen anderen wählen, je nach der tatsächlichen Geschwindigkeit der Reaktion (einige Tage bei einer Epidemie, mehrere Monate bei Löhnen).

**Ausgangspunkt.** Die Schleife beginnt am ersten Datum, an dem alle ihre Werte einen Interpolationspunkt haben. Für jedes vor diesem Beginn gelesene Datum nimmt der verzögerte Einfluss den Wert an, der ohne die schleifenbildenden Beweise berechnet wird. Gibt es keinen anderen Beweis, muss der Beweis einen **Anfangswert** liefern, den der Dschinn wie die anderen Werte bewertet.

**Bewertungen in einer Schleife.** Wahrheitsgrad und Unsicherheit werden nicht bei jedem Schritt neu berechnet: Sonst würden sie bei jeder Runde sinken, und ein Beweis würde irgendwann unter die [Ausschlussschwelle](#numerischer-wert-und-funktion) fallen, obwohl sich nichts geändert hat. Ein verzögert gelesener Einfluss liefert daher seinen Wert aus dem vorherigen Schritt, aber seine Bewertungen, die **ohne die schleifenbildenden Beweise** berechnet wurden (oder die des Anfangswerts, falls es keinen anderen Beweis gibt). So durchlaufen die Bewertungen die Schleife nur ein einziges Mal.

**Berechnungsgrenze.** Die ersten $1000$ Schritte dauern $d$; danach verdoppelt sich die Dauer eines Schritts alle $100$ Schritte. Diese Einteilung beginnt immer am Anfang der Schleife und hängt nicht vom betrachteten Datum ab: Das Verschieben der Zeitmaschine ändert daher nie die Vergangenheit. Weit entfernte Daten sind etwas weniger genau, lassen sich aber weiterhin schnell berechnen.

---

← [Zurück: Funktionsweise](./funktionsweise.md) · [Weiter: Programmierung](./programmierung.md) →

| 📖 **Inhalt** |
| :--- |
| [Präsentation](./praesentation.md) |
| [Funktionsweise](./funktionsweise.md) |
| ▶ **Beweissystem** |
| [Programmierung](./programmierung.md) |
| [Struktur](./structure.md) |
