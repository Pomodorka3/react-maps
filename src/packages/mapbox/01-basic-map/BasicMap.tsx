import { DemoPage } from '../../../components/ui/DemoPage';
import { NotInstalled } from '../../../components/ui/NotInstalled';
import { MapCanvas } from '../../../components/ui/MapCanvas';
import { MOCK_CENTER_BERLIN } from '../../../mocks';
import { findPackage } from '../../../registry';

const pkg = findPackage('mapbox')!;

/**
 * Mapbox GL JS — Basic Map
 *
 * WebGL vector map with the default Mapbox Streets style.
 * Requires a MAPBOX_ACCESS_TOKEN env var:
 *   VITE_MAPBOX_TOKEN=pk.ey... in .env.local
 *
 * Exportable: copy this file; update the token env var in your project.
 */
export function BasicMap() {
  if (!pkg.installed) {
    return <NotInstalled packageName={pkg.name} npm={pkg.npm} accentColor={pkg.accentColor} />;
  }

  // ─── Replace below ────────────────────────────────────────────────────────
  // import mapboxgl from 'mapbox-gl';
  // import 'mapbox-gl/dist/mapbox-gl.css';
  // import { useEffect, useRef } from 'react';
  //
  // mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;
  //
  // const mapRef = useRef<HTMLDivElement>(null);
  // useEffect(() => {
  //   const map = new mapboxgl.Map({
  //     container: mapRef.current!,
  //     style: 'mapbox://styles/mapbox/streets-v12',
  //     center: [MOCK_CENTER_BERLIN.lng, MOCK_CENTER_BERLIN.lat],
  //     zoom: 12,
  //   });
  //   map.addControl(new mapboxgl.NavigationControl());
  //   return () => map.remove();
  // }, []);
  //
  // return <div ref={mapRef} style={{ height: '100%', width: '100%' }} />;

  return null;
}

export default function BasicMapPage() {
  return (
    <DemoPage
      title="Basic Map"
      description="WebGL vector map with Mapbox Streets style and navigation controls. Requires VITE_MAPBOX_TOKEN."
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
