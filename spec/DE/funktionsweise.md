🌐 **Sprache:** [English](../EN/functioning.md) · [Français](../FR/fonctionnement.md) · [Español](../ES/funcionamiento.md) · **Deutsch**

---

# Funktionsweise

Die Simulation besteht aus **Fakten**, deren Werte durch **Einflüsse** voneinander abhängen können:

- ein **Fakt** ist etwas in der Welt: eine Person, eine Organisation, ein Ereignis, eine Aktion …
- ein **Einfluss** gibt an, dass ein Wert von einem anderen Wert desselben oder eines anderen Fakts abhängt.

Die Simulation wird somit als Graph dargestellt: Die Fakten sind die Knoten, die Einflüsse zwischen ihren Werten sind die Kanten.

Vier Mechanismen halten das Ganze am Laufen:

1. [Der Dschinn](#der-dschinn) erstellt und schätzt die Elemente.
2. [Die Zeitmaschine](#die-zeitmaschine) ändert die simulierte Epoche.
3. [Die Fakten](#die-fakten) haben vordefinierte Typen, die voneinander erben.
4. [Die Einflüsse](#die-einflüsse) übertragen die Änderungen von einem Wert auf den anderen.

Schließlich kann [alles angefochten werden](#das-beweissystem), dank der Beweise.

---

## Der Dschinn

Der Dschinn ist die KI der Simulation. Der Nutzer spricht in natürlicher Sprache mit ihm, zum Beispiel „erstelle diese Organisation“ oder „füge diesen Beweis hinzu“.

Er dient dazu, die Welt aufzubauen, ohne dass der Nutzer alles von Hand ausfüllen muss:

- er erstellt die Fakten (Personen, Organisationen, Ereignisse, Aktionen …);
- bei einer realen Person oder Organisation versucht er, verlässliche Informationen zu finden;
- er schätzt die Startwerte: Daten, Mengen, Wahrscheinlichkeiten;
- er deklariert die Einflüsse zwischen den Werten;
- er bewertet die Beweise: ihre Glaubwürdigkeit und ihre Auswirkung.

KI ist teuer: Der Dschinn greift nur ein, wenn ein Element erstellt oder geändert wird. Danach berechnet die Simulation die Folgen allein.

---

## Die Zeitmaschine

In dieser Simulation lässt sich die modellierte Epoche mithilfe eines Elements namens Zeitmaschine ändern. Dazu genügt es, die Bildlaufleiste der Zeitmaschine am rechten Bildschirmrand zu verschieben oder das Datum oberhalb dieses Elements manuell zu ändern. Dadurch ändern sich bestimmte Variablen der Simulation, denn die meisten numerischen Werte sind hier Funktionen, die als Argument eine Variable t erhalten, die die Entwicklung des Elements in der Zeit beschreibt. Die Zeitmaschine ändert also das Argument t der verschiedenen Funktionen.

---

## Die Fakten

Fakten sind der Grundbaustein der Simulation: ein generischer Typ, der jede Art von Ding darstellen kann.
In der Simulation existieren bereits einige Fakttypen. Jeder hat eigene Felder, und manche Typen **erben** von einem anderen: Sie übernehmen alles, was ihr Elternteil enthält, und fügen dann ihre Besonderheiten hinzu.

```
Fakt
├─ Aktion
├─ Materielle Ressource
├─ Figur
│  ├─ Person
│  └─ Organisation
│     └─ Interessengruppe
└─ Ereignis
   ├─ Entwicklung
   └─ Rangliste
```

### Fakt

Er ist die Grundlage von allem. Alle anderen Typen erben von ihm. Ein Fakt besitzt:

- einen **Namen** und eine **Beschreibung**;
- einen **Typ**;
- zusätzliche **freie Informationen**;
- eine **Existenz**: die Wahrscheinlichkeit, dass der Fakt zu einem bestimmten Datum tatsächlich existiert. Sie liegt vor seinem Beginn nahe 0, währenddessen hoch und fällt nach seinem Ende wieder auf 0. Ein erfundener oder fiktiver Fakt bleibt bei einem sehr niedrigen Wert;
- eine **Originalität**: Ist es eine Kopie von etwas Bestehendem? Sie verhindert, dass dasselbe wiederholt wird, um mehr Gewicht zu bekommen;
- eine **Auswirkung**: der durchschnittliche Effekt des Fakts auf jede Figur, die er betrifft;
- eine **Anzahl betroffener Personen**.

Ein Fakt ohne weiteren Typ ist also die allgemeinste Aussage, zum Beispiel „es gibt 8 Milliarden Menschen“.

### Figur

Eine Figur ist ein Fakt, der handeln kann. Sie erbt von Fakt und fügt hinzu:

- **Geld**, das sie besitzt oder kontrolliert;
- **Fähigkeiten**: was sie tun kann;
- **Absichten**: was sie tun oder erreichen will;
- eine **Zufriedenheit**: der Anteil ihrer Absichten, die verwirklicht sind.

Eine Figur kann von dreierlei Art sein:

- **Person**: ein Individuum. Ihre Existenz reicht von der Geburt bis zum Tod.
- **Organisation**: Unternehmen, Verein, Staat, Partei … Sie ersetzt die Zufriedenheit durch die **durchschnittliche Zufriedenheit ihrer Mitglieder** und fügt die **Anzahl der Personen** hinzu, aus denen sie besteht. Ihre Existenz reicht von der Gründung bis zur Auflösung.
- **Interessengruppe**: eine Organisation, deren Mitglieder dieselbe Absicht teilen (Umweltschützer, Konservative …). Sie erbt alles, was eine Organisation hat. Sie erlaubt es, ein Ereignis oder eine Aktion mit einer ganzen Gruppe zu verknüpfen statt mit Millionen einzelner Personen, oder mit mehreren Gruppen.

### Ereignis

Ein Ereignis ist ein Fakt, der eintreten kann. Es erbt von Fakt, und seine Existenz wird zur Wahrscheinlichkeit, dass es stattfindet. Es gibt zwei Varianten:

- **Entwicklung**: eine Kurve, die eine Größe im Zeitverlauf beschreibt (CO₂-Emissionen, Ölpreis …), mit einer Einheit und einer Unsicherheitsspanne.
- **Rangliste**: eine Liste von Elementen mit einem Wert (Wahlergebnis, Meisterschaft …).

### Aktion

Eine Aktion ist ein Fakt, der von einer oder mehreren Figuren ausgeführt wird. Sie erbt von Fakt und beschreibt, was zum Handeln nötig ist:

- die verwendeten **materiellen Ressourcen** und die erforderlichen;
- das verwendete **Geld** und das erforderliche Geld;
- die eingesetzten **Menschen** und die erforderlichen.

### Materielle Ressource

Ein Gegenstand, ein Material oder eine Maschine. Sie erbt von Fakt und fügt ihre **Stückzahl**, ihren **finanziellen Wert** und das hinzu, was sie ermöglicht.

---

## Die Einflüsse

Ein Einfluss gibt an, dass ein Wert von einem anderen abhängt, ob dieser zum selben Fakt gehört oder zu einem anderen. Zum Beispiel: „Je höher die Arbeitslosigkeit, desto stärker sinkt die Zufriedenheit einer Gruppe“: Die Zufriedenheit der Gruppe nimmt die Arbeitslosigkeit als Einfluss.

Die so verbundenen Werte bilden einen Graphen: Wird ein Wert verändert, verändern sich die von ihm abhängigen, und so weiter, Schritt für Schritt. Zwei Werte können sich auch [gegenseitig beeinflussen](./berechnung.md#einflussschleifen).

Einflüsse werden in den [Beweisen](#das-beweissystem) eines Werts deklariert und können daher durch andere Beweise angefochten werden. Um zu erfahren, wie man sie deklariert, [klicken Sie hier](#deklaration-der-einflüsse); um zu erfahren, wie sie auf einen Wert wirken, [klicken Sie hier](./berechnung.md#einfluss).

---

## Beweissystem und Wert

### Wert

In dieser Simulation besitzt jeder Wert Wertparameter, nämlich: Unsicherheit und Wahrheitsgrad.

Außerdem besitzt jeder Wert eine Auswirkung, die aus zwei Werten besteht (der durchschnittlichen Auswirkung und der Anzahl betroffener Personen). Sie beschreibt, wie stark dieser Wert andere Werte beeinflusst. Wenn du mehr über die Auswirkung wissen möchtest, [klicke hier](#auswirkung-und-gesamtwert).

Numerische Werte und Funktionen haben zwei Arten von Unsicherheit: die niedrige und die hohe Unsicherheit.

Werte, die Teil einer Tabelle sind, besitzen zwei weitere Wertparameter: Originalität und Relevanz.

Wofür diese verschiedenen Wertparameter im Einzelnen dienen:

- **Wahrheitsgrad**: wie wahrheitsgemäß der Dschinn diesen Wert einschätzt;
- **Unsicherheit**: beschreibt, wie unsicher sich die Menschen bezüglich dieses Wertes sind;
- **Relevanz**: wie relevant dieser Wert in Bezug auf den Fakt ist. Ein Beweis kann wahr, aber irrelevant sein;
- **Originalität**: wie originell der Beweis ist und wie viel Neues er beiträgt. Das verhindert Duplikate und Spam.

Es gibt verschiedene Arten von Werten: Textwerte und numerische Werte (Zahl, Funktion, boolescher Wert).

Die Wertparameter sind immer Funktionen mit dem Parameter $t$ (der Zeit).

Die meisten numerischen Werte sind Funktionen, die mindestens $t$ als Parameter haben, also die Zeit in der Simulation. Darüber hinaus können sie weitere Parameter haben, die sich auf andere Werte der Simulation beziehen oder nicht, [wie weiter unten erklärt](#das-einflusssystem-der-beweise).

Da es schwierig ist, von Hand eine Funktion zu erstellen, die der tatsächlichen Entwicklung eines Werts entspricht, kann der Nutzer sie erstellen lassen, indem er mehrere Punkte setzt (sogenannte **Interpolationspunkte**). Eine **Interpolationsfunktion** verbindet dann diese Punkte, [wie hier beschrieben](./berechnung.md#interpolation-und-interpolationspunkte). Für den Teil der Kurve vor dem ersten und nach dem letzten Punkt werden **Extrapolationsfunktionen** verwendet, die die Kurve fortsetzen.

Bei Werten, die neben $t$ auch Parameter haben, die sich auf andere Werte beziehen, können die einfachen Punkte durch **Funktionen** ersetzt werden (Interpolationspunkte mit Funktionswert), die den Einfluss jedes Elements zu einem gegebenen Zeitpunkt $t$ beschreiben. Wie bei einfachen Punkten zeichnet eine Interpolationsfunktion dann eine Kurve, die zu jedem dieser Zeitpunkte der entsprechenden Funktion gleicht. [Dies wird hier genauer beschrieben](./berechnung.md#interpolationspunkt-mit-funktionswert).

### Das Beweissystem

Nichts gilt als Wahrheit: **Jedes Element kann angefochten werden**, sei es ein Fakt, ein Einfluss oder ein bestimmter Wert.

Jeder Wert entsteht mit einem **ursprünglichen Beweis**: dem ersten Vorschlag mit seinen Quellen, seinen Bewertungen und seinen etwaigen Einflüssen.

Dazu fügt man einen **Beweis** hinzu: ein Argument, das einen anderen Wert vorschlägt. Ein Beweis enthält:

- was er anficht und den Wert, den er vorschlägt;
- **Quellen**;
- wie man ihn **überprüft** und wie man ihn **widerlegt**;
- seine eigenen Bewertungen: Wahrheitsgrad, Unsicherheit, Relevanz und Originalität.

Bei Werten, auf denen keine mathematische Operation möglich ist, wie Textwerten oder Tabellen, wird der Wert des Beweises mit der besten Bewertung übernommen, die aus seinem Wahrheitsgrad und seiner Relevanz berechnet wird. [Diese Operation ist hier im Detail beschrieben](./berechnung.md#text-und-tabelle).

Bei numerischen Werten und Funktionen wird einfach der gewichtete Mittelwert aller vorgeschlagenen Werte gebildet. Das Gewicht jedes Beweises wird aus seinem Wahrheitsgrad, seiner Originalität und seiner Relevanz berechnet. Ein Beweis, bei dem eine dieser Bewertungen zu niedrig ist, wird ignoriert, um zu verhindern, dass jemand einen Fakt unter zahlreichen kleinen wertlosen Beweisen begräbt oder ihn durch Ausreißerdaten verfälscht. [Diese Operation ist hier im Detail beschrieben](./berechnung.md#numerischer-wert-und-funktion).

Bei Booleschen Werten wird kein Mittelwert gebildet: Jeder Beweis stimmt mit seinem Gewicht (wie oben berechnet) für „wahr“ oder „falsch“, und die Seite mit dem größeren Gesamtgewicht gewinnt. [Diese Operation ist hier im Detail beschrieben](./berechnung.md#boolescher-wert).

### Unterbeweise

Ein Beweis kann seinerseits durch einen **Unterbeweis** angefochten werden. Ein Unterbeweis funktioniert wie ein Beweis, mit zwei Unterschieden:

- Er kann nur die eigenen Werte des angefochtenen Beweises ändern (Name, Beschreibung, Quellen, Bewertungen usw.), nicht aber den Wert, den er vorschlägt.
- Der angefochtene Beweis wird unter seinen Unterbeweisen kopiert, damit er ebenfalls im Ergebnis berücksichtigt wird. Diese Kopie kann nicht geändert werden.

### Das Einflusssystem der Beweise

#### Rolle der Einflüsse

Einflüsse in einem Beweis ermöglichen es, dass sein Wert von anderen Werten der Simulation beeinflusst wird. Diese Einflüsse können von Werten desselben Fakts oder von Werten anderer Fakten stammen.

Um die verschiedenen Einflussfunktionen lesbarer zu machen, können auch nicht mit der Simulation verbundene Variablen und Unbekannte hinzugefügt werden, [wie weiter unten beschrieben](#deklaration-der-einflüsse).

Ein Beweis muss jedoch nicht viele Einflüsse haben: Er kann nur $t$ als Parameter verwenden und gar keinen Einfluss haben.

Besitzt ein Beweis Einflüsse, entwickelt sich sein Wert automatisch entsprechend deren Änderungen.

Werte, die neben der Zeit von Einflüssen abhängen, haben oft einen niedrigeren Wahrheitsgrad, weil es schwierig ist, die tatsächlichen Einflüsse eines Werts zu bestimmen. Aber so lässt sich dem Dschinn erklären, warum man denkt, was man denkt.

#### Deklaration der Einflüsse

Jeder Beweis kann die Elemente deklarieren, die seinen Wert beeinflussen. Er kann drei Arten von Elementen verwenden:

- **Verknüpfte Werte**: Werte, die zum Fakt des Werts oder zu anderen Elementen der Simulation gehören. Wenn sie sich ändern, ändert sich auch der Wert.

- **Unabhängige Variablen**: innerhalb des Werts deklarierte Variablen, die keinem vorhandenen Wert der Simulation entsprechen. Eine unabhängige Variable dient dazu, die Einflussfunktionen lesbarer zu machen. Sie besitzt einen eigenen Wert, der nur $t$ als Parameter hat, sowie einen eigenen Wahrheitsgrad, eine eigene Unsicherheit (hoch und niedrig), eine eigene Relevanz und eine eigene Originalität, die ebenfalls nur mit $t$ definierte Funktionen sind. Wie bei anderen Werten legt der Nutzer den Wert und die Unsicherheit fest, und der Dschinn vergibt Wahrheitsgrad, Originalität und Relevanz. Sie besitzt kein eigenes Beweissystem: Sie ist direkt in den Wert eingebettet. Sie kann über das Beweissystem des Werts geändert werden.

- **Unbekannte**: Variablen, deren Natur oder Ursprung man nicht kennt, von denen man aber weiß, dass sie das Endergebnis beeinflussen. Sie funktionieren wie unabhängige Variablen. Mit Unbekannten lassen sich nicht identifizierte Faktoren oder Phänomene berücksichtigen, die das Modell noch nicht erklären kann.

Die Funktionen, die die Einflüsse verbinden, bilden keinen eigenen Ausdruck: Sie sind die [Interpolationspunkte mit Funktionswert](./berechnung.md#interpolationspunkt-mit-funktionswert) des Werts. Am Datum jedes Punkts gibt eine Funktion der Einflüsse, zum Beispiel $f_{2030}(a, b, c)$, den Wert an. Sie wird unter diesem Punkt in der Kurve des Werts angezeigt.

Eine Schaltfläche **Einfluss** zeigt die Liste der Einflüsse des Werts, nach diesen drei Arten sortiert. Ist der Wert eine Entwicklung, befindet sich diese Schaltfläche in seiner Funktion, über der Kurve, sowohl beim Wert als auch beim **gewünschten Wert** eines Beweises. Andernfalls befindet sie sich in den Wertparametern. Jeder Einfluss zeigt seinen [Shapley-Wert und seinen Einflussanteil](./berechnung.md#einfluss) zum Datum der Zeitmaschine, mit einer Funktion, die die Entwicklung dieser beiden Werte zeigt. Ein verknüpfter Wert zeigt außerdem seinen eigenen Wert, seine obere und untere Unsicherheit, seine Wahrhaftigkeit, seine Relevanz und seine Originalität. Ein Wert ohne Einflüsse hat diese Schaltfläche nicht.

> [!IMPORTANT]
> Wenn ein Wert Einflüsse verwendet, darf er keinen konstanten Term haben. Will er dennoch einen oder mehrere konstante Terme, muss er eine Unbekannte oder eine unabhängige Variable verwenden.

In ein und demselben Wert steht ein Symbol immer für dieselbe Sache: Zwei Beweise eines Werts dürfen nicht denselben Namen für zwei verschiedene Einflüsse vergeben (zwei verschiedene Variablen oder eine Variable und ein verknüpfter Wert), und ein Einfluss, den mehrere Beweise teilen (derselbe verknüpfte Wert oder dieselbe Variable), hat in allen dasselbe Symbol. Ein Beweis, der diese Regel verletzt, wird abgelehnt, und der Geist erhält die bereits verwendeten Symbole, um sie wiederzuverwenden.

Die Einflüsse eines Werts sind die aller seiner Beweise zusammen. Seine funktionalen Stützpunkte sind der gewichtete Durchschnitt der Funktionen seiner Beweise zum Datum der Zeitmaschine: Zum Datum jedes Punkts wiegt jeder Beweis so viel wie seine Stimme im Wert, und ein Beweis ohne Funktion zu diesem Datum nimmt nicht am Durchschnitt teil. Eine von mehreren Beweisen geteilte Variable erhält auf die gleiche Weise den gewichteten Durchschnitt ihrer Teile. Die Funktion eines Punkts ist standardmäßig ausgeblendet: Eine Schaltfläche zeigt sie an oder blendet sie aus. Stammt sie von mehreren Beweisen, wird sie als gewichteter Durchschnitt mit ihrer Division angezeigt, $\dfrac{\sum_i w_i\,g_i}{\sum_i w_i}$, wobei $g_i$ die Funktion des Beweises $i$ und $w_i$ sein Gewicht in der Abstimmung ist.

Um zu erfahren, welche Auswirkung die Einflüsse auf die Werte haben, [klicken Sie hier](./berechnung.md#einfluss).

## Auswirkung und Gesamtwert

---

← [Zurück: Präsentation](./praesentation.md) · [Weiter: Beweissystem](./berechnung.md) →

| 📖 **Inhalt** |
| :--- |
| [Präsentation](./praesentation.md) |
| ▶ **Funktionsweise** |
| [Beweissystem](./berechnung.md) |
| [Programmierung](./programmierung.md) |
| [Struktur](./structure.md) |
