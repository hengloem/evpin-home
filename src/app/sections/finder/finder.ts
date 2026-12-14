import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import * as L from 'leaflet';
import {
  ChargerType,
  PROVINCE_KHMER,
  Station,
  TYPE_CLASS,
  TYPE_COLOR,
  typeLabel,
} from '../../data/stations';
import { I18nService } from '../../i18n/i18n.service';
import { StationsService } from '../../services/stations.service';
import { ThemeService } from '../../services/theme.service';

// Map kh-map.json feature names to our standardized region names
const GEOJSON_NAME_TO_REGION: Record<string, string> = {
  Siemreap: 'Siem Reap',
  'Preah Sihanouk': 'Sihanoukville',
  'Mondul Kiri': 'Mondulkiri',
  'Ratanak Kiri': 'Ratanakiri',
};

function normalizeGeoProvince(raw: string): string {
  return GEOJSON_NAME_TO_REGION[raw] ?? raw;
}

@Component({
  selector: 'app-finder',
  templateUrl: './finder.html',
  styleUrl: './finder.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Finder implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('leafletMap') private mapContainerRef?: ElementRef<HTMLDivElement>;

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly stationsService = inject(StationsService);
  protected readonly i18n = inject(I18nService);
  protected readonly theme = inject(ThemeService);

  protected readonly typeColor = TYPE_COLOR;
  protected readonly typeClass = TYPE_CLASS;
  protected readonly typeLabel = typeLabel;

  protected readonly radiusMin = 10;
  protected readonly radiusMax = 400;

  protected readonly activeType = signal<ChargerType | 'all'>('all');
  protected readonly activeRegion = this.stationsService.selectedRegionFilter;
  protected readonly query = this.stationsService.searchQueryFilter;
  protected readonly radius = signal(400);
  protected readonly selectedId = signal<string | null>(null);
  protected readonly isSatellite = signal(false);

  // Leaflet state (free OpenStreetMap + Satellite tiles, zero API key required)
  private map: L.Map | null = null;
  private borderLayer: L.GeoJSON | null = null;
  private markersLayer: L.LayerGroup | null = null;
  private markerById = new Map<string, L.CircleMarker>();
  private resizeObserver?: ResizeObserver;
  private intersectionObserver?: IntersectionObserver;
  private lastFittedRegion = 'all';

  protected readonly radiusPct = computed(
    () => ((this.radius() - this.radiusMin) / (this.radiusMax - this.radiusMin)) * 100 + '%',
  );

  protected readonly hasActiveFilters = computed(
    () =>
      this.activeType() !== 'all' ||
      this.activeRegion() !== 'all' ||
      this.query().trim().length > 0 ||
      this.radius() < this.radiusMax,
  );

  protected readonly regionOptions = computed(() => this.stationsService.regions());
  protected readonly quickRegions = computed(() => this.regionOptions().slice(0, 6));

  protected readonly filteredStations = computed(() => {
    const type = this.activeType();
    const region = this.activeRegion();
    const q = this.query().toLowerCase().trim();
    const maxKm = this.radius();
    const limitByRadius = maxKm < this.radiusMax;

    return this.stationsService.stations().filter((s) => {
      const matchType = type === 'all' || s.type === type;
      const matchRegion = region === 'all' || s.region === region;
      const matchSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.region.toLowerCase().includes(q) ||
        s.operator.toLowerCase().includes(q);
      const matchRadius = !limitByRadius || s.distKm <= maxKm;
      return matchType && matchRegion && matchSearch && matchRadius;
    });
  });

  constructor() {
    effect(() => {
      const stations = this.filteredStations();
      const region = this.activeRegion();
      this.i18n.lang();
      this.renderLeafletMarkers(stations, region);
      this.refreshBorderStyles();
    });

    effect(() => {
      this.theme.theme();
      this.refreshBorderStyles();
    });
  }

  ngOnInit(): void {
    void this.stationsService.load();
  }

  ngAfterViewInit(): void {
    this.initLeafletMap();
    this.renderLeafletMarkers(this.filteredStations(), this.activeRegion());
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();
    if (this.map) {
      this.map.remove();
      this.map = null;
    }
  }

  private initLeafletMap(): void {
    if (!this.mapContainerRef || this.map) return;

    const container = this.mapContainerRef.nativeElement;

    this.map = L.map(container, {
      center: [12.5657, 104.991],
      zoom: 7,
      zoomControl: true,
      scrollWheelZoom: false,
      preferCanvas: true,
    });

    const osmLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
      maxZoom: 19,
    });

    const satelliteLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 19,
      },
    );

    osmLayer.addTo(this.map);

    L.control
      .layers(
        {
          OpenStreetMap: osmLayer,
          Satellite: satelliteLayer,
        },
        undefined,
        { position: 'topright' },
      )
      .addTo(this.map);

    this.map.on('baselayerchange', (ev: L.LayersControlEvent) => {
      this.isSatellite.set(ev.name === 'Satellite');
    });

    this.markersLayer = L.layerGroup().addTo(this.map);
    void this.loadCambodiaBorders();

    // Ensure full tile coverage after layout shifts, resizes, or scrolling into view
    setTimeout(() => this.map?.invalidateSize(), 150);

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => {
        this.map?.invalidateSize();
      });
      this.resizeObserver.observe(container);
    }

    if (typeof IntersectionObserver !== 'undefined') {
      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            this.map?.invalidateSize();
          }
        },
        { threshold: 0.05 },
      );
      this.intersectionObserver.observe(container);
    }
  }

  private async loadCambodiaBorders(): Promise<void> {
    if (!this.map) return;
    try {
      const res = await fetch('kh-map.json');
      if (!res.ok) return;
      const geojson = (await res.json()) as GeoJSON.FeatureCollection;
      if (!this.map) return;

      this.borderLayer = L.geoJSON(geojson, {
        style: (feature) => this.getProvinceStyle(feature),
        onEachFeature: (feature, layer) => {
          const rawName = String(feature?.properties?.['name'] ?? '');
          const regionName = normalizeGeoProvince(rawName);
          const khName = PROVINCE_KHMER[regionName];

          layer.on('mouseover', () => {
            const label =
              this.i18n.lang() === 'km' && khName ? `${khName} (${regionName})` : regionName;
            layer.bindTooltip(label, { sticky: true, direction: 'top' }).openTooltip();
            if ('setStyle' in layer && typeof layer.setStyle === 'function') {
              const isDark = this.theme.theme() === 'dark';
              (layer as L.Path).setStyle({
                weight: 2.2,
                fillOpacity: isDark ? 0.16 : 0.2,
              });
            }
          });

          layer.on('mouseout', () => {
            layer.closeTooltip();
            this.borderLayer?.resetStyle(layer as L.Path);
          });

          layer.on('click', () => {
            const current = this.activeRegion();
            this.activeRegion.set(current === regionName ? 'all' : regionName);
          });
        },
      }).addTo(this.map);

      this.borderLayer.bringToBack();
    } catch (err) {
      console.warn('[EVPin] Could not load kh-map.json borders:', err);
    }
  }

  private getProvinceStyle(feature?: GeoJSON.Feature): L.PathOptions {
    const rawName = String(feature?.properties?.['name'] ?? '');
    const regionName = normalizeGeoProvince(rawName);
    const active = this.activeRegion();
    const isSelected = active !== 'all' && active === regionName;
    const isDark = this.theme.theme() === 'dark';
    const accent = isDark ? '#1aff8c' : '#009e52';

    return {
      color: accent,
      weight: isSelected ? 2.5 : 1.1,
      opacity: isSelected ? 0.95 : isDark ? 0.45 : 0.55,
      fillColor: accent,
      fillOpacity: isSelected ? (isDark ? 0.18 : 0.22) : isDark ? 0.04 : 0.06,
    };
  }

  private refreshBorderStyles(): void {
    if (!this.borderLayer) return;
    this.borderLayer.setStyle((feature) => this.getProvinceStyle(feature));
  }

  private renderLeafletMarkers(stations: Station[], region: string): void {
    if (!this.map || !this.markersLayer) return;

    this.markersLayer.clearLayers();
    this.markerById.clear();

    const t = this.i18n.t().finder;
    const bounds: L.LatLngExpression[] = [];

    for (const s of stations) {
      if (!Number.isFinite(s.latitude) || !Number.isFinite(s.longitude)) continue;

      const color = TYPE_COLOR[s.type];
      const radius = s.type === 'ultra' ? 8 : s.type === 'fast' ? 7 : s.type === 'standard' ? 6 : 5.5;

      const marker = L.circleMarker([s.latitude, s.longitude], {
        radius,
        fillColor: color,
        color: s.verified ? '#ffffff' : '#f59e0b',
        weight: s.verified ? 2 : 2.2,
        opacity: 0.95,
        fillOpacity: s.verified ? 0.92 : 0.8,
      });

      const verifiedBadge = s.verified
        ? `<span style="font-size:10px;font-weight:700;color:#1aff8c;background:rgba(26,255,140,0.12);border:1px solid rgba(26,255,140,0.3);padding:1px 6px;border-radius:4px;white-space:nowrap;">${this.escapeHtml(t.verified)}</span>`
        : '';

      const connectors = s.connectors.length ? s.connectors.join(', ') : '—';
      const navUrl = this.googleMapsUrl(s);

      const popupHtml = `
        <div style="min-width:225px;line-height:1.45;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:4px;">
            <strong style="font-size:13.5px;">${this.escapeHtml(s.name)}</strong>
            ${verifiedBadge}
          </div>
          <div style="font-size:11px;opacity:0.75;margin-bottom:6px;">
            ${this.escapeHtml(s.region)} &bull; <strong>${this.escapeHtml(s.operator)}</strong>
          </div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:8px;">
            <span style="font-size:11px;font-weight:700;color:#ffffff;background:${color};padding:2px 7px;border-radius:4px;">
              ${s.kw > 0 ? s.kw + ' kW' : 'EV'}
            </span>
            <span style="font-size:11.5px;color:var(--green);font-weight:700;">
              ${this.escapeHtml(s.price)}
            </span>
          </div>
          <div style="font-size:11px;opacity:0.8;margin-bottom:2px;">
            ${this.escapeHtml(t.popupHours)}: <strong>${this.escapeHtml(s.hours)}</strong> &bull; ${this.escapeHtml(s.dist)}
          </div>
          <div style="font-size:11px;opacity:0.8;margin-bottom:10px;">
            Connectors: <strong>${this.escapeHtml(connectors)}</strong>
          </div>
          <a href="${navUrl}" target="_blank" rel="noopener noreferrer"
             style="display:block;text-align:center;width:100%;padding:7px 10px;border-radius:7px;background:var(--green);color:var(--green-on-accent);font-size:12px;font-weight:700;text-decoration:none;">
            ${this.escapeHtml(t.navigate)}
          </a>
        </div>
      `;

      marker.bindPopup(popupHtml);
      marker.on('click', () => {
        this.selectedId.set(s.id);
        this.scrollCardIntoView(s.id);
      });

      this.markersLayer.addLayer(marker);
      this.markerById.set(s.id, marker);
      bounds.push([s.latitude, s.longitude]);
    }

    if (region !== this.lastFittedRegion) {
      this.lastFittedRegion = region;
      if (region === 'all') {
        this.map.setView([12.5657, 104.991], 7, { animate: true });
      } else if (bounds.length === 1) {
        this.map.setView(bounds[0], 13, { animate: true });
      } else if (bounds.length > 1) {
        this.map.fitBounds(L.latLngBounds(bounds), { padding: [36, 36], maxZoom: 13 });
      }
    }
  }

  private escapeHtml(value: unknown): string {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  private scrollCardIntoView(id: string): void {
    setTimeout(() => {
      this.host.nativeElement
        .querySelector(`.station-card[data-id="${CSS.escape(id)}"]`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  protected setType(type: ChargerType | 'all'): void {
    this.activeType.set(type);
  }

  protected setRegion(region: string): void {
    this.activeRegion.set(region);
  }

  protected onRegionSelect(event: Event): void {
    this.activeRegion.set((event.target as HTMLSelectElement).value);
  }

  protected onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected onRadius(event: Event): void {
    this.radius.set(+(event.target as HTMLInputElement).value);
  }

  protected resetFilters(): void {
    this.activeType.set('all');
    this.activeRegion.set('all');
    this.query.set('');
    this.radius.set(this.radiusMax);
    this.selectedId.set(null);
    this.map?.closePopup();
  }

  protected select(id: string): void {
    const next = this.selectedId() === id ? null : id;
    this.selectedId.set(next);

    if (next !== null) {
      this.scrollCardIntoView(next);
      const marker = this.markerById.get(next);
      if (this.map && marker) {
        const latLng = marker.getLatLng();
        this.map.flyTo(latLng, Math.max(this.map.getZoom(), 13), { duration: 0.6 });
        marker.openPopup();
      }
    } else if (this.map) {
      this.map.closePopup();
    }
  }

  protected googleMapsUrl(s: Station): string {
    return `https://www.google.com/maps/dir/?api=1&destination=${s.latitude},${s.longitude}`;
  }
}
