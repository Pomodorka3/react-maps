# react-maps playground

Playground for evaluating React map libraries. Each library lives in its own
folder with self-contained, exportable components.

## Getting started

```bash
pnpm install
pnpm dev
```

## Project structure

```
src/
├── registry/
│   └── index.ts          ← Central manifest of all packages & demos
│
├── mocks/
│   └── index.ts          ← Shared mock data (markers, polygons, routes, clusters)
│
├── packages/
│   ├── leaflet/
│   │   ├── 01-basic-map/
│   │   ├── 02-markers/
│   │   ├── 03-clustering/
│   │   └── 04-polygons/
│   ├── mapbox/
│   │   ├── 01-basic-map/
│   │   └── 02-custom-markers/
│   ├── react-map-gl/
│   │   └── 01-basic-map/
│   └── google-maps/
│       └── 01-basic-map/
│
└── components/
    ├── layout/            ← AppLayout, Sidebar
    └── ui/                ← DemoPage, MapCanvas, NotInstalled
```

## Adding a new package

1. Create a folder under `src/packages/<package-name>/`
2. Add numbered demo folders: `01-feature/`, `02-feature/`, …
3. Each demo exports a default component (the full page) and a named component (the map only — exportable).
4. Register it in `src/registry/index.ts`.

## Adding a new demo to an existing package

1. Create `src/packages/<package>/NN-name/YourDemo.tsx` and `index.ts`
2. Add the demo entry to the package in `src/registry/index.ts`

## Installing a package

```bash
pnpm add react-leaflet leaflet
```

Then set `installed: true` for that package in `src/registry/index.ts`.
The `<NotInstalled>` placeholder disappears automatically.

## API keys

Copy `.env.local.example` → `.env.local` and fill in your tokens.

## Exporting components

Every component in `src/packages/` is self-contained:
- No global state
- Imports only from `../../../mocks` (swap for your API call) and `../../../components/ui`
- Copy the component file + its CSS module into your target project
