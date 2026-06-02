import { MapContainer, TileLayer, Marker, ZoomControl } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import { DemoPage } from '../../../components/ui/DemoPage';
import { MapCanvas } from '../../../components/ui/MapCanvas';
import { MOCK_CLUSTER_MARKERS } from '../../../mocks';
import { findPackage } from '../../../registry';

import 'leaflet/dist/leaflet.css';

const pkg = findPackage('leaflet')!;

const markerIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

/**
 * Leaflet — Marker Clustering
 *
 * Groups MOCK_CLUSTER_MARKERS into dynamic clusters via react-leaflet-cluster.
 * Exportable: replace MOCK_CLUSTER_MARKERS with your API data.
 */
export function Clustering() {
  return (
    <MapContainer
      center={[52.52, 13.405]}
      zoom={11}
      zoomControl={false}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      <ZoomControl position="bottomright" />
      <MarkerClusterGroup chunkedLoading>
        {MOCK_CLUSTER_MARKERS.map((m) => (
          <Marker
            key={m.id}
            position={[m.position.lat, m.position.lng]}
            icon={markerIcon}
          />
        ))}
      </MarkerClusterGroup>
    </MapContainer>
  );
}

export default function ClusteringPage() {
  return (
    <DemoPage
      title="Marker Clustering"
      description={`${MOCK_CLUSTER_MARKERS.length} randomly distributed points — zoom in to expand clusters.`}
      packageName={pkg.name}
      packageColor={pkg.accentColor}
      npm={pkg.npm}
      docsUrl={pkg.docsUrl}
    >
      <MapCanvas
        height={520}
        label={`${MOCK_CLUSTER_MARKERS.length} points · react-leaflet-cluster`}
      >
        <Clustering />
      </MapCanvas>
    </DemoPage>
  );
}
