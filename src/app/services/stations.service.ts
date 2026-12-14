import { Injectable, computed, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import { ChargerType, FALLBACK_STATIONS, PROVINCE_KHMER, Station } from '../data/stations';

interface RawChargingStation {
  id: string;
  name: string;
  description?: string | null;
  latitude: number | null;
  longitude: number | null;
  region: string | null;
  charger_type: 'DC' | 'AC' | null;
  max_power_kw: number | null;
  connector_types: string | null;
  operator: string | null;
  app_required?: string | null;
  has_staff: boolean | null;
  operating_hours: string | null;
  price_per_kwh: string | null;
  is_verified?: boolean | null;
}

export interface RegionSummary {
  name: string;
  khmer: string;
  count: number;
  featured: boolean;
}

export interface OperatorSummary {
  name: string;
  count: number;
}

// Default reference point: Phnom Penh city center
const PHNOM_PENH_LAT = 11.5564;
const PHNOM_PENH_LNG = 104.9282;

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function classifyCharger(type: string | null, kw: number): ChargerType {
  if ((type ?? '').toUpperCase() === 'AC' || kw <= 11) return 'ac';
  if (kw >= 120) return 'ultra';
  if (kw >= 60) return 'fast';
  return 'standard';
}

function parseConnectors(raw: string | null): string[] {
  if (!raw) return [];
  return raw
    .split(/[,/|]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function formatDistance(km: number): string {
  if (!Number.isFinite(km)) return '—';
  if (km < 1) return `${Math.round(km * 1000)} m`;
  if (km < 10) return `${km.toFixed(1)} km`;
  return `${Math.round(km)} km`;
}

function normalizeRegion(raw: string | null): string {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) return 'Other';
  if (trimmed === 'Tbong Khmum') return 'Tboung Khmum';
  return trimmed;
}

@Injectable({ providedIn: 'root' })
export class StationsService {
  readonly stations = signal<Station[]>(FALLBACK_STATIONS);
  readonly loading = signal(true);
  readonly isLive = signal(false);
  readonly selectedRegionFilter = signal<string>('all');
  readonly searchQueryFilter = signal<string>('');

  /** Distinct regions extracted from `charging_stations`, sorted by station count desc. */
  readonly regions = computed<RegionSummary[]>(() => {
    const counts = new Map<string, number>();
    for (const s of this.stations()) {
      const r = s.region.trim();
      if (!r || r === 'Other' || r.includes('/')) continue;
      counts.set(r, (counts.get(r) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([name, count], idx) => ({
        name,
        khmer: PROVINCE_KHMER[name] ?? '',
        count,
        featured: idx === 0,
      }));
  });

  readonly totalStations = computed(() => this.stations().length);
  readonly totalRegions = computed(() => this.regions().length);

  /** Distinct charging operators extracted live from `charging_stations`, sorted by count desc. */
  readonly operators = computed<OperatorSummary[]>(() => {
    const counts = new Map<string, number>();
    for (const s of this.stations()) {
      const op = s.operator.trim();
      if (!op || op.toLowerCase() === 'unknown' || op.toLowerCase() === 'independent') continue;
      counts.set(op, (counts.get(op) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 10)
      .map(([name, count]) => ({ name, count }));
  });

  private loaded = false;

  async load(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    this.loading.set(true);

    try {
      const url =
        `${environment.supabaseUrl}/rest/v1/charging_stations` +
        `?select=id,name,region,latitude,longitude,charger_type,max_power_kw,connector_types,price_per_kwh,operating_hours,has_staff,operator,is_verified` +
        `&order=name.asc&limit=1000`;

      const res = await fetch(url, {
        headers: {
          apikey: environment.supabaseKey,
          Authorization: `Bearer ${environment.supabaseKey}`,
        },
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = (await res.json()) as RawChargingStation[];

      if (Array.isArray(rows) && rows.length > 0) {
        const mapped = rows
          .filter((r) => r.name && Number.isFinite(Number(r.latitude)) && Number.isFinite(Number(r.longitude)))
          .map((r): Station => {
            const lat = Number(r.latitude);
            const lng = Number(r.longitude);
            const kw = Number(r.max_power_kw) || 0;
            const distKm = haversineKm(PHNOM_PENH_LAT, PHNOM_PENH_LNG, lat, lng);
            return {
              id: r.id,
              name: r.name.trim(),
              region: normalizeRegion(r.region),
              type: classifyCharger(r.charger_type, kw),
              kw,
              price: (r.price_per_kwh ?? '').trim() || 'See station',
              hours: (r.operating_hours ?? '').trim() || '24/7',
              distKm,
              dist: formatDistance(distKm),
              latitude: lat,
              longitude: lng,
              connectors: parseConnectors(r.connector_types),
              staff: Boolean(r.has_staff),
              operator: (r.operator ?? '').trim() || 'Independent',
              verified: Boolean(r.is_verified),
            };
          })
          .sort((a, b) => a.distKm - b.distKm);

        if (mapped.length > 0) {
          this.stations.set(mapped);
          this.isLive.set(true);
        }
      }
    } catch (err) {
      console.warn('[EVPin] Falling back to local station snapshot:', err);
    } finally {
      this.loading.set(false);
    }
  }

  /** Jump from Coverage region chip into the live finder filtered to that region. */
  focusRegion(regionName: string): void {
    this.searchQueryFilter.set('');
    this.selectedRegionFilter.set(regionName);
    document.getElementById('finder')?.scrollIntoView({ behavior: 'smooth' });
  }

  /** Jump from Operators strip into the live finder filtered to that operator. */
  focusOperator(operatorName: string): void {
    this.selectedRegionFilter.set('all');
    this.searchQueryFilter.set(operatorName);
    document.getElementById('finder')?.scrollIntoView({ behavior: 'smooth' });
  }
}
