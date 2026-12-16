🌐 **Langue :** [English](../EN/structure.md) · **Français** · [Español](../ES/structure.md) · [Deutsch](../DE/structure.md)

---

# Structure du projet

Projet SvelteKit (TypeScript) de simulation de monde, développé en « spec driven development » : la spec (dossier `spec/`) décrit presque tout le logiciel, et le code en découle (voir [programmation.md](programmation.md)).

## Arborescence

```
world_simulation_2/
├── AGENTS.md                 Instructions pour l'IA (renvoie vers spec/EN/programing.md)
├── README.md                 Présentation générale
├── structure.md              Ce fichier
├── hypothesis.vibe           Fichier d'hypothèses (format « vibe »)
├── ressource.vibe            Fichier de ressources (format « vibe »)
├── delete_db.ts              Script de suppression de la base de données
├── migration.ts              Script de migration de la base de données
├── package.json              Dépendances et scripts npm
├── package-lock.json
├── svelte.config.js          Configuration SvelteKit
├── vite.config.ts            Configuration Vite
├── tsconfig.json             Configuration TypeScript
├── prettier.config.js        Configuration Prettier
├── .prettierignore
├── .npmrc
├── .gitignore
├── .env                      Variables d'environnement (non versionné)
├── .vscode/                  Extensions recommandées pour VS Code
├── project.inlang/           Configuration inlang (internationalisation)
├── messages/                 Textes de l'interface traduits (de, en, es, fr)
├── spec/                     Spécification du projet (voir ci-dessous)
├── src/                      Code source (voir ci-dessous)
└── static/                   Fichiers statiques servis tels quels
```

## `spec/` : la spécification

Un dossier par langue, avec les mêmes documents traduits :

| Dossier | Documents |
| --- | --- |
| `spec/FR/` | `presentation.md`, `fonctionnement.md`, `operation.md`, `programmation.md` |
| `spec/EN/` | `presentation.md`, `functioning.md`, `operation.md`, `programing.md` |
| `spec/ES/` | `presentacion.md`, `funcionamiento.md`, `operacion.md`, `programacion.md` |
| `spec/DE/` | `praesentation.md`, `funktionsweise.md`, `berechnung.md`, `programmierung.md` |

Rôle des quatre documents (même ordre dans chaque langue) : présentation du projet, fonctionnement du système, opérations/calculs, et méthode de programmation.

## `src/` : le code source

```
src/
├── app.html                  Gabarit HTML de l'application
├── app.d.ts                  Types globaux SvelteKit
├── hooks.ts                  Hooks communs (client et serveur)
├── hooks.server.ts           Hooks côté serveur
├── lib/                      Bibliothèque interne (alias $lib)
└── routes/                   Pages et endpoints
```

### `src/lib/`

```
lib/
├── index.ts
├── actions/                  Actions Svelte
│   ├── clickOutside.ts       Détecte un clic en dehors d'un élément
│   └── reveal.ts             Animation d'apparition
├── assets/                   favicon.svg, video.webm, video-phone.webm
├── stores/                   Stores Svelte (état partagé)
│   ├── debate.ts
│   ├── navbar.ts
│   ├── simulation.ts
│   └── simulationYear.ts
├── simulation/               Modèle de simulation (logique, côté client et serveur)
├── server/                   Code exécuté uniquement côté serveur
└── simulation.zip            Archive de la simulation
```

#### `src/lib/simulation/` : le modèle

| Fichier / dossier | Contenu |
| --- | --- |
| `Action.ts`, `Material_resouce.ts`, `Relation.ts`, `Translation.ts`, `fact.ts` | Objets de base de la simulation |
| `Proof.ts`, `ProofResolution.ts` | Système de preuves |
| `Influence.ts` | Influences et expression des preuves |
| `Existence.ts`, `CountThreshold.ts`, `ProbabilityDistribution.ts` | Existence, seuils et probabilités |
| `RelationApplication.ts`, `RelationInfluence.ts` | Application et influence des relations |
| `TimeAxis.ts` | Axe du temps |
| `renderSvg.ts` | Rendu SVG |
| `character/` | `Character.ts`, `Interest_group.ts`, `Organization.ts`, `Person.ts` |
| `event/` | `event.ts`, `Evolution.ts`, `EvolutionFunction.ts`, `EvolutionType.ts`, `Ranking.ts` |

#### `src/lib/server/` : côté serveur

```
server/
├── utils/
│   └── database.ts           Accès à la base de données
└── simulation_object/        Objets de simulation côté serveur
    ├── Action.ts, BaseSimulationObject.ts, Genie.ts, GeniePrompt.ts
    ├── Influence.ts, JsonSchema.ts, Material_resouce.ts, PgConversion.ts
    ├── Proof.ts, Relation.ts, Translation.ts, Value.ts, fact.ts
    ├── character/            Character.ts, Interest_group.ts, Organization.ts, Person.ts
    └── event/                event.ts, Evolution.ts, Ranking.ts
```

`PgConversion.ts` laisse penser à une conversion vers PostgreSQL ; `Genie.ts` et `GeniePrompt.ts` concernent la génération par IA.

### `src/routes/`

```
routes/
├── +layout.svelte            Mise en page commune
├── +page.svelte              Page d'accueil
├── Crystal-ball.svelte       Composant boule de cristal
├── Footer.svelte             Pied de page
├── navbar.svelte             Barre de navigation
└── simulation/               Page /simulation
    ├── +page.svelte, +page.server.ts
    ├── DatedValue.svelte, EvolutionChart.svelte, Main-background.svelte
    ├── InfluenceSection.svelte, ProofList.svelte, ScoreFunction.svelte, TimeMachine.svelte
    ├── ValueParameters.svelte
    └── backfill-proofs/
        └── +server.ts        Endpoint serveur (recalcul des preuves)
```

## `static/`

```
static/
├── crystal-ball.svg
├── robots.txt
├── favicon/                  Icônes du site et site.webmanifest
└── icon/                     burger-menu, dark-mode, light-mode
    └── flag/                 Drapeaux : ar, de, en, es, fr, ru, zh
```

## Dossiers générés (non versionnés)

- `node_modules/` : dépendances npm
- `.svelte-kit/` : fichiers générés par SvelteKit

---

← [Précédent : Programmation](./programmation.md)

| 📖 **Sommaire** |
| :--- |
| [Présentation](./presentation.md) |
| [Fonctionnement](./fonctionnement.md) |
| [Système de preuve](./operation.md) |
| [Programmation](./programmation.md) |
| ▶ **Structure** |
