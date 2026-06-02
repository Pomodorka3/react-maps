import { DemoPage } from '../../../components/ui/DemoPage';
import { NotInstalled } from '../../../components/ui/NotInstalled';
import { MapCanvas } from '../../../components/ui/MapCanvas';
import { MOCK_MARKERS } from '../../../mocks';
import { findPackage } from '../../../registry';

const pkg = findPackage('mapbox')!;

/**
 * Mapbox GL JS — Custom HTML Markers
 *
 * Uses mapboxgl.Marker with a custom HTML element for each point in
 * MOCK_MARKERS. Demonstrates category-based styling.
 *
 * Exportable: replace MOCK_MARKERS with your API data shape.
 */
export function CustomMarkers() {
  if (!pkg.installed) {
    return <NotInstalled packageName={pkg.name} npm={pkg.npm} accentColor={pkg.accentColor} />;
  }

  // ─── Replace below ────────────────────────────────────────────────────────
  // MOCK_MARKERS.forEach((m) => {
  //   const el = document.createElement('div');
  //   el.className = `marker marker--${m.category}`;
  //   new mapboxgl.Marker({ element: el })
  //     .setLngLat([m.position.lng, m.position.lat])
  //     .setPopup(new mapboxgl.Popup().setHTML(`<b>${m.label}</b><p>${m.description}</p>`))
  //     .addTo(map);
  // });

  return null;
}

export default function CustomMarkersPage() {
  return (
    <DemoPage
      title="Custom Markers"
      description="HTML-based custom markers with category icons and Mapbox popups."
      packageName={pkg.name}
      packageColor={pkg.accentColor}
      npm={pkg.npm}
      docsUrl={pkg.docsUrl}
    >
      <MapCanvas label={`${MOCK_MARKERS.length} markers · custom HTML`}>
        <CustomMarkers />
      </MapCanvas>
    </DemoPage>
  );
}
