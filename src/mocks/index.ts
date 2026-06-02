// ─── Shared mock data ────────────────────────────────────────────────────────
// All components import from here. When connecting to a real API in another
// project, replace these with actual fetch calls or React Query hooks.

export interface LatLng {
  lat: number;
  lng: number;
}

export interface MockMarker {
  id: string;
  position: LatLng;
  label: string;
  category: 'restaurant' | 'hotel' | 'attraction' | 'transport';
  description: string;
  rating: number;
}

export interface MockPolygon {
  id: string;
  positions: LatLng[];
  label: string;
  color: string;
  fillOpacity: number;
}

export interface MockRoute {
  id: string;
  positions: LatLng[];
  label: string;
  color: string;
  distance: string;
}

// ─── Center points ────────────────────────────────────────────────────────────

export const MOCK_CENTER_BERLIN: LatLng = { lat: 52.52, lng: 13.405 };
export const MOCK_CENTER_NYC: LatLng = { lat: 40.7128, lng: -74.006 };
export const MOCK_CENTER_LONDON: LatLng = { lat: 51.5074, lng: -0.1278 };

// ─── Markers ─────────────────────────────────────────────────────────────────

export const MOCK_MARKERS: MockMarker[] = [
  {
    id: 'm1',
    position: { lat: 52.5163, lng: 13.3777 },
    label: 'Brandenburg Gate',
    category: 'attraction',
    description: 'Iconic neoclassical monument and symbol of Berlin.',
    rating: 4.8,
  },
  {
    id: 'm2',
    position: { lat: 52.5186, lng: 13.3762 },
    label: 'Hotel Adlon',
    category: 'hotel',
    description: 'Luxury hotel near the Brandenburg Gate.',
    rating: 4.6,
  },
  {
    id: 'm3',
    position: { lat: 52.5207, lng: 13.4094 },
    label: 'Berliner Dom',
    category: 'attraction',
    description: 'Cathedral church on Museum Island.',
    rating: 4.7,
  },
  {
    id: 'm4',
    position: { lat: 52.5074, lng: 13.3323 },
    label: 'Potsdamer Platz S-Bahn',
    category: 'transport',
    description: 'Major transit hub in central Berlin.',
    rating: 3.9,
  },
  {
    id: 'm5',
    position: { lat: 52.5291, lng: 13.3976 },
    label: 'Rosenthaler Platz',
    category: 'restaurant',
    description: 'Vibrant square full of cafes and restaurants.',
    rating: 4.3,
  },
  {
    id: 'm6',
    position: { lat: 52.5009, lng: 13.4028 },
    label: 'Checkpoint Charlie',
    category: 'attraction',
    description: 'Famous Cold War crossing point.',
    rating: 4.2,
  },
  {
    id: 'm7',
    position: { lat: 52.5065, lng: 13.3317 },
    label: 'Sony Center',
    category: 'attraction',
    description: 'Modern glass and steel landmark at Potsdamer Platz.',
    rating: 4.1,
  },
  {
    id: 'm8',
    position: { lat: 52.5345, lng: 13.4204 },
    label: 'Prenzlauer Berg Bistro',
    category: 'restaurant',
    description: 'Cozy neighbourhood bistro in trendy Prenzlauer Berg.',
    rating: 4.5,
  },
];

// ─── Polygon zones ────────────────────────────────────────────────────────────

export const MOCK_POLYGONS: MockPolygon[] = [
  {
    id: 'p1',
    label: 'Museum Island',
    color: '#4264FB',
    fillOpacity: 0.2,
    positions: [
      { lat: 52.5215, lng: 13.4007 },
      { lat: 52.5226, lng: 13.4017 },
      { lat: 52.5197, lng: 13.4065 },
      { lat: 52.518, lng: 13.4042 },
      { lat: 52.5215, lng: 13.4007 },
    ],
  },
  {
    id: 'p2',
    label: 'Tiergarten',
    color: '#1FB462',
    fillOpacity: 0.2,
    positions: [
      { lat: 52.5138, lng: 13.3434 },
      { lat: 52.5164, lng: 13.3509 },
      { lat: 52.512, lng: 13.3797 },
      { lat: 52.507, lng: 13.366 },
      { lat: 52.5079, lng: 13.3482 },
      { lat: 52.5138, lng: 13.3434 },
    ],
  },
  {
    id: 'p3',
    label: 'Mitte District',
    color: '#E55E29',
    fillOpacity: 0.15,
    positions: [
      { lat: 52.534, lng: 13.38 },
      { lat: 52.534, lng: 13.42 },
      { lat: 52.508, lng: 13.42 },
      { lat: 52.508, lng: 13.38 },
      { lat: 52.534, lng: 13.38 },
    ],
  },
];

// ─── Routes ──────────────────────────────────────────────────────────────────

export const MOCK_ROUTES: MockRoute[] = [
  {
    id: 'r1',
    label: 'City Tour Route',
    color: '#4264FB',
    distance: '12.4 km',
    positions: [
      { lat: 52.5163, lng: 13.3777 },
      { lat: 52.5207, lng: 13.4094 },
      { lat: 52.5009, lng: 13.4028 },
      { lat: 52.5065, lng: 13.3317 },
      { lat: 52.5163, lng: 13.3777 },
    ],
  },
];

// ─── Cluster data (many points) ───────────────────────────────────────────────

function jitter(base: number, spread: number) {
  return base + (Math.random() - 0.5) * spread;
}

export const MOCK_CLUSTER_MARKERS: MockMarker[] = Array.from(
  { length: 80 },
  (_, i) => ({
    id: `c${i}`,
    position: { lat: jitter(52.52, 0.18), lng: jitter(13.405, 0.28) },
    label: `Point ${i + 1}`,
    category: (['restaurant', 'hotel', 'attraction', 'transport'] as const)[
      i % 4
    ],
    description: `Auto-generated mock point #${i + 1}`,
    rating: Math.round((3 + Math.random() * 2) * 10) / 10,
  }),
);
