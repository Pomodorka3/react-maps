import { MapContainer, TileLayer, Polygon, Tooltip, ZoomControl } from 'react-leaflet';
import { DemoPage } from '../../../components/ui/DemoPage';
import { MapCanvas } from '../../../components/ui/MapCanvas';
import { MOCK_POLYGONS } from '../../../mocks';
import { findPackage } from '../../../registry';

import 'leaflet/dist/leaflet.css';

const pkg = findPackage('leaflet')!;

/**
 * Leaflet — Polygons & Zones
 *
 * Draws MOCK_POLYGONS as filled vector layers with colour and opacity.
 * Exportable: replace MOCK_POLYGONS with zone data from your API.
 */
export function Polygons() {
  return (
    <MapContainer
      center={[52.52, 13.405]}
      zoom={13}
      zoomControl={false}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      <ZoomControl position="bottomright" />
      {MOCK_POLYGONS.map((poly) => (
        <Polygon
          key={poly.id}
          positions={poly.positions.map((p) => [p.lat, p.lng] as [number, number])}
          pathOptions={{
            color: poly.color,
            fillColor: poly.color,
            fillOpacity: poly.fillOpacity,
            weight: 2,
          }}
        >
          <Tooltip sticky>{poly.label}</Tooltip>
        </Polygon>
      ))}
    </MapContainer>
  );
}

export default function PolygonsPage() {
  return (
    <DemoPage
      title="Polygons & Zones"
      description={`${MOCK_POLYGONS.length} polygon zones with custom fill colours and a sticky tooltip.`}
      packageName={pkg.name}
      packageColor={pkg.accentColor}
      npm={pkg.npm}
      docsUrl={pkg.docsUrl}
    >
      <MapCanvas height={520} label={`${MOCK_POLYGONS.length} zones · Berlin`}>
        <Polygons />
      </MapCanvas>
    </DemoPage>
  );
}
