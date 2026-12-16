🌐 **Idioma:** [English](../EN/structure.md) · [Français](../FR/structure.md) · **Español** · [Deutsch](../DE/structure.md)

---

# Estructura del proyecto

Proyecto SvelteKit (TypeScript) de simulación del mundo, desarrollado con «spec driven development»: la especificación (carpeta `spec/`) describe casi todo el software y el código se deriva de ella (véase [programacion.md](programacion.md)).

## Árbol de archivos

```
world_simulation_2/
├── AGENTS.md                 Instrucciones para la IA (remite a spec/EN/programing.md)
├── README.md                 Presentación general
├── structure.md              Estructura del proyecto (versión en francés)
├── hypothesis.vibe           Archivo de hipótesis (formato «vibe»)
├── ressource.vibe            Archivo de recursos (formato «vibe»)
├── delete_db.ts              Script que elimina la base de datos
├── migration.ts              Script de migración de la base de datos
├── package.json              Dependencias y scripts npm
├── package-lock.json
├── svelte.config.js          Configuración de SvelteKit
├── vite.config.ts            Configuración de Vite
├── tsconfig.json             Configuración de TypeScript
├── prettier.config.js        Configuración de Prettier
├── .prettierignore
├── .npmrc
├── .gitignore
├── .env                      Variables de entorno (no versionado)
├── .vscode/                  Extensiones recomendadas para VS Code
├── project.inlang/           Configuración de inlang (internacionalización)
├── messages/                 Textos de la interfaz traducidos (de, en, es, fr)
├── spec/                     Especificación del proyecto (véase abajo)
├── src/                      Código fuente (véase abajo)
└── static/                   Archivos estáticos servidos tal cual
```

## `spec/`: la especificación

Una carpeta por idioma, con los mismos documentos traducidos:

| Carpeta | Documentos |
| --- | --- |
| `spec/FR/` | `presentation.md`, `fonctionnement.md`, `operation.md`, `programmation.md` |
| `spec/EN/` | `presentation.md`, `functioning.md`, `operation.md`, `programing.md` |
| `spec/ES/` | `presentacion.md`, `funcionamiento.md`, `operacion.md`, `programacion.md` |
| `spec/DE/` | `praesentation.md`, `funktionsweise.md`, `berechnung.md`, `programmierung.md` |

Función de los cuatro documentos (mismo orden en cada idioma): presentación del proyecto, funcionamiento del sistema, operaciones/cálculos y método de programación.

## `src/`: el código fuente

```
src/
├── app.html                  Plantilla HTML de la aplicación
├── app.d.ts                  Tipos globales de SvelteKit
├── hooks.ts                  Hooks comunes (cliente y servidor)
├── hooks.server.ts           Hooks del lado del servidor
├── lib/                      Biblioteca interna (alias $lib)
└── routes/                   Páginas y endpoints
```

### `src/lib/`

```
lib/
├── index.ts
├── actions/                  Acciones de Svelte
│   ├── clickOutside.ts       Detecta un clic fuera de un elemento
│   └── reveal.ts             Animación de aparición
├── assets/                   favicon.svg, video.webm, video-phone.webm
├── stores/                   Stores de Svelte (estado compartido)
│   ├── debate.ts
│   ├── navbar.ts
│   ├── simulation.ts
│   └── simulationYear.ts
├── simulation/               Modelo de simulación (lógica, cliente y servidor)
├── server/                   Código que se ejecuta solo en el servidor
└── simulation.zip            Archivo comprimido de la simulación
```

#### `src/lib/simulation/`: el modelo

| Archivo / carpeta | Contenido |
| --- | --- |
| `Action.ts`, `Material_resouce.ts`, `Relation.ts`, `Translation.ts`, `fact.ts` | Objetos básicos de la simulación |
| `Proof.ts`, `ProofResolution.ts` | Sistema de pruebas |
| `Influence.ts` | Influencias y expresión de las pruebas |
| `Existence.ts`, `CountThreshold.ts`, `ProbabilityDistribution.ts` | Existencia, umbrales y probabilidades |
| `RelationApplication.ts`, `RelationInfluence.ts` | Aplicación e influencia de las relaciones |
| `TimeAxis.ts` | Eje del tiempo |
| `renderSvg.ts` | Renderizado SVG |
| `character/` | `Character.ts`, `Interest_group.ts`, `Organization.ts`, `Person.ts` |
| `event/` | `event.ts`, `Evolution.ts`, `EvolutionFunction.ts`, `EvolutionType.ts`, `Ranking.ts` |

#### `src/lib/server/`: lado del servidor

```
server/
├── utils/
│   └── database.ts           Acceso a la base de datos
└── simulation_object/        Objetos de simulación del lado del servidor
    ├── Action.ts, BaseSimulationObject.ts, Genie.ts, GeniePrompt.ts
    ├── Influence.ts, JsonSchema.ts, Material_resouce.ts, PgConversion.ts
    ├── Proof.ts, Relation.ts, Translation.ts, Value.ts, fact.ts
    ├── character/            Character.ts, Interest_group.ts, Organization.ts, Person.ts
    └── event/                event.ts, Evolution.ts, Ranking.ts
```

`PgConversion.ts` sugiere una conversión a PostgreSQL; `Genie.ts` y `GeniePrompt.ts` tienen que ver con la generación mediante IA.

### `src/routes/`

```
routes/
├── +layout.svelte            Diseño común
├── +page.svelte              Página de inicio
├── Crystal-ball.svelte       Componente bola de cristal
├── Footer.svelte             Pie de página
├── navbar.svelte             Barra de navegación
└── simulation/               Página /simulation
    ├── +page.svelte, +page.server.ts
    ├── DatedValue.svelte, EvolutionChart.svelte, Main-background.svelte
    ├── InfluenceSection.svelte, ProofList.svelte, ScoreFunction.svelte, TimeMachine.svelte
    ├── ValueParameters.svelte
    └── backfill-proofs/
        └── +server.ts        Endpoint del servidor (recálculo de las pruebas)
```

## `static/`

```
static/
├── crystal-ball.svg
├── robots.txt
├── favicon/                  Iconos del sitio y site.webmanifest
└── icon/                     burger-menu, dark-mode, light-mode
    └── flag/                 Banderas: ar, de, en, es, fr, ru, zh
```

## Carpetas generadas (no versionadas)

- `node_modules/`: dependencias de npm
- `.svelte-kit/`: archivos generados por SvelteKit

---

← [Anterior: Programación](./programacion.md)

| 📖 **Índice** |
| :--- |
| [Presentación](./presentacion.md) |
| [Funcionamiento](./funcionamiento.md) |
| [Sistema de pruebas](./operacion.md) |
| [Programación](./programacion.md) |
| ▶ **Estructura** |
