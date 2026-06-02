import { DemoPage } from '../../../components/ui/DemoPage';
import { NotInstalled } from '../../../components/ui/NotInstalled';
import { MapCanvas } from '../../../components/ui/MapCanvas';
import { MOCK_CENTER_BERLIN } from '../../../mocks';
import { findPackage } from '../../../registry';

const pkg = findPackage('google-maps')!;

/**
 * Google Maps — Basic Map
 *
 * Uses @vis.gl/react-google-maps (the official Google-maintained React wrapper).
 * Requires a Google Maps API key:
 *   VITE_GOOGLE_MAPS_API_KEY=AIza... in .env.local
 *
 * Exportable: copy this file; update the env var in your project.
 */
export function BasicMap() {
  if (!pkg.installed) {
    return <NotInstalled packageName={pkg.name} npm={pkg.npm} accentColor={pkg.accentColor} />;
  }

  // ─── Replace below ────────────────────────────────────────────────────────
  // import { APIProvider, Map } from '@vis.gl/react-google-maps';
  //
  // return (
  //   <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
  //     <Map
  //       defaultCenter={MOCK_CENTER_BERLIN}
  //       defaultZoom={12}
  //       style={{ height: '100%', width: '100%' }}
  //     />
  //   </APIProvider>
  // );

  return null;
}

export default function BasicMapPage() {
  return (
    <DemoPage
      title="Basic Map"
      description="Google Maps via @vis.gl/react-google-maps. Requires VITE_GOOGLE_MAPS_API_KEY."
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
