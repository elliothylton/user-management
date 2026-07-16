# User Management — Fluent UI v9 dashboard

A single-page user management dashboard built with React 18 and Microsoft Fluent UI v9.
Renders a filterable, sortable, multi-select table of educator users with bulk actions,
per-user profile editing, and a Survey subpage mapped to each user's Target Tier.

## Stack

- React 18.3 (no JSX — uses [`htm`](https://github.com/developit/htm) tagged-template syntax bound to `React.createElement`)
- @fluentui/react-components 9.54
- Vite 5 for dev server and production build

Because the project uses `htm` instead of JSX, no Babel/SWC JSX transform is needed.
Vite serves the JS as-is and resolves bare module specifiers (`react`, `@fluentui/react-components`, etc.) from `node_modules`.

## Prerequisites

- Node.js 18 or newer (20 LTS recommended — see `.nvmrc`)
- npm 9+ (or pnpm/yarn — adjust commands accordingly)

## Getting started

```bash
npm install
npm run dev
```

Vite will start on http://localhost:5173 and open it in your browser. Hot module reload is enabled — edits to `src/main.js` or `src/styles.css` reload automatically.

## Production build

```bash
npm run build      # outputs to dist/
npm run preview    # serves the built dist/ locally
```

## Project layout

```
user-management/
├─ index.html          # HTML shell — loads /src/main.js
├─ src/
│  ├─ main.js          # All app code: components, data, state
│  └─ styles.css       # All styles
├─ package.json
├─ vite.config.js
├─ jsconfig.json       # path aliases + IntelliSense
├─ .gitignore
└─ .nvmrc
```

## Features

- **Filterable table** — global search box + per-column filter chips (text, boolean, enum)
- **Sortable columns** — click any header to sort (asc → desc → unsorted). Strings, numbers, dates, and booleans each sort by their natural type.
- **Pivot views** — Users / Applications views reorder and toggle visible columns
- **Column drawer** — toggle visibility, drag-and-drop reorder
- **Multi-select with bulk actions** — assign or remove badges, approve / reject surveys, delete users
- **Per-user profile** — editable details, addresses, organization, application data, and a clickable Survey summary card
- **Survey subpage** — full nomination questionnaire mapped to the user's Target Tier, accessible from the profile or directly from the Target Tier pill in the table
- **50 unique Fluent UI Badges** with custom colors and icons

## Working in Cursor

1. Open this folder in Cursor (`File → Open…` and pick `user-management/`).
2. Run `npm install` once in Cursor's integrated terminal.
3. Run `npm run dev` to start the dev server.
4. Cursor's AI features (Cmd-K, chat, autocomplete) will resolve types from `node_modules/@fluentui/react-components` for inline IntelliSense.

## Notes for working with the code

- All app code lives in a single file (`src/main.js`). It's organized in sections separated by `// ---------- Section name ----------` comments. Search for those headers to jump around.
- `htm` template literals look like JSX but use backticks: `` html`<${Button} appearance="primary">Save<//>` ``. The closing `<//>` is htm's way of writing `</Button>`.
- State and data live entirely in memory; reloading the page resets everything to the seeded `generateData(60)` users.
