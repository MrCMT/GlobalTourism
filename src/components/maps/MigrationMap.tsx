import { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import type { Map as MapLibreMap, StyleSpecification, MapLayerMouseEvent } from 'maplibre-gl';
import { Layers, Info } from 'lucide-react';
import { PROTECTED_AREAS, PHASE_ZONES, RIVERS } from '../../data/ecosystem';

const LAYER_IDS = ['protected-areas', 'rivers', 'phase-zones'] as const;
type LayerId = (typeof LAYER_IDS)[number];

const LAYER_META: Record<LayerId, { label: string; description: string }> = {
  'protected-areas': {
    label: 'Protected areas',
    description: 'Approximate boundaries of the major reserves, for orientation only.',
  },
  rivers: {
    label: 'Rivers',
    description: 'Simplified courses of the Mara and Grumeti rivers.',
  },
  'phase-zones': {
    label: 'Indicative migration phases',
    description: 'Broad seasonal zones drawn from historical science. The real movement is dynamic and never follows a guaranteed timetable.',
  },
};

const PHASE_COLORS: Record<string, string> = {
  calving: '#e0c25f',
  westward: '#c69f76',
  grumeti: '#a67c62',
  'mara-crossings': '#5c824c',
  'return-south': '#785242',
};

const hostedMapStyle = import.meta.env.VITE_MAP_STYLE_URL as string | undefined;\n\nconst STYLE: StyleSpecification = {
  version: 8,
  sources: {
    'openstreetmap-raster': {
      type: 'raster',
      tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      attribution: '© OpenStreetMap contributors',
    },
  },
  layers: [
    {
      id: 'openstreetmap-basemap',
      type: 'raster',
      source: 'openstreetmap-raster',
      minzoom: 0,
      maxzoom: 19,
    },
  ],
};

export function MigrationMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const [visible, setVisible] = useState<Record<LayerId, boolean>>({
    'protected-areas': true,
    rivers: true,
    'phase-zones': true,
  });
  const [activePhase, setActivePhase] = useState<string | null>(null);
  const [showLegend, setShowLegend] = useState(false);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: hostedMapStyle || STYLE,
      center: [34.8, -2.2],
      zoom: 7.2,
      minZoom: 4,
      maxZoom: 14,
      attributionControl: false,
    });

    mapRef.current = map;
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');

    map.on('load', () => {
      map.addSource('protected-areas', { type: 'geojson', data: PROTECTED_AREAS });
      map.addSource('rivers', { type: 'geojson', data: RIVERS });
      map.addSource('phase-zones', { type: 'geojson', data: PHASE_ZONES });

      map.addLayer({
        id: 'phase-zones-fill',
        type: 'fill',
        source: 'phase-zones',
        paint: {
          'fill-color': ['get', ['get', 'id'], ['literal', PHASE_COLORS]],
          'fill-opacity': 0.28,
        },
      });
      map.addLayer({
        id: 'phase-zones-outline',
        type: 'line',
        source: 'phase-zones',
        paint: {
          'line-color': ['get', ['get', 'id'], ['literal', PHASE_COLORS]],
          'line-width': 2,
          'line-dasharray': [2, 2],
        },
      });
      map.addLayer({
        id: 'protected-areas-fill',
        type: 'fill',
        source: 'protected-areas',
        paint: { 'fill-color': '#5c824c', 'fill-opacity': 0.22 },
      });
      map.addLayer({
        id: 'protected-areas-outline',
        type: 'line',
        source: 'protected-areas',
        paint: { 'line-color': '#3a5430', 'line-width': 2 },
      });
      map.addLayer({
        id: 'rivers-line',
        type: 'line',
        source: 'rivers',
        paint: { 'line-color': '#28677f', 'line-width': 2.8 },
      });

      const showPopup = (event: MapLayerMouseEvent) => {
        const properties = event.features?.[0]?.properties;
        if (!properties) return;
        const content = document.createElement('div');
        const heading = document.createElement('strong');
        heading.textContent = String(properties.name ?? 'Migration geography');
        content.appendChild(heading);
        if (properties.months || properties.note) {
          const detail = document.createElement('p');
          detail.className = 'mt-1 text-xs';
          detail.textContent = String(properties.months ?? properties.note);
          content.appendChild(detail);
        }
        new maplibregl.Popup({ closeButton: true, maxWidth: '260px' })
          .setLngLat(event.lngLat)
          .setDOMContent(content)
          .addTo(map);
      };

      map.on('click', 'phase-zones-fill', showPopup);
      map.on('click', 'protected-areas-fill', showPopup);
      map.on('click', 'rivers-line', showPopup);
      map.on('mouseenter', ['phase-zones-fill', 'protected-areas-fill', 'rivers-line'], () => {
        map.getCanvas().style.cursor = 'pointer';
      });
      map.on('mouseleave', ['phase-zones-fill', 'protected-areas-fill', 'rivers-line'], () => {
        map.getCanvas().style.cursor = '';
      });
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    LAYER_IDS.forEach((id) => {
      const fill = map.getLayer(`${id}-fill`);
      const line = map.getLayer(`${id}-line`) ?? map.getLayer(`${id}-outline`);
      const outline = map.getLayer(`${id}-outline`);
      if (fill) map.setLayoutProperty(fill.id, 'visibility', visible[id] ? 'visible' : 'none');
      if (line) map.setLayoutProperty(line.id, 'visibility', visible[id] ? 'visible' : 'none');
      if (outline) map.setLayoutProperty(outline.id, 'visibility', visible[id] ? 'visible' : 'none');
    });
  }, [visible]);

  const togglePhase = (id: string) => {
    const next = activePhase === id ? null : id;
    setActivePhase(next);
    const map = mapRef.current;
    if (!map) return;
    if (map.getLayer('phase-zones-fill')) {
      map.setFilter('phase-zones-fill', next ? ['==', ['get', 'id'], next] : null);
      map.setFilter('phase-zones-outline', next ? ['==', ['get', 'id'], next] : null);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-savannah-200 shadow-lg">
      <div ref={containerRef} className="h-[480px] w-full sm:h-[560px]" role="application" aria-label="Interactive map of the Serengeti–Mara ecosystem" />

      <div className="absolute left-3 top-3 z-10 flex max-w-[240px] flex-col gap-2">
        <div className="rounded-lg bg-white/95 p-3 shadow-md backdrop-blur">
          <div className="mb-2 flex items-center gap-2">
            <Layers className="h-4 w-4 text-savannah-700" />
            <span className="text-xs font-semibold uppercase tracking-wide text-savannah-900">Map layers</span>
          </div>
          <div className="space-y-1.5">
            {LAYER_IDS.map((id) => (
              <label key={id} className="flex cursor-pointer items-center gap-2 text-xs text-charcoal-700">
                <input type="checkbox" checked={visible[id]} onChange={(event) => setVisible((current) => ({ ...current, [id]: event.target.checked }))} className="accent-savannah-700" />
                {LAYER_META[id].label}
              </label>
            ))}
          </div>
          <button onClick={() => setShowLegend((current) => !current)} className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-savannah-700 hover:text-gold-700">
            <Info className="h-3.5 w-3.5" />{showLegend ? 'Hide legend' : 'What am I seeing?'}
          </button>
        </div>
        {showLegend && (
          <div className="space-y-1.5 rounded-lg bg-white/95 p-3 shadow-md backdrop-blur">
            {LAYER_IDS.map((id) => <p key={id} className="text-[11px] leading-snug text-charcoal-600"><strong className="text-savannah-900">{LAYER_META[id].label}:</strong> {LAYER_META[id].description}</p>)}
          </div>
        )}
      </div>

      <div className="absolute bottom-3 left-3 right-3 z-10 rounded-lg bg-white/95 p-3 shadow-md backdrop-blur sm:right-auto">
        <p className="mb-1.5 text-[10px] uppercase tracking-wider text-earth-600">Indicative migration phases</p>
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(PHASE_COLORS).map(([id, color]) => (
            <button key={id} onClick={() => togglePhase(id)} aria-pressed={activePhase === id} className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${activePhase === id ? 'border-savannah-700 bg-savannah-800 text-sand-50' : 'border-savannah-200 bg-white text-charcoal-700 hover:border-savannah-400'}`}>
              <span className="mr-1.5 inline-block h-2 w-2 rounded-full" style={{ backgroundColor: color }} />{id.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
