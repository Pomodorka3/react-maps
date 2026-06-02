import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import { DemoPage } from '../../../components/ui/DemoPage';
import { MapCanvas } from '../../../components/ui/MapCanvas';
import { Card, CardContent } from '@/components/ui/card';
import { MOCK_MARKERS, MOCK_CENTER_BERLIN } from '../../../mocks';
import type { MockMarker } from '../../../mocks';
import { findPackage } from '../../../registry';

import 'leaflet/dist/leaflet.css';

const pkg = findPackage('leaflet')!;

const CATEGORY_COLORS: Record<MockMarker['category'], string> = {
  attraction: '#4264FB',
  hotel:      '#E55E29',
  restaurant: '#1FB462',
  transport:  '#9B59B6',
};

function categoryIcon(category: MockMarker['category']) {
  const color = CATEGORY_COLORS[category];
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="38" viewBox="0 0 28 38">
      <path d="M14 0C6.27 0 0 6.27 0 14c0 9.63 14 24 14 24S28 23.63 28 14C28 6.27 21.73 0 14 0z"
            fill="${color}" stroke="white" stroke-width="1.5"/>
      <circle cx="14" cy="14" r="5" fill="white" opacity="0.9"/>
    </svg>`;
  return L.divIcon({
    html: svg,
    className: '',
    iconSize: [28, 38],
    iconAnchor: [14, 38],
    popupAnchor: [0, -38],
  });
}

/**
 * Leaflet — Markers & Popups
 *
 * Category-coloured custom SVG markers with rich popups.
 * Exportable: replace MOCK_MARKERS with your API data.
 */
export function Markers() {
  return (
    <MapContainer
      center={[MOCK_CENTER_BERLIN.lat, MOCK_CENTER_BERLIN.lng]}
      zoom={13}
      zoomControl={false}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      <ZoomControl position="bottomright" />
      {MOCK_MARKERS.map((m) => (
        <Marker
          key={m.id}
          position={[m.position.lat, m.position.lng]}
          icon={categoryIcon(m.category)}
        >
          <Popup>
            <strong>{m.label}</strong>
            <br />
            <span style={{ fontSize: 11, color: '#888' }}>{m.category}</span>
            <p style={{ margin: '6px 0 4px', fontSize: 12 }}>{m.description}</p>
            <span style={{ fontSize: 12 }}>⭐ {m.rating}</span>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default function MarkersPage() {
  return (
    <DemoPage
      title="Markers & Popups"
      description={`${MOCK_MARKERS.length} POIs across Berlin — category-coloured SVG markers with rich popups.`}
      packageName={pkg.name}
      packageColor={pkg.accentColor}
      npm={pkg.npm}
      docsUrl={pkg.docsUrl}
    >
      <MapCanvas height={520} label={`${MOCK_MARKERS.length} markers · Berlin`}>
        <Markers />
      </MapCanvas>

      {/* Legend */}
      <section>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Legend
        </h3>
        <div className="flex flex-wrap gap-4">
          {(Object.entries(CATEGORY_COLORS) as [MockMarker['category'], string][]).map(
            ([cat, color]) => (
              <div key={cat} className="flex items-center gap-2 text-xs text-muted-foreground capitalize">
                <span
                  className="size-2.5 rounded-full flex-shrink-0"
                  style={{ background: color }}
                />
                {cat}
              </div>
            ),
          )}
        </div>
      </section>

      {/* Marker table */}
      <section>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Mock markers ({MOCK_MARKERS.length})
        </h3>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-2.5">
          {MOCK_MARKERS.map((m) => (
            <Card key={m.id} className="gap-1.5 py-0">
              <CardContent className="px-4 py-3 flex flex-col gap-1">
                <span
                  className="text-[10px] uppercase tracking-wider font-semibold"
                  style={{ color: CATEGORY_COLORS[m.category] }}
                >
                  {m.category}
                </span>
                <strong className="text-sm font-medium text-foreground">{m.label}</strong>
                <span className="text-xs text-muted-foreground">⭐ {m.rating}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </DemoPage>
  );
}
