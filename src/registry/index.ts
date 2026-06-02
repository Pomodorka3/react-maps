import { lazy } from 'react';
import type { ComponentType, LazyExoticComponent } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Demo {
  id: string;
  title: string;
  description: string;
  component: LazyExoticComponent<ComponentType>;
}

export interface Package {
  id: string;
  name: string;
  npm: string;
  description: string;
  docsUrl: string;
  accentColor: string;
  installed: boolean;
  demos: Demo[];
}

// ─── Registry ─────────────────────────────────────────────────────────────────
// Add new packages and demos here. This is intentionally manual — each entry
// maps to a self-contained component folder that can be copied into another
// project as-is.

export const registry: Package[] = [
  {
    id: 'leaflet',
    name: 'React Leaflet',
    npm: 'react-leaflet',
    description: 'Open-source, mobile-friendly interactive maps via Leaflet.',
    docsUrl: 'https://react-leaflet.js.org',
    accentColor: '#1FB462',
    installed: true,
    demos: [
      {
        id: '01-basic-map',
        title: 'Basic Map',
        description: 'Tile layer with zoom controls and center coordinates.',
        component: lazy(() => import('../packages/leaflet/01-basic-map')),
      },
      {
        id: '02-markers',
        title: 'Markers & Popups',
        description: 'Custom markers with popup info cards.',
        component: lazy(() => import('../packages/leaflet/02-markers')),
      },
      {
        id: '03-clustering',
        title: 'Marker Clustering',
        description: 'Cluster 80 points into dynamic groups.',
        component: lazy(() => import('../packages/leaflet/03-clustering')),
      },
      {
        id: '04-polygons',
        title: 'Polygons & Zones',
        description: 'Draw filled polygon zones over the map.',
        component: lazy(() => import('../packages/leaflet/04-polygons')),
      },
    ],
  },
  {
    id: 'mapbox',
    name: 'Mapbox GL JS',
    npm: 'mapbox-gl',
    description: 'WebGL vector maps with custom styles and 3D terrain.',
    docsUrl: 'https://docs.mapbox.com/mapbox-gl-js',
    accentColor: '#4264FB',
    installed: false,
    demos: [
      {
        id: '01-basic-map',
        title: 'Basic Map',
        description: 'Default Mapbox Streets style with navigation controls.',
        component: lazy(() => import('../packages/mapbox/01-basic-map')),
      },
      {
        id: '02-custom-markers',
        title: 'Custom Markers',
        description: 'HTML custom markers rendered via Mapbox.',
        component: lazy(() => import('../packages/mapbox/02-custom-markers')),
      },
    ],
  },
  {
    id: 'react-map-gl',
    name: 'react-map-gl',
    npm: 'react-map-gl',
    description: 'React wrapper for Mapbox GL JS and MapLibre GL.',
    docsUrl: 'https://visgl.github.io/react-map-gl',
    accentColor: '#E55E29',
    installed: false,
    demos: [
      {
        id: '01-basic-map',
        title: 'Basic Map',
        description: 'Controlled viewport with react-map-gl primitives.',
        component: lazy(() => import('../packages/react-map-gl/01-basic-map')),
      },
    ],
  },
  {
    id: 'google-maps',
    name: 'Google Maps',
    npm: '@vis.gl/react-google-maps',
    description: 'Google Maps Platform via @vis.gl/react-google-maps.',
    docsUrl: 'https://visgl.github.io/react-google-maps',
    accentColor: '#EA4335',
    installed: false,
    demos: [
      {
        id: '01-basic-map',
        title: 'Basic Map',
        description: 'Default Google Maps with API key configuration.',
        component: lazy(() => import('../packages/google-maps/01-basic-map')),
      },
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function findPackage(packageId: string): Package | undefined {
  return registry.find((p) => p.id === packageId);
}

export function findDemo(
  packageId: string,
  demoId: string,
): Demo | undefined {
  return findPackage(packageId)?.demos.find((d) => d.id === demoId);
}

export const defaultRoute = `/${registry[0].id}/${registry[0].demos[0].id}`;
