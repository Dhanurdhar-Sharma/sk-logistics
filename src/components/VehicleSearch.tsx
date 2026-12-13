import React, { useState } from 'react';
import { Search, Truck, Scale, MapPin } from 'lucide-react';
import { CATEGORIES } from '@/data/categories';
import { PAYLOAD_RANGE_OPTIONS } from '@/utils/filters';
import { withBase } from '@/utils/paths';

const POPULAR_CITIES = [
  'Mumbai',
  'Pune',
  'Delhi NCR',
  'Ahmedabad',
  'Bengaluru',
  'Chennai',
  'Hyderabad',
  'Kolkata',
  'Jaipur',
  'Indore',
  'Surat',
];

export const VehicleSearch: React.FC = () => {
  const [category, setCategory] = useState('all');
  const [payloadRange, setPayloadRange] = useState('all');
  const [pickupCity, setPickupCity] = useState('');
  const [destinationCity, setDestinationCity] = useState('');

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (category && category !== 'all') params.set('category', category);
    if (payloadRange && payloadRange !== 'all') params.set('payload', payloadRange);
    if (pickupCity.trim()) params.set('pickup', pickupCity.trim());
    if (destinationCity.trim()) params.set('destination', destinationCity.trim());

    const baseTarget = withBase('/vehicles');
    const query = params.toString();
    window.location.href = query ? `${baseTarget}?${query}` : baseTarget;
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white/98 backdrop-blur-md border border-white/20 shadow-2xl p-4 sm:p-5 lg:p-6"
      aria-label="Smart Vehicle Finder"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-200/80">
        <div>
          <h2 className="text-sm sm:text-base font-bold text-[#10243A]">
            Smart Vehicle Finder
          </h2>
          <p className="text-xs text-slate-500">
            Filter commercial trucks & tempos by category, payload capacity, and city route
          </p>
        </div>
        <span className="hidden sm:inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-[#10243A]">
          750 kg – 35+ Ton Fleet
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
        {/* Vehicle Category */}
        <div className="lg:col-span-3">
          <label htmlFor="hero-category" className="flex items-center gap-1.5 text-xs font-semibold text-[#10243A] mb-1.5">
            <Truck className="w-3.5 h-3.5 text-[#F47B35]" />
            Vehicle Category
          </label>
          <select
            id="hero-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50/70 focus:bg-white focus:border-[#10243A] px-3.5 py-2.5 text-sm text-[#202B36]"
          >
            <option value="all">All Vehicle Categories</option>
            {CATEGORIES.filter((c) => c.showOnHome).map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Required Payload Capacity */}
        <div className="lg:col-span-3">
          <label htmlFor="hero-payload" className="flex items-center gap-1.5 text-xs font-semibold text-[#10243A] mb-1.5">
            <Scale className="w-3.5 h-3.5 text-[#F47B35]" />
            Required Payload
          </label>
          <select
            id="hero-payload"
            value={payloadRange}
            onChange={(e) => setPayloadRange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50/70 focus:bg-white focus:border-[#10243A] px-3.5 py-2.5 text-sm text-[#202B36]"
          >
            {PAYLOAD_RANGE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Pickup City */}
        <div className="lg:col-span-2">
          <label htmlFor="hero-pickup" className="flex items-center gap-1.5 text-xs font-semibold text-[#10243A] mb-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#F47B35]" />
            Pickup City
          </label>
          <input
            id="hero-pickup"
            type="text"
            list="indian-hub-cities"
            value={pickupCity}
            onChange={(e) => setPickupCity(e.target.value)}
            placeholder="e.g., Mumbai"
            className="w-full rounded-xl border border-slate-300 bg-slate-50/70 focus:bg-white focus:border-[#10243A] px-3.5 py-2.5 text-sm text-[#202B36] placeholder:text-slate-400"
          />
        </div>

        {/* Destination City */}
        <div className="lg:col-span-2">
          <label htmlFor="hero-dest" className="flex items-center gap-1.5 text-xs font-semibold text-[#10243A] mb-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            Destination City
          </label>
          <input
            id="hero-dest"
            type="text"
            list="indian-hub-cities"
            value={destinationCity}
            onChange={(e) => setDestinationCity(e.target.value)}
            placeholder="e.g., Bengaluru"
            className="w-full rounded-xl border border-slate-300 bg-slate-50/70 focus:bg-white focus:border-[#10243A] px-3.5 py-2.5 text-sm text-[#202B36] placeholder:text-slate-400"
          />
        </div>

        {/* Search Button */}
        <div className="sm:col-span-2 lg:col-span-2">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F47B35] hover:bg-[#E06720] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors cursor-pointer h-[42px]"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span>Search Vehicles</span>
          </button>
        </div>
      </div>

      <datalist id="indian-hub-cities">
        {POPULAR_CITIES.map((city) => (
          <option key={city} value={city} />
        ))}
      </datalist>
    </form>
  );
};
