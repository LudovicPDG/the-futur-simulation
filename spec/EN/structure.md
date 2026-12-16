🌐 **Language:** **English** · [Français](../FR/structure.md) · [Español](../ES/structure.md) · [Deutsch](../DE/structure.md)

---

# Project structure

A SvelteKit (TypeScript) world-simulation project, built with "spec driven development": the spec (`spec/` folder) describes almost the whole software, and the code follows from it (see [programing.md](programing.md)).

## Tree

```
world_simulation_2/
├── AGENTS.md                 Instructions for the AI (points to spec/EN/programing.md)
├── README.md                 General overview
├── structure.md              Project structure (French version)
├── hypothesis.vibe           Hypotheses file ("vibe" format)
├── ressource.vibe            Resources file ("vibe" format)
├── delete_db.ts              Script that deletes the database
├── migration.ts              Database migration script
├── package.json              Dependencies and npm scripts
├── package-lock.json
├── svelte.config.js          SvelteKit configuration
├── vite.config.ts            Vite configuration
├── tsconfig.json             TypeScript configuration
├── prettier.config.js        Prettier configuration
├── .prettierignore
├── .npmrc
├── .gitignore
├── .env                      Environment variables (not versioned)
├── .vscode/                  Recommended VS Code extensions
├── project.inlang/           inlang configuration (internationalization)
├── messages/                 Translated interface texts (de, en, es, fr)
├── spec/                     Project specification (see below)
├── src/                      Source code (see below)
└── static/                   Static files served as-is
```

## `spec/`: the specification

One folder per language, with the same documents translated:

| Folder | Documents |
| --- | --- |
| `spec/FR/` | `presentation.md`, `fonctionnement.md`, `operation.md`, `programmation.md` |
| `spec/EN/` | `presentation.md`, `functioning.md`, `operation.md`, `programing.md` |
| `spec/ES/` | `presentacion.md`, `funcionamiento.md`, `operacion.md`, `programacion.md` |
| `spec/DE/` | `praesentation.md`, `funktionsweise.md`, `berechnung.md`, `programmierung.md` |

Role of the four documents (same order in every language): project presentation, how the system works, operations/calculations, and programming method.

## `src/`: the source code

```
src/
├── app.html                  HTML template of the application
├── app.d.ts                  Global SvelteKit types
├── hooks.ts                  Shared hooks (client and server)
├── hooks.server.ts           Server-side hooks
├── lib/                      Internal library ($lib alias)
└── routes/                   Pages and endpoints
```

### `src/lib/`

```
lib/
├── index.ts
├── actions/                  Svelte actions
│   ├── clickOutside.ts       Detects a click outside an element
│   └── reveal.ts             Appearance animation
├── assets/                   favicon.svg, video.webm, video-phone.webm
├── stores/                   Svelte stores (shared state)
│   ├── debate.ts
│   ├── navbar.ts
│   ├── simulation.ts
│   └── simulationYear.ts
├── simulation/               Simulation model (logic, client and server)
├── server/                   Code that runs on the server only
└── simulation.zip            Simulation archive
```

#### `src/lib/simulation/`: the model

| File / folder | Content |
| --- | --- |
| `Action.ts`, `Material_resouce.ts`, `Relation.ts`, `Translation.ts`, `fact.ts` | Basic simulation objects |
| `Proof.ts`, `ProofResolution.ts` | Proof system |
| `Influence.ts` | Influences and expression of the proofs |
| `Existence.ts`, `CountThreshold.ts`, `ProbabilityDistribution.ts` | Existence, thresholds and probabilities |
| `RelationApplication.ts`, `RelationInfluence.ts` | Application and influence of relations |
| `TimeAxis.ts` | Time axis |
| `renderSvg.ts` | SVG rendering |
| `character/` | `Character.ts`, `Interest_group.ts`, `Organization.ts`, `Person.ts` |
| `event/` | `event.ts`, `Evolution.ts`, `EvolutionFunction.ts`, `EvolutionType.ts`, `Ranking.ts` |

#### `src/lib/server/`: server side

```
server/
├── utils/
│   └── database.ts           Database access
└── simulation_object/        Server-side simulation objects
    ├── Action.ts, BaseSimulationObject.ts, Genie.ts, GeniePrompt.ts
    ├── Influence.ts, JsonSchema.ts, Material_resouce.ts, PgConversion.ts
    ├── Proof.ts, Relation.ts, Translation.ts, Value.ts, fact.ts
    ├── character/            Character.ts, Interest_group.ts, Organization.ts, Person.ts
    └── event/                event.ts, Evolution.ts, Ranking.ts
```

`PgConversion.ts` suggests a conversion to PostgreSQL; `Genie.ts` and `GeniePrompt.ts` relate to AI generation.

### `src/routes/`

```
routes/
├── +layout.svelte            Shared layout
├── +page.svelte              Home page
├── Crystal-ball.svelte       Crystal ball component
├── Footer.svelte             Footer
├── navbar.svelte             Navigation bar
└── simulation/               /simulation page
    ├── +page.svelte, +page.server.ts
    ├── DatedValue.svelte, EvolutionChart.svelte, Main-background.svelte
    ├── InfluenceSection.svelte, ProofList.svelte, ScoreFunction.svelte, TimeMachine.svelte
    ├── ValueParameters.svelte
    └── backfill-proofs/
        └── +server.ts        Server endpoint (proof recomputation)
```

## `static/`

```
static/
├── crystal-ball.svg
├── robots.txt
├── favicon/                  Site icons and site.webmanifest
└── icon/                     burger-menu, dark-mode, light-mode
    └── flag/                 Flags: ar, de, en, es, fr, ru, zh
```

## Generated folders (not versioned)

- `node_modules/`: npm dependencies
- `.svelte-kit/`: files generated by SvelteKit

---

← [Previous: Programming](./programing.md)

| 📖 **Contents** |
| :--- |
| [Presentation](./presentation.md) |
| [How it works](./functioning.md) |
| [Proof system](./operation.md) |
| [Programming](./programing.md) |
| ▶ **Structure** |
