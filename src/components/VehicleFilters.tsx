import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  ArrowRight,
  MessageCircle,
  Scale,
  Ruler,
  Package,
  MapPin,
  Check,
} from 'lucide-react';
import type { BodyType, Vehicle } from '@/data/vehicles';
import { CATEGORIES, type ImageKey } from '@/data/categories';
import type { OptimizedImageInfo } from '@/utils/media';
import {
  DEFAULT_FILTERS,
  LENGTH_RANGE_OPTIONS,
  PAYLOAD_RANGE_OPTIONS,
  filterAndSortVehicles,
  getUniqueCargoTypes,
  getUniquePickupLocations,
  type LengthRangeKey,
  type PayloadRangeKey,
  type SortKey,
  type VehicleFilterState,
} from '@/utils/filters';
import { withBase } from '@/utils/paths';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { VehicleComparison } from './VehicleComparison';

interface VehicleFiltersProps {
  vehicles: Vehicle[];
  mediaLookup: Record<ImageKey, OptimizedImageInfo>;
}

const BODY_TYPES: Array<'all' | BodyType> = [
  'all',
  'Open Body',
  'Closed Container',
  'High-Side Open',
  'Tarpaulin Covered',
  'Flatbed Trailer',
];

const COVERAGE_OPTIONS = [
  'all',
  'Intra-City & Regional',
  'Inter-State Pan-India',
  'Major Industrial Corridors',
];

