import React from 'react';
import { X, Scale, ArrowRight, MessageCircle, Check } from 'lucide-react';
import type { Vehicle } from '@/data/vehicles';
import type { ImageKey } from '@/data/categories';
import type { OptimizedImageInfo } from '@/utils/media';
import { withBase } from '@/utils/paths';
import { buildWhatsAppUrl } from '@/utils/whatsapp';

interface VehicleComparisonProps {
  selectedVehicles: Vehicle[];
  mediaLookup: Record<ImageKey, OptimizedImageInfo>;
  isOpen: boolean;
  onClose: () => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
}

export const VehicleComparison: React.FC<VehicleComparisonProps> = ({
  selectedVehicles,
  mediaLookup,
  isOpen,
  onClose,
  onRemove,
  onClearAll,
}) => {
  if (selectedVehicles.length === 0) return null;

  return (
    <>
      {/* Sticky Bottom Comparison Tray */}
      <div
        className="fixed bottom-16 lg:bottom-5 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-1.5rem)] max-w-4xl rounded-2xl bg-[#10243A] text-white shadow-2xl border border-white/15 px-4 py-3"
        role="region"
        aria-label="Vehicle comparison tray"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F47B35]">
              <Scale className="w-4 h-4" />
              Compare ({selectedVehicles.length}/3)
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {selectedVehicles.map((v) => (
                <span
                  key={v.id}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-white"
                >
                  <span className="truncate max-w-[140px]">{v.name}</span>
                  <button
                    type="button"
                    onClick={() => onRemove(v.id)}
                    aria-label={`Remove ${v.name} from comparison`}
                    className="rounded-full p-0.5 hover:bg-white/20 text-slate-300 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs font-medium text-slate-300 hover:text-white px-2.5 py-1.5 cursor-pointer"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#F47B35] hover:bg-[#E06720] px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              {isOpen ? 'Close Comparison' : `Compare ${selectedVehicles.length} Vehicle${selectedVehicles.length > 1 ? 's' : ''}`}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Comparison Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0A1828]/70 backdrop-blur-xs p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-modal-title"
        >
          <div className="bg-white w-full max-w-5xl max-h-[90vh] rounded-t-2xl sm:rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-slate-50">
              <div>
                <h2 id="compare-modal-title" className="text-lg font-bold text-[#10243A]">
                  Side-by-Side Vehicle Comparison
                </h2>
                <p className="text-xs text-slate-500">
                  Comparing payload, loading dimensions, body configuration, and corridor availability
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close comparison dialog"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-200/70 hover:text-[#10243A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-auto p-5">
              {/* Desktop / Tablet Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="w-44 py-3 pr-4 text-xs font-semibold uppercase tracking-wider text-slate-500 align-top">
                        Specification
                      </th>
                      {selectedVehicles.map((v) => {
                        const img = mediaLookup[v.images[0]?.key || 'medium-truck'];
                        return (
                          <th key={v.id} className="p-3 align-top min-w-[210px]">
                            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2.5">
                              <img
                                src={img.src}
                                alt={v.images[0]?.alt || v.name}
                                width={img.width}
                                height={img.height}
                                className="w-full h-32 object-cover rounded-lg"
                              />
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F47B35]">
                                    {v.categoryLabel}
                                  </span>
                                  <h3 className="text-sm font-bold text-[#10243A] leading-snug">
                                    {v.name}
                                  </h3>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => onRemove(v.id)}
                                  aria-label={`Remove ${v.name}`}
                                  className="text-slate-400 hover:text-red-600 p-1 cursor-pointer"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[#10243A]">Payload Capacity</td>
                      {selectedVehicles.map((v) => (
                        <td key={v.id} className="p-3 font-medium text-slate-800">{v.payloadCapacity.display}</td>
                      ))}
                    </tr>
                    <tr className="bg-slate-50/60">
                      <td className="py-3 pr-4 font-semibold text-[#10243A]">Loading Length</td>
                      {selectedVehicles.map((v) => (
                        <td key={v.id} className="p-3 text-slate-700">{v.loadingLength.display}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[#10243A]">Loading Width & Height</td>
                      {selectedVehicles.map((v) => (
                        <td key={v.id} className="p-3 text-slate-700 text-xs leading-relaxed">
                          <div><strong>Width:</strong> {v.loadingWidth.display}</div>
                          <div><strong>Height:</strong> {v.loadingHeight.display}</div>
                        </td>
                      ))}
                    </tr>
                    <tr className="bg-slate-50/60">
                      <td className="py-3 pr-4 font-semibold text-[#10243A]">Body Type</td>
                      {selectedVehicles.map((v) => (
                        <td key={v.id} className="p-3 text-slate-700">{v.bodyType}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[#10243A]">Suitable Cargo</td>
                      {selectedVehicles.map((v) => (
                        <td key={v.id} className="p-3 text-slate-700 text-xs">
                          <ul className="space-y-1">
                            {v.suitableCargo.map((cargo) => (
                              <li key={cargo} className="flex items-center gap-1.5">
                                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                <span>{cargo}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>
                    <tr className="bg-slate-50/60">
                      <td className="py-3 pr-4 font-semibold text-[#10243A]">Hub Availability</td>
                      {selectedVehicles.map((v) => (
                        <td key={v.id} className="p-3 text-slate-700 text-xs leading-relaxed">
                          {v.locations.join(', ')}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-[#10243A]">Actions</td>
                      {selectedVehicles.map((v) => (
                        <td key={v.id} className="p-3">
                          <div className="flex flex-col gap-2">
                            <a
                              href={withBase(`/vehicles/${v.slug}`)}
                              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#10243A] hover:bg-[#193554] px-3 py-2 text-xs font-semibold text-white transition-colors"
                            >
                              View Details <ArrowRight className="w-3.5 h-3.5" />
                            </a>
                            <a
                              href={buildWhatsAppUrl({ vehicleName: v.name, category: v.categoryLabel, sourcePage: 'Vehicle Comparison' })}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-600/30 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white px-3 py-2 text-xs font-semibold transition-colors"
                            >
                              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Quote
                            </a>
                          </div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Cards */}
              <div className="md:hidden space-y-4">
                {selectedVehicles.map((v) => {
                  const img = mediaLookup[v.images[0]?.key || 'medium-truck'];
                  return (
                    <div key={v.id} className="rounded-xl border border-slate-200 p-4 space-y-3 bg-white">
                      <div className="flex items-start gap-3">
                        <img
                          src={img.src}
                          alt={v.images[0]?.alt || v.name}
                          width={img.width}
                          height={img.height}
                          className="w-24 h-20 object-cover rounded-lg shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <span className="text-[11px] font-semibold uppercase text-[#F47B35]">{v.categoryLabel}</span>
                          <h3 className="text-sm font-bold text-[#10243A]">{v.name}</h3>
                          <p className="text-xs text-slate-600 mt-0.5">{v.bodyType}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(v.id)}
                          aria-label={`Remove ${v.name}`}
                          className="p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <dl className="grid grid-cols-2 gap-2 text-xs bg-slate-50 rounded-lg p-3">
                        <div>
                          <dt className="text-slate-500">Payload</dt>
                          <dd className="font-semibold text-[#10243A]">{v.payloadCapacity.display}</dd>
                        </div>
                        <div>
                          <dt className="text-slate-500">Length</dt>
                          <dd className="font-semibold text-[#10243A]">{v.loadingLength.display}</dd>
                        </div>
                        <div className="col-span-2">
                          <dt className="text-slate-500">Dimensions (W × H)</dt>
                          <dd className="font-medium text-slate-700">{v.loadingWidth.display} × {v.loadingHeight.display}</dd>
                        </div>
                        <div className="col-span-2">
                          <dt className="text-slate-500">Suitable Cargo</dt>
                          <dd className="font-medium text-slate-700">{v.suitableCargo.join(', ')}</dd>
                        </div>
                        <div className="col-span-2">
                          <dt className="text-slate-500">Locations</dt>
                          <dd className="font-medium text-slate-700">{v.locations.join(', ')}</dd>
                        </div>
                      </dl>
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={withBase(`/vehicles/${v.slug}`)}
                          className="inline-flex items-center justify-center rounded-lg bg-[#10243A] px-3 py-2 text-xs font-semibold text-white"
                        >
                          View Details
                        </a>
                        <a
                          href={buildWhatsAppUrl({ vehicleName: v.name, sourcePage: 'Mobile Comparison' })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white"
                        >
                          <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
