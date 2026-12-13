import type { BodyType, Vehicle } from '@/data/vehicles';
import { CATEGORIES } from '@/data/categories';

export type PayloadRangeKey = 'all' | 'up-to-1500' | '1500-4000' | '4000-10000' | '10000-20000' | '20000-plus';
export type LengthRangeKey = 'all' | 'under-10' | '14-17' | '19-22' | '24-32' | '40-plus';
export type SortKey = 'featured' | 'name-asc' | 'capacity-asc' | 'capacity-desc' | 'length-asc' | 'length-desc';

export interface VehicleFilterState {
  search: string;
  category: string;
  payloadRange: PayloadRangeKey;
  lengthRange: LengthRangeKey;
  bodyType: 'all' | BodyType;
  pickupLocation: string;
  destinationCoverage: string;
  cargoSuitability: string;
  sortBy: SortKey;
}

export const DEFAULT_FILTERS: VehicleFilterState = {
  search: '',
  category: 'all',
  payloadRange: 'all',
  lengthRange: 'all',
  bodyType: 'all',
  pickupLocation: 'all',
  destinationCoverage: 'all',
  cargoSuitability: 'all',
  sortBy: 'featured',
};

export const PAYLOAD_RANGE_OPTIONS: Array<{ value: PayloadRangeKey; label: string }> = [
  { value: 'all', label: 'Any Payload Capacity' },
  { value: 'up-to-1500', label: 'Up to 1.5 Ton (≤ 1,500 kg)' },
  { value: '1500-4000', label: '1.5 – 4 Ton (1,501 – 4,000 kg)' },
  { value: '4000-10000', label: '4 – 10 Ton (4,001 – 10,000 kg)' },
  { value: '10000-20000', label: '10 – 20 Ton (10,001 – 20,000 kg)' },
  { value: '20000-plus', label: '20+ Ton Heavy Freight' },
];

export const LENGTH_RANGE_OPTIONS: Array<{ value: LengthRangeKey; label: string }> = [
  { value: 'all', label: 'Any Vehicle Length' },
  { value: 'under-10', label: '7 – 10 Feet (Mini / Pickup / Tempo)' },
  { value: '14-17', label: '14 – 17 Feet (Medium Truck)' },
  { value: '19-22', label: '19 – 22 Feet (Rigid Truck)' },
  { value: '24-32', label: '24 – 32 Feet (Linehaul / Container)' },
  { value: '40-plus', label: '40+ Feet (Semi-Trailer)' },
];

function matchesPayload(kg: number, range: PayloadRangeKey): boolean {
  switch (range) {
    case 'up-to-1500':
      return kg <= 1500;
    case '1500-4000':
      return kg > 1500 && kg <= 4000;
    case '4000-10000':
      return kg > 4000 && kg <= 10000;
    case '10000-20000':
      return kg > 10000 && kg <= 20000;
    case '20000-plus':
      return kg > 20000;
    default:
      return true;
  }
}

function matchesLength(feet: number, range: LengthRangeKey): boolean {
  switch (range) {
    case 'under-10':
      return feet <= 10.5;
    case '14-17':
      return feet >= 13.5 && feet <= 17.5;
    case '19-22':
      return feet >= 18.5 && feet <= 22.5;
    case '24-32':
      return feet >= 23.5 && feet <= 32.5;
    case '40-plus':
      return feet >= 38;
    default:
      return true;
  }
}

export function filterAndSortVehicles(vehicles: Vehicle[], filters: VehicleFilterState): Vehicle[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = vehicles.filter((v) => {
    if (query) {
      const haystack = [
        v.name,
        v.brand,
        v.categoryLabel,
        v.bodyType,
        v.description,
        ...v.suitableCargo,
        ...v.locations,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    if (filters.category !== 'all') {
      const catObj = CATEGORIES.find((c) => c.slug === filters.category);
      const targetSlugs = catObj?.filterGroup ?? [filters.category];
      const inPrimary = targetSlugs.includes(v.categorySlug);
      const inAdditional = v.additionalCategories?.some((c) => targetSlugs.includes(c)) ?? false;
      if (!inPrimary && !inAdditional) return false;
    }

    if (!matchesPayload(v.payloadCapacity.kg, filters.payloadRange)) return false;
    if (!matchesLength(v.loadingLength.feet, filters.lengthRange)) return false;

    if (filters.bodyType !== 'all' && v.bodyType !== filters.bodyType) return false;

    if (filters.pickupLocation !== 'all') {
      const locMatch = v.locations.some(
        (loc) => loc.toLowerCase().includes(filters.pickupLocation.toLowerCase())
      );
      if (!locMatch) return false;
    }

    if (
      filters.destinationCoverage !== 'all' &&
      v.destinationCoverage !== filters.destinationCoverage
    ) {
      return false;
    }

    if (filters.cargoSuitability !== 'all') {
      const cargoMatch = v.suitableCargo.some(
        (c) => c.toLowerCase() === filters.cargoSuitability.toLowerCase()
      );
      if (!cargoMatch) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sortBy) {
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'capacity-asc':
      sorted.sort((a, b) => a.payloadCapacity.kg - b.payloadCapacity.kg);
      break;
    case 'capacity-desc':
      sorted.sort((a, b) => b.payloadCapacity.kg - a.payloadCapacity.kg);
      break;
    case 'length-asc':
      sorted.sort((a, b) => a.loadingLength.feet - b.loadingLength.feet);
      break;
    case 'length-desc':
      sorted.sort((a, b) => b.loadingLength.feet - a.loadingLength.feet);
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || a.payloadCapacity.kg - b.payloadCapacity.kg);
      break;
  }

  return sorted;
}

export function getUniquePickupLocations(vehicles: Vehicle[]): string[] {
  const set = new Set<string>();
  vehicles.forEach((v) => v.locations.forEach((l) => set.add(l)));
  return Array.from(set).sort();
}

export function getUniqueCargoTypes(vehicles: Vehicle[]): string[] {
  const set = new Set<string>();
  vehicles.forEach((v) => v.suitableCargo.forEach((c) => set.add(c)));
  return Array.from(set).sort();
}
