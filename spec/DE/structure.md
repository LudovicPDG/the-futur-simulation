🌐 **Sprache:** [English](../EN/structure.md) · [Français](../FR/structure.md) · [Español](../ES/structure.md) · **Deutsch**

---

# Projektstruktur

SvelteKit-Projekt (TypeScript) zur Weltsimulation, entwickelt nach dem „Spec Driven Development": Die Spezifikation (Ordner `spec/`) beschreibt fast die gesamte Software, und der Code ergibt sich daraus (siehe [programmierung.md](programmierung.md)).

## Verzeichnisbaum

```
world_simulation_2/
├── AGENTS.md                 Anweisungen für die KI (verweist auf spec/EN/programing.md)
├── README.md                 Allgemeine Vorstellung
├── structure.md              Projektstruktur (französische Version)
├── hypothesis.vibe           Hypothesen-Datei („Vibe"-Format)
├── ressource.vibe            Ressourcen-Datei („Vibe"-Format)
├── delete_db.ts              Skript zum Löschen der Datenbank
├── migration.ts              Skript zur Datenbankmigration
├── package.json              Abhängigkeiten und npm-Skripte
├── package-lock.json
├── svelte.config.js          SvelteKit-Konfiguration
├── vite.config.ts            Vite-Konfiguration
├── tsconfig.json             TypeScript-Konfiguration
├── prettier.config.js        Prettier-Konfiguration
├── .prettierignore
├── .npmrc
├── .gitignore
├── .env                      Umgebungsvariablen (nicht versioniert)
├── .vscode/                  Empfohlene VS-Code-Erweiterungen
├── project.inlang/           inlang-Konfiguration (Internationalisierung)
├── messages/                 Übersetzte Texte der Oberfläche (de, en, es, fr)
├── spec/                     Projektspezifikation (siehe unten)
├── src/                      Quellcode (siehe unten)
└── static/                   Statische Dateien, unverändert ausgeliefert
```

## `spec/`: die Spezifikation

Ein Ordner pro Sprache, mit denselben übersetzten Dokumenten:

| Ordner | Dokumente |
| --- | --- |
| `spec/FR/` | `presentation.md`, `fonctionnement.md`, `operation.md`, `programmation.md` |
| `spec/EN/` | `presentation.md`, `functioning.md`, `operation.md`, `programing.md` |
| `spec/ES/` | `presentacion.md`, `funcionamiento.md`, `operacion.md`, `programacion.md` |
| `spec/DE/` | `praesentation.md`, `funktionsweise.md`, `berechnung.md`, `programmierung.md` |

Rolle der vier Dokumente (in jeder Sprache dieselbe Reihenfolge): Projektvorstellung, Funktionsweise des Systems, Operationen/Berechnungen und Programmiermethode.

## `src/`: der Quellcode

```
src/
├── app.html                  HTML-Vorlage der Anwendung
├── app.d.ts                  Globale SvelteKit-Typen
├── hooks.ts                  Gemeinsame Hooks (Client und Server)
├── hooks.server.ts           Serverseitige Hooks
├── lib/                      Interne Bibliothek (Alias $lib)
└── routes/                   Seiten und Endpunkte
```

### `src/lib/`

```
lib/
├── index.ts
├── actions/                  Svelte-Actions
│   ├── clickOutside.ts       Erkennt einen Klick außerhalb eines Elements
│   └── reveal.ts             Einblend-Animation
├── assets/                   favicon.svg, video.webm, video-phone.webm
├── stores/                   Svelte-Stores (gemeinsamer Zustand)
│   ├── debate.ts
│   ├── navbar.ts
│   ├── simulation.ts
│   └── simulationYear.ts
├── simulation/               Simulationsmodell (Logik, Client und Server)
├── server/                   Nur auf dem Server ausgeführter Code
└── simulation.zip            Archiv der Simulation
```

#### `src/lib/simulation/`: das Modell

| Datei / Ordner | Inhalt |
| --- | --- |
| `Action.ts`, `Material_resouce.ts`, `Relation.ts`, `Translation.ts`, `fact.ts` | Grundobjekte der Simulation |
| `Proof.ts`, `ProofResolution.ts` | Beweissystem |
| `Influence.ts` | Einflüsse und Ausdruck der Beweise |
| `Existence.ts`, `CountThreshold.ts`, `ProbabilityDistribution.ts` | Existenz, Schwellenwerte und Wahrscheinlichkeiten |
| `RelationApplication.ts`, `RelationInfluence.ts` | Anwendung und Einfluss von Beziehungen |
| `TimeAxis.ts` | Zeitachse |
| `renderSvg.ts` | SVG-Rendering |
| `character/` | `Character.ts`, `Interest_group.ts`, `Organization.ts`, `Person.ts` |
| `event/` | `event.ts`, `Evolution.ts`, `EvolutionFunction.ts`, `EvolutionType.ts`, `Ranking.ts` |

#### `src/lib/server/`: Serverseite

```
server/
├── utils/
│   └── database.ts           Datenbankzugriff
└── simulation_object/        Serverseitige Simulationsobjekte
    ├── Action.ts, BaseSimulationObject.ts, Genie.ts, GeniePrompt.ts
    ├── Influence.ts, JsonSchema.ts, Material_resouce.ts, PgConversion.ts
    ├── Proof.ts, Relation.ts, Translation.ts, Value.ts, fact.ts
    ├── character/            Character.ts, Interest_group.ts, Organization.ts, Person.ts
    └── event/                event.ts, Evolution.ts, Ranking.ts
```

`PgConversion.ts` deutet auf eine Konvertierung nach PostgreSQL hin; `Genie.ts` und `GeniePrompt.ts` betreffen die KI-Generierung.

### `src/routes/`

```
routes/
├── +layout.svelte            Gemeinsames Layout
├── +page.svelte              Startseite
├── Crystal-ball.svelte       Komponente Kristallkugel
├── Footer.svelte             Fußzeile
├── navbar.svelte             Navigationsleiste
└── simulation/               Seite /simulation
    ├── +page.svelte, +page.server.ts
    ├── DatedValue.svelte, EvolutionChart.svelte, Main-background.svelte
    ├── InfluenceSection.svelte, ProofList.svelte, ScoreFunction.svelte, TimeMachine.svelte
    ├── ValueParameters.svelte
    └── backfill-proofs/
        └── +server.ts        Server-Endpunkt (Neuberechnung der Beweise)
```

## `static/`

```
static/
├── crystal-ball.svg
├── robots.txt
├── favicon/                  Website-Icons und site.webmanifest
└── icon/                     burger-menu, dark-mode, light-mode
    └── flag/                 Flaggen: ar, de, en, es, fr, ru, zh
```

## Generierte Ordner (nicht versioniert)

- `node_modules/`: npm-Abhängigkeiten
- `.svelte-kit/`: von SvelteKit generierte Dateien

---

← [Zurück: Programmierung](./programmierung.md)

| 📖 **Inhalt** |
| :--- |
| [Präsentation](./praesentation.md) |
| [Funktionsweise](./funktionsweise.md) |
| [Beweissystem](./berechnung.md) |
| [Programmierung](./programmierung.md) |
| ▶ **Struktur** |
