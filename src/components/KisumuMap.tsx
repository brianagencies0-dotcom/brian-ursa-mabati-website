import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { SITE } from '../data/site';
import type { Theme } from '../hooks/useTheme';

interface KisumuMapProps {
  theme: Theme;
}

const OSM_TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

export function KisumuMap({ theme }: KisumuMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: [SITE.mapCoords.lat, SITE.mapCoords.lng],
      zoom: 12,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.tileLayer(OSM_TILES, {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
      className: 'kisumu-map-tiles',
    }).addTo(map);

    const markerIcon = L.divIcon({
      className: 'brian-agencies-marker',
      html: `<span style="display:block;width:18px;height:18px;border-radius:9999px;background:#264234;border:3px solid #ffffff;box-shadow:0 4px 12px rgba(0,0,0,0.3);"></span>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9],
    });

    L.marker([SITE.mapCoords.lat, SITE.mapCoords.lng], { icon: markerIcon })
      .addTo(map)
      .bindPopup(
        `<strong>${SITE.name}</strong><br/>Kisumu, Kenya<br/><span style="opacity:0.75">Free delivery in Kisumu &amp; surrounding areas</span>`
      );

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div
      data-map-theme={theme}
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] overflow-hidden bg-[var(--color-surface-2)]"
    >
      <div
        ref={containerRef}
        aria-label="Interactive map showing Kisumu, Kenya service base"
        className="w-full h-[290px] sm:h-[340px]"
      />
      <div className="px-5 py-3.5 border-t border-[var(--color-border)] bg-[var(--color-surface)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-text-muted)]">
        <span className="type-mono">Kisumu, Kisumu County · Kenya</span>
        <span>General town pin until exact yard address is confirmed</span>
      </div>
    </div>
  );
}
