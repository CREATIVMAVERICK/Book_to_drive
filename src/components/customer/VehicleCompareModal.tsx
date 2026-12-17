import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Vehicle } from '../../types';
import { OptimizedImage } from '../common/OptimizedImage';
import { StatusBadge } from '../common/Badge';
import {
  X,
  ArrowLeftRight,
  Gauge,
  Fuel,
  Zap,
  Calendar,
  IndianRupee,
  Check,
  Minus,
  Sparkles,
  SlidersHorizontal,
  ChevronDown,
  Plus,
  Trash2,
  Share2,
  ExternalLink,
  Car
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatINR, formatINRLakh, formatKM } from '../../utils/formatters';

export const VehicleCompareModal: React.FC = () => {
  const {
    vehicles,
    comparedVehicleIds,
    removeVehicleFromCompare,
    addVehicleToCompare,
    clearComparedVehicles,
    isCompareModalOpen,
    setIsCompareModalOpen,
    setSelectedVehicle,
    setIsTestDriveModalOpen,
    setTestDriveVehicle,
    showToast
  } = useApp();

  const [highlightDiffOnly, setHighlightDiffOnly] = useState(false);
  const [isAddPickerOpen, setIsAddPickerOpen] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');

  // Resolve compared vehicles in stable order
  const comparedVehicles = useMemo(() => {
    return comparedVehicleIds
      .map((id) => vehicles.find((v) => v.id === id))
      .filter((v): v is Vehicle => Boolean(v));
  }, [comparedVehicleIds, vehicles]);

  // Available vehicles that can still be added
  const availableToAdd = useMemo(() => {
    return vehicles
      .filter((v) => !comparedVehicleIds.includes(v.id))
      .filter((v) => {
        if (!pickerSearch.trim()) return true;
        const q = pickerSearch.toLowerCase();
        return (
          `${v.year} ${v.make} ${v.model} ${v.trim}`.toLowerCase().includes(q) ||
          v.bodyType.toLowerCase().includes(q)
        );
      });
  }, [vehicles, comparedVehicleIds, pickerSearch]);

  if (!isCompareModalOpen) return null;

  // Best-in-class highlights
  const minPrice = Math.min(...comparedVehicles.map((v) => v.price));
  const minMileage = Math.min(...comparedVehicles.map((v) => v.mileage));
  const maxHorsepower = Math.max(...comparedVehicles.map((v) => v.horsepower));
  const maxMpgHwy = Math.max(...comparedVehicles.map((v) => v.mpgHwy));

  // Feature set across all compared cars
  const allFeatures: string[] = Array.from(
    new Set<string>(comparedVehicles.flatMap((v) => v.features || []))
  ).sort();

  const handleTestDrive = (v: Vehicle) => {
    setTestDriveVehicle(v);
    setIsTestDriveModalOpen(true);
  };

  const handleViewDetails = (v: Vehicle) => {
    setSelectedVehicle(v);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Comparison link copied to clipboard!');
  };

  // Helper to check if a row differs across vehicles
  const isRowDifferent = (getValue: (v: Vehicle) => any) => {
    if (comparedVehicles.length < 2) return false;
    const first = getValue(comparedVehicles[0]);
    return comparedVehicles.some((v) => getValue(v) !== first);
  };

  // Spec table row definition helper
  const renderRow = (
    label: string,
    getValue: (v: Vehicle) => React.ReactNode,
    getRawValue?: (v: Vehicle) => any,
    badgeValue?: (v: Vehicle) => React.ReactNode
  ) => {
    const rawExtractor = getRawValue || getValue;
    const hasDiff = isRowDifferent(rawExtractor);

    if (highlightDiffOnly && !hasDiff && comparedVehicles.length >= 2) {
      return null;
    }

    return (
      <tr
        className={`border-b border-white/5 transition-colors ${
          hasDiff && highlightDiffOnly
            ? 'bg-red-500/5 hover:bg-red-500/10'
            : 'hover:bg-white/[0.02]'
        }`}
      >
        <td className="py-3 px-4 sm:px-6 text-xs font-semibold text-neutral-400 bg-[#0C0C0C]/80 sticky left-0 z-10 w-44 sm:w-56 shrink-0 backdrop-blur-md border-r border-white/5">
          <div className="flex items-center justify-between">
            <span>{label}</span>
            {hasDiff && (
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80 shrink-0 ml-1.5" title="Values differ" />
            )}
          </div>
        </td>
        {comparedVehicles.map((vehicle) => {
          const badge = badgeValue ? badgeValue(vehicle) : null;
          return (
            <td
              key={vehicle.id}
              className="py-3 px-4 sm:px-6 text-xs text-neutral-200 min-w-[200px] sm:min-w-[240px] max-w-[280px]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-white">{getValue(vehicle)}</span>
                {badge}
              </div>
            </td>
          );
        })}
        {comparedVehicles.length < 4 && (
          <td className="py-3 px-4 sm:px-6 min-w-[180px] bg-black/20" />
        )}
      </tr>
    );
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto glass-modal-backdrop flex items-start justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 20 }}
          className="relative w-full max-w-6xl glass-panel rounded-3xl overflow-hidden shadow-2xl my-6 text-neutral-200 flex flex-col border border-white/15 bg-[#0B0B0B]"
        >
          {/* Top Bar Header */}
          <div className="sticky top-0 z-30 glass-header px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 bg-[#0B0B0B]/95 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400 shrink-0">
                <ArrowLeftRight className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
                  <span>Vehicle Side-by-Side Comparison</span>
                  <span className="text-xs font-normal text-neutral-400">
                    ({comparedVehicles.length} of 4 cars)
                  </span>
                </h2>
                <p className="text-[11px] text-neutral-400">
                  Compare performance, pricing, fuel economy, and standard features
                </p>
              </div>
            </div>

            {/* Header Controls */}
            <div className="flex items-center gap-2 self-end sm:self-auto">
              {/* Highlight Differences toggle */}
              <button
                onClick={() => setHighlightDiffOnly(!highlightDiffOnly)}
                className={`py-1.5 px-3 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer border ${
                  highlightDiffOnly
                    ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                    : 'bg-white/5 border-white/10 text-neutral-400 hover:text-white'
                }`}
              >
                <SlidersHorizontal className="w-3 h-3" />
                <span>Differences Only</span>
              </button>

              <button
                onClick={handleCopyLink}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white border border-white/10 transition-colors"
                title="Share comparison"
              >
                <Share2 className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={clearComparedVehicles}
                className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 text-neutral-400 hover:text-red-400 border border-white/10 transition-colors"
                title="Clear all"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setIsCompareModalOpen(false)}
                className="w-8 h-8 rounded-xl bg-white/10 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors text-neutral-300 cursor-pointer ml-1"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Modal Body / Table Content */}
          <div className="overflow-x-auto overflow-y-auto max-h-[calc(88vh-80px)] scrollbar-thin">
            {comparedVehicles.length === 0 ? (
              <div className="p-16 text-center">
                <Car className="w-12 h-12 text-neutral-600 mx-auto mb-3" />
                <h3 className="text-base font-bold text-white mb-1">No vehicles selected</h3>
                <p className="text-xs text-neutral-400 mb-4 max-w-sm mx-auto">
                  Select at least 2 vehicles from the inventory list to compare their engine, pricing, and mileage side-by-side.
                </p>
                <button
                  onClick={() => setIsCompareModalOpen(false)}
                  className="py-2 px-4 rounded-xl bg-[#E53E3E] text-white text-xs font-semibold hover:bg-red-600 transition-colors"
                >
                  Browse Inventory
                </button>
              </div>
            ) : (
              <table className="w-full text-left border-collapse min-w-[700px]">
                
                {/* 1. TOP STICKY VEHICLE CARDS HEADER ROW */}
                <thead>
                  <tr className="border-b border-white/10 bg-[#0E0E0E]">
                    <th className="p-4 sm:p-6 bg-[#0E0E0E] sticky left-0 z-20 w-44 sm:w-56 shrink-0 border-r border-white/5 align-bottom">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-1">
                        Vehicle Overview
                      </div>
                      <div className="text-xs text-neutral-400">
                        {comparedVehicles.length} of 4 slots filled
                      </div>
                    </th>

                    {comparedVehicles.map((vehicle) => {
                      const isBestPrice = vehicle.price === minPrice && comparedVehicles.length > 1;
                      return (
                        <th
                          key={vehicle.id}
                          className="p-4 sm:p-5 align-top min-w-[200px] sm:min-w-[240px] max-w-[280px]"
                        >
                          <div className="relative group bg-[#161616] border border-white/10 hover:border-red-500/30 rounded-2xl p-3 flex flex-col justify-between transition-all">
                            {/* Remove button */}
                            <button
                              onClick={() => removeVehicleFromCompare(vehicle.id)}
                              className="absolute top-2 right-2 z-10 w-6 h-6 rounded-full bg-black/60 hover:bg-red-500 text-neutral-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                              title="Remove car"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>

                            {/* Image container */}
                            <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-3 bg-black">
                              <OptimizedImage
                                src={vehicle.images[0]}
                                alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              {isBestPrice && (
                                <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-emerald-500 text-white font-bold text-[9px] uppercase tracking-wider shadow-md">
                                  Best Price
                                </div>
                              )}
                            </div>

                            {/* Title & Trim */}
                            <div className="mb-2">
                              <div className="text-sm font-extrabold text-white leading-tight truncate">
                                {vehicle.year} {vehicle.make}
                              </div>
                              <div className="text-xs text-neutral-300 truncate">
                                {vehicle.model} · {vehicle.trim}
                              </div>
                            </div>

                            {/* Price */}
                            <div className="flex items-baseline justify-between mb-3 pt-2 border-t border-white/5">
                              <div>
                                <span className="text-base sm:text-lg font-black text-[#EF4444]">
                                  {formatINR(vehicle.price)}
                                </span>
                                <span className="text-[10px] text-neutral-400 font-bold ml-1.5">
                                  ({formatINRLakh(vehicle.price)})
                                </span>
                              </div>
                              <div className="text-[10px] text-neutral-400">
                                {formatINR(Math.round((vehicle.price ?? 0) * 0.8 / 60))}/mo est.
                              </div>
                            </div>

                            {/* Quick CTA Actions */}
                            <div className="grid grid-cols-2 gap-1.5 pt-1">
                              <button
                                onClick={() => handleViewDetails(vehicle)}
                                className="py-1.5 px-2 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white text-[10px] font-semibold transition-colors flex items-center justify-center gap-1"
                              >
                                <ExternalLink className="w-2.5 h-2.5" />
                                <span>Details</span>
                              </button>
                              <button
                                onClick={() => handleTestDrive(vehicle)}
                                className="py-1.5 px-2 rounded-lg bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-400 text-[10px] font-semibold transition-colors flex items-center justify-center"
                              >
                                Test Drive
                              </button>
                            </div>
                          </div>
                        </th>
                      );
                    })}

                    {/* Empty Add Slot */}
                    {comparedVehicles.length < 4 && (
                      <th className="p-4 sm:p-5 align-top min-w-[180px]">
                        <div className="relative h-full min-h-[220px] rounded-2xl border-2 border-dashed border-white/10 hover:border-red-500/40 p-4 flex flex-col items-center justify-center text-center transition-all bg-white/[0.01]">
                          <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-neutral-400 mb-2">
                            <Plus className="w-5 h-5" />
                          </div>
                          <div className="text-xs font-bold text-white mb-1">
                            Add Another Vehicle
                          </div>
                          <p className="text-[10px] text-neutral-400 mb-3 max-w-[140px]">
                            Compare up to 4 cars side-by-side
                          </p>

                          <div className="relative w-full">
                            <button
                              onClick={() => setIsAddPickerOpen(!isAddPickerOpen)}
                              className="w-full py-1.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <span>Select Vehicle</span>
                              <ChevronDown className="w-3 h-3 text-neutral-400" />
                            </button>

                            {/* Dropdown vehicle picker */}
                            {isAddPickerOpen && (
                              <div className="absolute top-full left-0 right-0 mt-2 z-50 glass-panel rounded-2xl p-2 shadow-2xl border border-white/15 bg-[#141414] max-h-60 overflow-y-auto">
                                <input
                                  type="text"
                                  placeholder="Search car..."
                                  value={pickerSearch}
                                  onChange={(e) => setPickerSearch(e.target.value)}
                                  className="w-full bg-[#1F1F1F] border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-neutral-500 mb-2 focus:outline-none focus:border-red-500"
                                />
                                <div className="space-y-1">
                                  {availableToAdd.slice(0, 8).map((car) => (
                                    <button
                                      key={car.id}
                                      onClick={() => {
                                        addVehicleToCompare(car);
                                        setIsAddPickerOpen(false);
                                        setPickerSearch('');
                                      }}
                                      className="w-full text-left p-1.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-neutral-300 hover:text-white transition-colors"
                                    >
                                      <span className="truncate pr-2 font-medium">
                                        {car.year} {car.make} {car.model}
                                      </span>
                                      <span className="text-red-400 text-[11px] font-mono shrink-0">
                                        {formatINR(car.price)}
                                      </span>
                                    </button>
                                  ))}
                                  {availableToAdd.length === 0 && (
                                    <div className="text-[11px] text-neutral-500 py-2 text-center">
                                      No more vehicles
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>

                        </div>
                      </th>
                    )}
                  </tr>
                </thead>

                {/* 2. SPECIFICATION ROWS */}
                <tbody>
                  
                  {/* Category Header: PRICING & FINANCING */}
                  <tr className="bg-red-500/10 border-t border-b border-red-500/20">
                    <td
                      colSpan={comparedVehicles.length + (comparedVehicles.length < 4 ? 2 : 1)}
                      className="py-2.5 px-4 sm:px-6 text-[11px] font-bold uppercase tracking-wider text-red-400"
                    >
                      Pricing & Financing Value
                    </td>
                  </tr>

                  {renderRow(
                    'Listed Sale Price',
                    (v) => (
                      <span className="font-bold text-white">
                        {formatINR(v.price)}{' '}
                        <span className="text-[11px] text-orange-400 font-normal">
                          ({formatINRLakh(v.price)})
                        </span>
                      </span>
                    ),
                    (v) => v.price,
                    (v) =>
                      v.price === minPrice && comparedVehicles.length > 1 ? (
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                          Lowest
                        </span>
                      ) : null
                  )}

                  {renderRow(
                    'Original Ex-Showroom',
                    (v) => (v.msrp ? formatINR(v.msrp) : '—'),
                    (v) => v.msrp || 0,
                    (v) =>
                      v.msrp && v.msrp > v.price ? (
                        <span className="text-[10px] text-neutral-400">
                          Save {formatINR((v.msrp ?? 0) - (v.price ?? 0))}
                        </span>
                      ) : null
                  )}

                  {renderRow(
                    'Est. Monthly EMI',
                    (v) => {
                      const price = v.price ?? 0;
                      const loan = price * 0.8;
                      const rate = 8.75 / 100 / 12;
                      const pmt = Math.round(
                        (loan * rate * Math.pow(1 + rate, 60)) /
                          (Math.pow(1 + rate, 60) - 1)
                      );
                      return `${formatINR(pmt)} / mo`;
                    },
                    (v) => v.price,
                    () => <span className="text-[10px] text-neutral-500">60 mo @ 8.75%</span>
                  )}

                  {renderRow('Inventory Status', (v) => <StatusBadge status={v.status} />, (v) => v.status)}

                  {/* Category Header: ENGINE & PERFORMANCE */}
                  <tr className="bg-red-500/10 border-t border-b border-red-500/20">
                    <td
                      colSpan={comparedVehicles.length + (comparedVehicles.length < 4 ? 2 : 1)}
                      className="py-2.5 px-4 sm:px-6 text-[11px] font-bold uppercase tracking-wider text-red-400"
                    >
                      Engine Performance & Powertrain
                    </td>
                  </tr>

                  {renderRow('Engine Type', (v) => v.engine, (v) => v.engine)}

                  {renderRow(
                    'Horsepower',
                    (v) => `${v.horsepower} hp`,
                    (v) => v.horsepower,
                    (v) =>
                      v.horsepower === maxHorsepower && comparedVehicles.length > 1 ? (
                        <span className="text-[10px] font-bold text-red-400 bg-red-500/15 border border-red-500/30 px-1.5 py-0.5 rounded">
                          Highest
                        </span>
                      ) : null
                  )}

                  {renderRow(
                    'Torque',
                    (v) => (v.torque ? `${v.torque} Nm` : '—'),
                    (v) => v.torque || 0
                  )}

                  {renderRow('Drivetrain', (v) => v.drivetrain, (v) => v.drivetrain)}

                  {renderRow('Transmission', (v) => v.transmission, (v) => v.transmission)}

                  {/* Category Header: MILEAGE & FUEL ECONOMY */}
                  <tr className="bg-red-500/10 border-t border-b border-red-500/20">
                    <td
                      colSpan={comparedVehicles.length + (comparedVehicles.length < 4 ? 2 : 1)}
                      className="py-2.5 px-4 sm:px-6 text-[11px] font-bold uppercase tracking-wider text-red-400"
                    >
                      Mileage & Fuel Efficiency
                    </td>
                  </tr>

                  {renderRow(
                    'Odometer Reading',
                    (v) => formatKM(v.mileage),
                    (v) => v.mileage,
                    (v) =>
                      v.mileage === minMileage && comparedVehicles.length > 1 ? (
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                          Lowest KM
                        </span>
                      ) : null
                  )}

                  {renderRow('Fuel Type', (v) => v.fuelType, (v) => v.fuelType)}

                  {renderRow(
                    'City Mileage',
                    (v) => (v.mpgCity ? `${v.mpgCity} km/l` : 'N/A'),
                    (v) => v.mpgCity || 0
                  )}

                  {renderRow(
                    'Highway Mileage',
                    (v) => (v.mpgHwy ? `${v.mpgHwy} km/l (ARAI)` : 'N/A'),
                    (v) => v.mpgHwy || 0,
                    (v) =>
                      v.mpgHwy === maxMpgHwy && comparedVehicles.length > 1 ? (
                        <span className="text-[10px] font-bold text-cyan-400 bg-cyan-500/15 border border-cyan-500/30 px-1.5 py-0.5 rounded">
                          Best ARAI
                        </span>
                      ) : null
                  )}

                  {renderRow(
                    'Combined MPG (Est.)',
                    (v) =>
                      v.mpgCity && v.mpgHwy
                        ? `${Math.round((v.mpgCity * 0.55) + (v.mpgHwy * 0.45))} mpg`
                        : 'N/A',
                    (v) => (v.mpgCity || 0) + (v.mpgHwy || 0)
                  )}

                  {/* Category Header: BODY & DIMENSIONS */}
                  <tr className="bg-red-500/10 border-t border-b border-red-500/20">
                    <td
                      colSpan={comparedVehicles.length + (comparedVehicles.length < 4 ? 2 : 1)}
                      className="py-2.5 px-4 sm:px-6 text-[11px] font-bold uppercase tracking-wider text-red-400"
                    >
                      Design & Exterior Specifications
                    </td>
                  </tr>

                  {renderRow('Body Style', (v) => v.bodyType, (v) => v.bodyType)}
                  {renderRow('Exterior Color', (v) => v.exteriorColor, (v) => v.exteriorColor)}
                  {renderRow('Interior Color', (v) => v.interiorColor, (v) => v.interiorColor)}
                  {renderRow('Stock Number', (v) => <span className="font-mono text-neutral-300">#{v.stockNumber}</span>, (v) => v.stockNumber)}
                  {renderRow('VIN', (v) => <span className="font-mono text-[11px] text-neutral-400">{v.vin}</span>, (v) => v.vin)}
                  {renderRow('Location', (v) => v.location || 'Main Showroom', (v) => v.location)}

                  {/* Category Header: FEATURES COMPARISON MATRIX */}
                  {allFeatures.length > 0 && (
                    <>
                      <tr className="bg-red-500/10 border-t border-b border-red-500/20">
                        <td
                          colSpan={comparedVehicles.length + (comparedVehicles.length < 4 ? 2 : 1)}
                          className="py-2.5 px-4 sm:px-6 text-[11px] font-bold uppercase tracking-wider text-red-400"
                        >
                          Equipment & Key Features Comparison
                        </td>
                      </tr>

                      {allFeatures.map((featureName) => {
                        const hasDiff = isRowDifferent((v) => (v.features || []).includes(featureName));
                        if (highlightDiffOnly && !hasDiff && comparedVehicles.length >= 2) {
                          return null;
                        }

                        return (
                          <tr
                            key={featureName}
                            className={`border-b border-white/5 transition-colors ${
                              hasDiff && highlightDiffOnly
                                ? 'bg-red-500/5 hover:bg-red-500/10'
                                : 'hover:bg-white/[0.02]'
                            }`}
                          >
                            <td className="py-2.5 px-4 sm:px-6 text-xs text-neutral-300 bg-[#0C0C0C]/80 sticky left-0 z-10 w-44 sm:w-56 shrink-0 backdrop-blur-md border-r border-white/5">
                              <div className="flex items-center justify-between">
                                <span className="truncate">{featureName}</span>
                                {hasDiff && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80 shrink-0 ml-1.5" />
                                )}
                              </div>
                            </td>
                            {comparedVehicles.map((vehicle) => {
                              const hasFeature = (vehicle.features || []).includes(featureName);
                              return (
                                <td
                                  key={vehicle.id}
                                  className="py-2.5 px-4 sm:px-6 min-w-[200px] sm:min-w-[240px] max-w-[280px]"
                                >
                                  {hasFeature ? (
                                    <div className="flex items-center gap-1.5 text-emerald-400 font-semibold text-xs">
                                      <div className="w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                                        <Check className="w-2.5 h-2.5" />
                                      </div>
                                      <span>Standard</span>
                                    </div>
                                  ) : (
                                    <div className="flex items-center gap-1.5 text-neutral-500 text-xs">
                                      <Minus className="w-3.5 h-3.5 text-neutral-600" />
                                      <span>Not Available</span>
                                    </div>
                                  )}
                                </td>
                              );
                            })}
                            {comparedVehicles.length < 4 && (
                              <td className="py-2.5 px-4 sm:px-6 min-w-[180px] bg-black/20" />
                            )}
                          </tr>
                        );
                      })}
                    </>
                  )}

                </tbody>
              </table>
            )}
          </div>

          {/* Modal Footer */}
          <div className="px-6 py-4 border-t border-white/10 bg-[#0E0E0E] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Yellow indicator denotes specification difference between cars</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsCompareModalOpen(false)}
                className="py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white font-semibold transition-colors"
              >
                Back to Inventory
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
