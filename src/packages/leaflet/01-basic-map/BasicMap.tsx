import { MapContainer, TileLayer, ZoomControl } from 'react-leaflet';
import { DemoPage } from '../../../components/ui/DemoPage';
import { MapCanvas } from '../../../components/ui/MapCanvas';
import { MOCK_CENTER_BERLIN } from '../../../mocks';
import { findPackage } from '../../../registry';

import 'leaflet/dist/leaflet.css';

const pkg = findPackage('leaflet')!;

/**
 * Leaflet — Basic Map
 *
 * Simple tile layer centered on Berlin using OpenStreetMap tiles.
 * No API key required.
 *
 * Exportable: copy this file, swap MOCK_CENTER_BERLIN for your coordinates.
 */
export function BasicMap() {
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
    </MapContainer>
  );
}

export default function BasicMapPage() {
  return (
    <DemoPage
      title="Basic Map"
      description="Tile layer centered on Berlin with zoom controls. Uses OpenStreetMap tiles — no API key needed."
      packageName={pkg.name}
      packageColor={pkg.accentColor}
      npm={pkg.npm}
      docsUrl={pkg.docsUrl}
    >
      <MapCanvas
        height={520}
        label={`Berlin · ${MOCK_CENTER_BERLIN.lat}, ${MOCK_CENTER_BERLIN.lng}`}
      >
        <BasicMap />
      </MapCanvas>
    </DemoPage>
  );
}
