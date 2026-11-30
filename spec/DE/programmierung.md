🌐 **Sprache:** [English](../EN/programing.md) · [Français](../FR/programmation.md) · [Español](../ES/programacion.md) · **Deutsch**

---

Dieses Projekt folgt einer Methode namens „Spec Driven Development" (spezifikationsgetriebene Entwicklung), die sehr strikt angewendet wird: Nahezu die gesamte Software muss in der Spec beschrieben sein.

Das hat zwei Vorteile:

- Das Projekt bleibt auch für Personen ohne technische Kenntnisse in der Softwareentwicklung verständlich;
- Das Projekt kann mit Hilfe einer KI geändert werden, indem einfach die Spec geändert wird.

Ablauf:

1. Der Benutzer ändert die Spec.
2. Der Benutzer bittet seine KI, diese Änderungen umzusetzen.
3. Die KI liest, was der Benutzer in der Spec geändert hat, und nimmt dann die entsprechenden Änderungen im Code vor.

Damit dies funktioniert, muss der Benutzer ein Versionierungssystem wie Git verwenden. Mit Git macht er zum Beispiel jedes Mal einen `commit` und einen `push`, wenn er mit der Arbeit der KI zufrieden ist. So können der Benutzer und die KI leicht vergleichen, was sich geändert hat, und bei Bedarf zu einem früheren Stand zurückkehren.

---

← [Zurück: Beweissystem](./berechnung.md) · [Weiter: Struktur](./structure.md) →

| 📖 **Inhalt** |
| :--- |
| [Präsentation](./praesentation.md) |
| [Funktionsweise](./funktionsweise.md) |
| [Beweissystem](./berechnung.md) |
| ▶ **Programmierung** |
| [Struktur](./structure.md) |
