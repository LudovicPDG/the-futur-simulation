🌐 **Sprache:** [English](../EN/functioning.md) · [Français](../FR/fonctionnement.md) · [Español](../ES/funcionamiento.md) · **Deutsch**

---

# Funktionsweise

Die Simulation besteht aus **Fakten** und **Verknüpfungen**:

- ein **Fakt** ist etwas in der Welt: eine Person, eine Organisation, ein Ereignis, eine Aktion …
- eine **Verknüpfung** verbindet Fakten miteinander und beschreibt, wie der eine den anderen beeinflusst.

Die Simulation wird somit als Graph dargestellt: Die Fakten sind die Knoten, die Verknüpfungen sind die Kanten zwischen ihnen.

Vier Mechanismen halten das Ganze am Laufen:

1. [Der Dschinn](#der-dschinn) erstellt und schätzt die Elemente.
2. [Die Zeitmaschine](#die-zeitmaschine) ändert die simulierte Epoche.
3. [Die Fakten](#die-fakten) haben vordefinierte Typen, die voneinander erben.
4. [Die Verknüpfungen](#die-verknüpfungen) übertragen den Einfluss von einem Fakt auf den anderen.

Schließlich kann [alles angefochten werden](#das-beweissystem), dank der Beweise.

---

## Der Dschinn

Der Dschinn ist die KI der Simulation. Der Nutzer spricht in natürlicher Sprache mit ihm, zum Beispiel „erstelle diese Organisation“ oder „füge diesen Beweis hinzu“.

Er dient dazu, die Welt aufzubauen, ohne dass der Nutzer alles von Hand ausfüllen muss:

- er erstellt die Fakten (Personen, Organisationen, Ereignisse, Aktionen …);
- bei einer realen Person oder Organisation versucht er, verlässliche Informationen zu finden;
- er schätzt die Startwerte: Daten, Mengen, Wahrscheinlichkeiten;
- er erstellt die Verknüpfungen zwischen den Fakten;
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

## Die Verknüpfungen

Eine Verknüpfung verbindet zwei Fakten beliebigen Typs und beschreibt, wie ein Merkmal des einen ein Merkmal des anderen beeinflusst. Zum Beispiel: „Je höher die Arbeitslosigkeit, desto stärker sinkt die Zufriedenheit einer Gruppe.“

Verknüpfte Fakten bilden einen Graphen: Wird ein Fakt verändert, verändern sich die mit ihm verbundenen, und so weiter, Schritt für Schritt.

Eine Verknüpfung hat wie ein Fakt eine Existenz, eine Originalität und eine Auswirkung. Sie besteht aus **Elementen**, die jeweils beschreiben, wie ein Merkmal eines Fakts A ein Merkmal eines Fakts B beeinflusst. Ein Element kann in eine Richtung, in die andere oder in beide wirken. Wie die Werte eines Fakts können alle Elemente einer Verknüpfung durch Beweise angefochten werden.

Jedes Element einer Verknüpfung besitzt einen **Wahrheitsgrad**, eine **Unsicherheit** (obere und untere) und eine **Originalität**, wie die meisten Werte eines Fakts. Außerdem besitzt es einen eigenen Wert, die **Stärke**, die die Intensität des Einflusses der Verknüpfung beschreibt.

Um zu erfahren, wie eine Verknüpfung einen Fakt verändert, [klicken Sie hier](./berechnung.md#verknüpfung).

---

## Beweissystem und Wert

### Wert

In dieser Simulation besitzt jeder Wert Wertparameter, nämlich: Unsicherheit und Wahrheitsgrad.

Außerdem besitzt jeder Wert eine Auswirkung, die aus zwei Werten besteht (der durchschnittlichen Auswirkung und der Anzahl betroffener Personen). Sie beschreibt, wie stark dieser Wert andere Werte beeinflusst. Wenn du mehr über die Auswirkung wissen möchtest, [klicke hier](#auswirkung-und-gesamtwert).

Numerische Werte und Funktionen haben zwei Arten von Wahrheitsgrad: den Wahrheitsgrad nach unten und den Wahrheitsgrad nach oben.

Werte, die Teil einer Tabelle sind, besitzen zwei weitere Wertparameter: Originalität und Relevanz.

Wofür diese verschiedenen Wertparameter im Einzelnen dienen:

- **Wahrheitsgrad**: wie wahrheitsgemäß der Dschinn diesen Wert einschätzt;
- **Unsicherheit**: beschreibt, wie unsicher sich die Menschen bezüglich dieses Wertes sind;
- **Relevanz**: wie relevant dieser Wert in Bezug auf den Fakt ist. Ein Beweis kann wahr, aber irrelevant sein;
- **Originalität**: wie originell der Beweis ist und wie viel Neues er beiträgt. Das verhindert Duplikate und Spam.

### Das Beweissystem

Nichts gilt als Wahrheit: **Jedes Element kann angefochten werden**, sei es ein Fakt, eine Verknüpfung oder ein bestimmter Wert.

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
- Der ursprüngliche Beweis wird unter seinen Unterbeweisen kopiert, damit er ebenfalls im Ergebnis berücksichtigt wird. Diese Kopie kann nicht geändert werden.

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
