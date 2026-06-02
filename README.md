# react-maps

A side-by-side playground for evaluating React map libraries. Every demo is a
self-contained component you can copy into your own project.

## Live demos

| Library | Status | Demos |
|---------|--------|-------|
| [Leaflet](https://leafletjs.com) / [react-leaflet](https://react-leaflet.js.org) | ✅ Installed | Basic map, Markers & Popups, Clustering, Polygons |
| [Mapbox GL JS](https://docs.mapbox.com/mapbox-gl-js) | — not installed | Basic map, Custom markers |
| [react-map-gl](https://visgl.github.io/react-map-gl) | — not installed | Basic map |
| [Google Maps JS API](https://developers.google.com/maps/documentation/javascript) | — not installed | Basic map |

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | [React 19](https://react.dev) |
| Build tool | [Vite 8](https://vite.dev) |
| Language | TypeScript 6 (strict) |
| Routing | [wouter](https://github.com/molefrog/wouter) |
| UI components | [shadcn/ui](https://ui.shadcn.com) (new-york style) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) + CSS custom properties |
| Icons | [Lucide React](https://lucide.dev) |
| Package manager | [pnpm](https://pnpm.io) |

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173).

## Project structure

```
src/
├── registry/
│   └── index.ts          ← Central manifest of all packages & demos
│
├── mocks/
│   └── index.ts          ← Shared mock data (markers, polygons, routes, clusters)
│
├── packages/             ← One folder per map library
│   ├── leaflet/
│   │   ├── 01-basic-map/
│   │   ├── 02-markers/
│   │   ├── 03-clustering/
│   │   └── 04-polygons/
│   ├── mapbox/
│   ├── react-map-gl/
│   └── google-maps/
│
├── components/
│   ├── layout/           ← AppLayout, Sidebar (theme toggle included)
│   └── ui/               ← shadcn/ui components + DemoPage, MapCanvas, NotInstalled
│
└── lib/
    └── utils.ts          ← cn() helper (clsx + tailwind-merge)
```

## Adding a new map library

1. Create `src/packages/<library-name>/` and add numbered demo folders.
2. Each demo needs two exports:
   - **Named export** — the map component only (copyable, no chrome).
   - **Default export** — the full page (`<DemoPage>` + `<MapCanvas>` + extras).
3. Register the library in `src/registry/index.ts`.
4. Install the npm package and set `installed: true` in the registry.

## Adding a demo to an existing library

1. Create `src/packages/<library>/NN-name/YourDemo.tsx` + `index.ts`.
2. Add a `demo` entry to the package in `src/registry/index.ts`.

## Installing a placeholder library

```bash
pnpm add react-leaflet leaflet   # example
```

Then flip `installed: true` in `src/registry/index.ts`.  
The `<NotInstalled>` card disappears automatically.

## API keys

Copy `.env.local.example` → `.env.local` and fill in your tokens:

```
VITE_MAPBOX_TOKEN=...
VITE_GOOGLE_MAPS_API_KEY=...
```

## Theming

The app ships with a **light theme by default** and a dark/light toggle in the
sidebar. The preference is persisted to `localStorage`. Both themes are driven
by CSS custom properties; shadcn components follow automatically.

## Using a demo component in your own project

Every component under `src/packages/` is designed to be portable:

- No global state.
- The only internal imports are `../../../mocks` (swap for your own data source)
  and `../../../components/ui` (copy those too, or adapt to your UI library).
- Copy the `.tsx` file and update imports — that's it.
