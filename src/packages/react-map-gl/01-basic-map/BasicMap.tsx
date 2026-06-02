import { DemoPage } from '../../../components/ui/DemoPage';
import { NotInstalled } from '../../../components/ui/NotInstalled';
import { MapCanvas } from '../../../components/ui/MapCanvas';
import { MOCK_CENTER_BERLIN } from '../../../mocks';
import { findPackage } from '../../../registry';

const pkg = findPackage('react-map-gl')!;

/**
 * react-map-gl — Basic Map
 *
 * Controlled viewport with declarative React primitives.
 * Works with both Mapbox GL JS and MapLibre GL as the underlying renderer.
 *
 * Exportable: copy this file; provide mapStyle and access token.
 */
export function BasicMap() {
  if (!pkg.installed) {
    return <NotInstalled packageName={pkg.name} npm={pkg.npm} accentColor={pkg.accentColor} />;
  }

  // ─── Replace below ────────────────────────────────────────────────────────
  // import Map, { NavigationControl } from 'react-map-gl';
  // import 'mapbox-gl/dist/mapbox-gl.css';
  //
  // return (
  //   <Map
  //     mapboxAccessToken={import.meta.env.VITE_MAPBOX_TOKEN}
  //     initialViewState={{
  //       longitude: MOCK_CENTER_BERLIN.lng,
  //       latitude: MOCK_CENTER_BERLIN.lat,
  //       zoom: 12,
  //     }}
  //     mapStyle="mapbox://styles/mapbox/streets-v12"
  //     style={{ height: '100%', width: '100%' }}
  //   >
  //     <NavigationControl />
  //   </Map>
  // );

  return null;
}

export default function BasicMapPage() {
  return (
    <DemoPage
      title="Basic Map"
      description="Controlled viewport using react-map-gl's declarative API over Mapbox or MapLibre GL."
      packageName={pkg.name}
      packageColor={pkg.accentColor}
      npm={pkg.npm}
      docsUrl={pkg.docsUrl}
    >
      <MapCanvas label={`Berlin · ${MOCK_CENTER_BERLIN.lat}, ${MOCK_CENTER_BERLIN.lng}`}>
        <BasicMap />
      </MapCanvas>
    </DemoPage>
  );
}
