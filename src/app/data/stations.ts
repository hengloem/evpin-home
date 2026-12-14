export type ChargerType = 'ultra' | 'fast' | 'standard' | 'ac';

export interface Station {
  id: string;
  name: string;
  region: string;
  type: ChargerType;
  kw: number;
  price: string;
  hours: string;
  distKm: number;
  dist: string;
  latitude: number;
  longitude: number;
  connectors: string[];
  staff: boolean;
  operator: string;
  verified: boolean;
}

export const TYPE_COLOR: Record<ChargerType, string> = {
  ultra: '#ef4444',
  fast: '#3b82f6',
  standard: '#1aff8c',
  ac: '#a855f7',
};

export const TYPE_CLASS: Record<ChargerType, string> = {
  ultra: 'sp-red',
  fast: 'sp-blue',
  standard: 'sp-green',
  ac: 'sp-purple',
};

export function typeLabel(type: ChargerType, kw: number): string {
  const kwText = kw > 0 ? `${kw}kW ` : '';
  return {
    ultra: `⚡ ${kwText}Ultra`,
    fast: `🔵 ${kwText}Fast`,
    standard: `🟢 ${kwText}DC`,
    ac: `🟣 ${kwText}AC`,
  }[type];
}

export const TYPE_FILTERS: { value: ChargerType | 'all'; label: string }[] = [
  { value: 'all', label: 'All Types' },
  { value: 'ultra', label: '⚡ Ultra-Fast 120kW+' },
  { value: 'fast', label: '🔵 Fast DC 60kW+' },
  { value: 'standard', label: '🟢 Standard DC' },
  { value: 'ac', label: '🟣 AC Slow' },
];

export const PROVINCE_KHMER: Record<string, string> = {
  'Phnom Penh': 'ភ្នំពេញ',
  'Siem Reap': 'សៀមរាប',
  'Sihanoukville': 'ព្រះសីហនុ',
  'Battambang': 'បាត់ដំបង',
  'Kampot': 'កំពត',
  'Kampong Cham': 'កំពង់ចាម',
  'Kampong Chhnang': 'កំពង់ឆ្នាំង',
  'Kampong Speu': 'កំពង់ស្ពឺ',
  'Kampong Thom': 'កំពង់ធំ',
  'Kandal': 'កណ្តាល',
  'Kep': 'កែប',
  'Koh Kong': 'កោះកុង',
  'Kratie': 'ក្រចេះ',
  'Mondulkiri': 'មណ្ឌលគីរី',
  'Oddar Meanchey': 'ឧត្តរមានជ័យ',
  'Pailin': 'ប៉ៃលិន',
  'Preah Vihear': 'ព្រះវិហារ',
  'Prey Veng': 'ព្រៃវែង',
  'Pursat': 'ពោធិ៍សាត់',
  'Ratanakiri': 'រតនគីរី',
  'Stung Treng': 'ស្ទឹងត្រែង',
  'Svay Rieng': 'ស្វាយរៀង',
  'Takeo': 'តាកែវ',
  'Tboung Khmum': 'ត្បូងឃ្មុំ',
  'Banteay Meanchey': 'បន្ទាយមានជ័យ',
};

export const FALLBACK_STATIONS: Station[] = [
  { id: '1', name: 'BKK DC Fast Hub', region: 'Phnom Penh', type: 'ultra', kw: 150, price: '$0.28/kWh', hours: '24/7', distKm: 0.4, dist: '0.4 km', latitude: 11.5564, longitude: 104.9282, connectors: ['CCS2', 'CHAdeMO'], staff: true, operator: 'EVPin', verified: true },
  { id: '2', name: 'Toul Kork EV Center', region: 'Phnom Penh', type: 'ultra', kw: 120, price: '$0.25/kWh', hours: '24/7', distKm: 1.2, dist: '1.2 km', latitude: 11.5761, longitude: 104.8992, connectors: ['CCS2', 'GB/T'], staff: true, operator: 'GoEV', verified: true },
  { id: '3', name: 'AEON Mall 1 EV Station', region: 'Phnom Penh', type: 'fast', kw: 60, price: '$0.20/kWh', hours: '09:00–22:00', distKm: 3.5, dist: '3.5 km', latitude: 11.5476, longitude: 104.9333, connectors: ['CCS2', 'Type 2'], staff: true, operator: 'PTT', verified: true },
  { id: '4', name: 'Angkor Wat Road Fast Hub', region: 'Siem Reap', type: 'ultra', kw: 150, price: '$0.30/kWh', hours: '24/7', distKm: 230, dist: '230 km', latitude: 13.3633, longitude: 103.8564, connectors: ['CCS2', 'GB/T'], staff: true, operator: 'PTT', verified: true },
  { id: '5', name: 'Otres Village DC Hub', region: 'Sihanoukville', type: 'ultra', kw: 120, price: '$0.28/kWh', hours: '24/7', distKm: 185, dist: '185 km', latitude: 10.5624, longitude: 103.5535, connectors: ['CCS2', 'GB/T'], staff: true, operator: 'Sokimex', verified: true },
  { id: '6', name: 'Battambang Central Charger', region: 'Battambang', type: 'fast', kw: 60, price: '$0.22/kWh', hours: '08:00–20:00', distKm: 252, dist: '252 km', latitude: 13.0957, longitude: 103.2022, connectors: ['CCS2', 'Type 2'], staff: true, operator: 'TotalEnergies', verified: true },
  { id: '7', name: 'Kampot Riverside DC', region: 'Kampot', type: 'standard', kw: 22, price: '$0.18/kWh', hours: '24/7', distKm: 132, dist: '132 km', latitude: 10.6104, longitude: 104.1815, connectors: ['CCS2'], staff: false, operator: 'Charge+', verified: true },
];