export const VehicleFilters: React.FC<VehicleFiltersProps> = ({
  vehicles,
  mediaLookup,
}) => {
  const [filters, setFilters] = useState<VehicleFilterState>(DEFAULT_FILTERS);
  const [routeDestination, setRouteDestination] = useState<string>('');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const pickupLocations = useMemo(() => getUniquePickupLocations(vehicles), [vehicles]);
  const cargoTypes = useMemo(() => getUniqueCargoTypes(vehicles), [vehicles]);
  const homeCategories = useMemo(() => CATEGORIES.filter((c) => c.showOnHome), []);

  // Hydrate initial filters from URL query params (from Hero Smart Vehicle Finder)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    const payload = params.get('payload') as PayloadRangeKey | null;
    const pickup = params.get('pickup');
    const dest = params.get('destination');
    const q = params.get('q');

    setFilters((prev) => ({
      ...prev,
      ...(cat ? { category: cat } : {}),
      ...(payload && PAYLOAD_RANGE_OPTIONS.some((o) => o.value === payload)
        ? { payloadRange: payload }
        : {}),
      ...(pickup ? { pickupLocation: pickup } : {}),
      ...(q ? { search: q } : {}),
    }));
    if (dest) setRouteDestination(dest);
  }, []);

  const filteredVehicles = useMemo(
    () => filterAndSortVehicles(vehicles, filters),
    [vehicles, filters]
  );

  const selectedCompareVehicles = useMemo(
    () => vehicles.filter((v) => compareIds.includes(v.id)),
    [vehicles, compareIds]
  );

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.category !== 'all') count++;
    if (filters.payloadRange !== 'all') count++;
    if (filters.lengthRange !== 'all') count++;
    if (filters.bodyType !== 'all') count++;
    if (filters.pickupLocation !== 'all') count++;
    if (filters.destinationCoverage !== 'all') count++;
    if (filters.cargoSuitability !== 'all') count++;
    if (filters.search.trim()) count++;
    return count;
  }, [filters]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setRouteDestination('');
    if (window.location.search) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  };

  const renderFilterControls = () => (
    <div className="space-y-5">
      {/* Category */}
      <div>
        <label htmlFor="filter-category" className="block text-xs font-bold uppercase tracking-wider text-[#10243A] mb-2">
          Vehicle Category
        </label>
        <select
          id="filter-category"
          value={filters.category}
          onChange={(e) => setFilters((p) => ({ ...p, category: e.target.value }))}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#202B36]"
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Payload Capacity */}
      <div>
        <label htmlFor="filter-payload" className="block text-xs font-bold uppercase tracking-wider text-[#10243A] mb-2">
          Payload Capacity
        </label>
        <select
          id="filter-payload"
          value={filters.payloadRange}
          onChange={(e) =>
            setFilters((p) => ({ ...p, payloadRange: e.target.value as PayloadRangeKey }))
          }
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#202B36]"
        >
          {PAYLOAD_RANGE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Vehicle Length */}
      <div>
        <label htmlFor="filter-length" className="block text-xs font-bold uppercase tracking-wider text-[#10243A] mb-2">
          Vehicle Length
        </label>
        <select
          id="filter-length"
          value={filters.lengthRange}
          onChange={(e) =>
            setFilters((p) => ({ ...p, lengthRange: e.target.value as LengthRangeKey }))
          }
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#202B36]"
        >
          {LENGTH_RANGE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Body Type */}
      <div>
        <span className="block text-xs font-bold uppercase tracking-wider text-[#10243A] mb-2">
          Body Type
        </span>
        <div className="space-y-1.5">
          {BODY_TYPES.map((bt) => (
            <label key={bt} className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="radio"
                name="bodyType"
                value={bt}
                checked={filters.bodyType === bt}
                onChange={() => setFilters((p) => ({ ...p, bodyType: bt }))}
                className="accent-[#F47B35]"
              />
              <span>{bt === 'all' ? 'All Body Types' : bt}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Pickup Location */}
      <div>
        <label htmlFor="filter-pickup" className="block text-xs font-bold uppercase tracking-wider text-[#10243A] mb-2">
          Pickup Hub Location
        </label>
        <select
          id="filter-pickup"
          value={filters.pickupLocation}
          onChange={(e) => setFilters((p) => ({ ...p, pickupLocation: e.target.value }))}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#202B36]"
        >
          <option value="all">All Operating Hubs</option>
          {pickupLocations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      {/* Destination Availability */}
      <div>
        <label htmlFor="filter-coverage" className="block text-xs font-bold uppercase tracking-wider text-[#10243A] mb-2">
          Destination Availability
        </label>
        <select
          id="filter-coverage"
          value={filters.destinationCoverage}
          onChange={(e) => setFilters((p) => ({ ...p, destinationCoverage: e.target.value }))}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#202B36]"
        >
          {COVERAGE_OPTIONS.map((cov) => (
            <option key={cov} value={cov}>
              {cov === 'all' ? 'All Route Coverages' : cov}
            </option>
          ))}
        </select>
      </div>

      {/* Cargo Suitability */}
      <div>
        <label htmlFor="filter-cargo" className="block text-xs font-bold uppercase tracking-wider text-[#10243A] mb-2">
          Cargo Suitability
        </label>
        <select
          id="filter-cargo"
          value={filters.cargoSuitability}
          onChange={(e) => setFilters((p) => ({ ...p, cargoSuitability: e.target.value }))}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#202B36]"
        >
          <option value="all">All Cargo Types</option>
          {cargoTypes.map((cargo) => (
            <option key={cargo} value={cargo}>
              {cargo}
            </option>
          ))}
        </select>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-semibold text-[#10243A] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Top Search + Horizontal Category Navigation + Sort Controls */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={filters.search}
              onChange={(e) => setFilters((p) => ({ ...p, search: e.target.value }))}
              placeholder="Search truck name, brand, 14 ft, container, cargo type..."
              aria-label="Search commercial vehicles"
              className="w-full rounded-xl border border-slate-300 focus:border-[#10243A] pl-10 pr-4 py-2.5 text-sm text-[#202B36] bg-slate-50/50 focus:bg-white"
            />
          </div>

          <div className="flex items-center gap-2.5">
            {/* Mobile Filter Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#10243A] cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#F47B35]" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F47B35] px-1.5 text-[11px] font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Sorting Controls */}
            <div className="flex items-center gap-2 flex-1 md:flex-none">
              <label htmlFor="catalog-sort" className="text-xs font-semibold text-slate-500 whitespace-nowrap hidden sm:inline">
                Sort by:
              </label>
              <select
                id="catalog-sort"
                value={filters.sortBy}
                onChange={(e) => setFilters((p) => ({ ...p, sortBy: e.target.value as SortKey }))}
                className="w-full md:w-52 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-[#10243A]"
              >
                <option value="featured">Recommended / Featured</option>
                <option value="name-asc">Vehicle Name (A – Z)</option>
                <option value="capacity-asc">Capacity (Low to High)</option>
                <option value="capacity-desc">Capacity (High to Low)</option>
                <option value="length-asc">Length (Shortest First)</option>
                <option value="length-desc">Length (Longest First)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills (Horizontal scrollable on mobile) */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Vehicle category quick filter">
          <button
            type="button"
            onClick={() => setFilters((p) => ({ ...p, category: 'all' }))}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              filters.category === 'all'
                ? 'bg-[#10243A] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Fleet ({vehicles.length})
          </button>
          {homeCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilters((p) => ({ ...p, category: cat.slug }))}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                filters.category === cat.slug
                  ? 'bg-[#10243A] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Optional Route Context Banner when coming from Hero Finder */}
      {(filters.pickupLocation !== 'all' || routeDestination) && (
        <div className="rounded-xl bg-[#10243A]/5 border border-[#10243A]/15 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-[#10243A]">
            <MapPin className="w-4 h-4 text-[#F47B35] shrink-0" />
            <span>
              Route filter:{' '}
              <strong>
                {filters.pickupLocation !== 'all' ? filters.pickupLocation : 'Any Pickup'}
              </strong>
              {routeDestination ? (
                <>
                  {' '}→ <strong>{routeDestination}</strong>
                </>
              ) : null}
            </span>
          </div>
          <a
            href={withBase(
              `/request-quote?pickup=${encodeURIComponent(
                filters.pickupLocation !== 'all' ? filters.pickupLocation : ''
              )}&destination=${encodeURIComponent(routeDestination)}`
            )}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F47B35] hover:text-[#E06720]"
          >
            Request Route Quote <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Main Layout: Left Sidebar (Desktop) + Vehicle Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <aside className="hidden lg:block lg:col-span-3 rounded-2xl bg-white border border-slate-200 p-5 sticky top-24">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
            <h2 className="text-sm font-bold text-[#10243A] flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#F47B35]" />
              Filter Fleet
            </h2>
            <span className="text-xs text-slate-500">{filteredVehicles.length} found</span>
          </div>
          {renderFilterControls()}
        </aside>

        <div className="lg:col-span-9 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
            <p>
              Showing <strong className="text-[#10243A]">{filteredVehicles.length}</strong> of{' '}
              {vehicles.length} commercial vehicles
            </p>
            <p className="text-xs text-slate-500">
              Select up to 3 vehicles to compare specs side-by-side
            </p>
          </div>

          {filteredVehicles.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center space-y-3">
              <p className="text-base font-bold text-[#10243A]">
                No vehicles match your current filter combination
              </p>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Try broadening payload capacity or vehicle length, or contact our dispatch team for
                custom vehicle arrangements.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-lg bg-[#10243A] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
                >
                  Reset Filters
                </button>
                <a
                  href={withBase('/request-quote')}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-[#10243A]"
                >
                  Request Custom Quote
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredVehicles.map((vehicle) => {
                const img = mediaLookup[vehicle.images[0]?.key || 'medium-truck'];
                const isCompared = compareIds.includes(vehicle.id);
                const compareLimitReached = compareIds.length >= 3 && !isCompared;

                return (
                  <article
                    key={vehicle.id}
                    className="card-surface flex flex-col overflow-hidden group"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                      <img
                        src={img.src}
                        alt={vehicle.images[0]?.alt || vehicle.name}
                        width={img.width}
                        height={img.height}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-md bg-[#10243A]/90 backdrop-blur-xs px-2.5 py-1 text-[11px] font-semibold text-white">
                        {vehicle.categoryLabel}
                      </span>
                      <span className="absolute top-3 right-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#10243A] shadow-xs">
                        {vehicle.bodyType}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <span className="text-[11px] font-medium text-slate-500">{vehicle.brand}</span>
                          <h3 className="text-base font-bold text-[#10243A] leading-snug">
                            <a href={withBase(`/vehicles/${vehicle.slug}`)} className="hover:text-[#F47B35] transition-colors">
                              {vehicle.name}
                            </a>
                          </h3>
                        </div>
                      </div>

                      <dl className="grid grid-cols-2 gap-2.5 my-3 rounded-xl bg-slate-50 p-3 text-xs border border-slate-100">
                        <div>
                          <dt className="flex items-center gap-1 text-slate-500 mb-0.5">
                            <Scale className="w-3.5 h-3.5 text-[#F47B35]" /> Payload
                          </dt>
                          <dd className="font-semibold text-[#10243A]">{vehicle.payloadCapacity.display}</dd>
                        </div>
                        <div>
                          <dt className="flex items-center gap-1 text-slate-500 mb-0.5">
                            <Ruler className="w-3.5 h-3.5 text-[#F47B35]" /> Length
                          </dt>
                          <dd className="font-semibold text-[#10243A]">{vehicle.loadingLength.display}</dd>
                        </div>
                      </dl>

                      <div className="mb-4">
                        <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                          <Package className="w-3.5 h-3.5 text-slate-400" /> Suitable For
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {vehicle.suitableCargo.slice(0, 3).map((cargo) => (
                            <span
                              key={cargo}
                              className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                            >
                              {cargo}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-auto space-y-2.5 pt-3 border-t border-slate-100">
                        <div className="grid grid-cols-2 gap-2">
                          <a
                            href={withBase(`/vehicles/${vehicle.slug}`)}
                            className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#10243A] hover:bg-[#193554] px-3 py-2 text-xs font-semibold text-white transition-colors"
                          >
                            View Details <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                          <a
                            href={buildWhatsAppUrl({
                              vehicleName: vehicle.name,
                              category: vehicle.categoryLabel,
                              pickupCity: filters.pickupLocation !== 'all' ? filters.pickupLocation : undefined,
                              deliveryCity: routeDestination || undefined,
                              sourcePage: 'Vehicle Catalog Card',
                            })}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1 rounded-lg border border-emerald-600/30 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white px-3 py-2 text-xs font-semibold transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                          </a>
                        </div>

                        <button
                          type="button"
                          disabled={compareLimitReached}
                          onClick={() => toggleCompare(vehicle.id)}
                          className={`w-full inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                            isCompared
                              ? 'border-[#F47B35] bg-[#F47B35]/10 text-[#F47B35]'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#10243A]'
                          }`}
                        >
                          {isCompared ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Added to Compare
                            </>
                          ) : (
                            <>
                              <Scale className="w-3.5 h-3.5" />{' '}
                              {compareLimitReached ? 'Max 3 Selected' : 'Compare Vehicle'}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Filter vehicles"
        >
          <div
            className="fixed inset-0 bg-[#0A1828]/60"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-xs bg-white h-full overflow-y-auto p-5 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
              <h2 className="text-base font-bold text-[#10243A]">Filter Vehicles</h2>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close filter drawer"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1">{renderFilterControls()}</div>
            <div className="pt-4 mt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                className="w-full rounded-xl bg-[#10243A] py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                Show {filteredVehicles.length} Vehicles
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Comparison Tray & Modal */}
      <VehicleComparison
        selectedVehicles={selectedCompareVehicles}
        mediaLookup={mediaLookup}
        isOpen={compareOpen}
        onClose={() => setCompareOpen((prev) => !prev)}
        onRemove={(id) => {
          setCompareIds((prev) => {
            const next = prev.filter((item) => item !== id);
            if (next.length === 0) setCompareOpen(false);
            return next;
          });
        }}
        onClearAll={() => {
          setCompareIds([]);
          setCompareOpen(false);
        }}
      />
    </div>
  );
};
