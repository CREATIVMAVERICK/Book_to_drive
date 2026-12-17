import React from 'react';
import { Vehicle } from '../../types';
import { useApp } from '../../context/AppContext';
import { Gauge, Fuel, Zap, Calendar, Car, ArrowLeftRight, Check } from 'lucide-react';
import { OptimizedImage } from '../common/OptimizedImage';
import { formatINR, formatINRLakh, formatKM } from '../../utils/formatters';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle }) => {
  const {
    setSelectedVehicle,
    setIsTestDriveModalOpen,
    setTestDriveVehicle,
    comparedVehicleIds,
    toggleCompareVehicle
  } = useApp();

  const handleBookTestDrive = (e: React.MouseEvent) => {
    e.stopPropagation();
    setTestDriveVehicle(vehicle);
    setIsTestDriveModalOpen(true);
  };

  const isAvailable = vehicle.status === 'available';
  const isNew = vehicle.year >= 2024 || vehicle.mileage < 6000;
  const isCompared = comparedVehicleIds.includes(vehicle.id);

  return (
    <div
      onClick={() => setSelectedVehicle(vehicle)}
      className={`group glass-card rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-xl cursor-pointer hover:-translate-y-1 ${
        isCompared
          ? 'border-red-500/60 ring-1 ring-red-500/40 bg-[#161616]'
          : 'hover:border-red-500/30'
      }`}
    >
      {/* Top Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-950">
        <OptimizedImage
          src={vehicle.images[0]}
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
          containerClassName="w-full h-full"
          className="group-hover:scale-105 transition-transform duration-500"
        />

        {/* Top Badges (PDF Page 10/15 style) */}
        <div className="absolute top-3 left-3 z-10">
          {isAvailable ? (
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 uppercase tracking-wider backdrop-blur-md">
              AVAILABLE
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 uppercase tracking-wider backdrop-blur-md">
              {vehicle.status.toUpperCase()}
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/20 text-red-400 border border-red-500/30 uppercase tracking-wider backdrop-blur-md">
            {isNew ? 'NEW' : 'CERTIFIED'}
          </span>
        </div>

        {/* Quick Compare Floating Button */}
        <div className="absolute bottom-2.5 right-2.5 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleCompareVehicle(vehicle);
            }}
            title={isCompared ? 'Remove from comparison' : 'Add to side-by-side comparison'}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wide flex items-center gap-1.5 transition-all shadow-md backdrop-blur-md cursor-pointer ${
              isCompared
                ? 'bg-red-600 text-white border border-red-500 shadow-red-600/40'
                : 'bg-black/70 hover:bg-black/90 text-neutral-300 hover:text-white border border-white/15'
            }`}
          >
            {isCompared ? (
              <>
                <Check className="w-3 h-3 text-white" />
                <span>Compared</span>
              </>
            ) : (
              <>
                <ArrowLeftRight className="w-3 h-3 text-red-400" />
                <span>Compare</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Card Content (PDF Page 10/15 Layout) */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <h3 className="text-sm font-bold text-white tracking-tight truncate">
              {vehicle.year} {vehicle.make}
              <div className="text-xs text-neutral-300 font-normal">{vehicle.model}</div>
            </h3>
            <div className="text-right shrink-0">
              <div className="text-sm font-black text-[#E53E3E]">
                {formatINR(vehicle.price)}
              </div>
              <div className="text-[10px] font-semibold text-neutral-400">
                {formatINRLakh(vehicle.price)}
              </div>
            </div>
          </div>

          {/* 2x2 Specs Grid */}
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 pt-3 border-t border-white/5 text-[11px] text-neutral-400">
            <div className="flex items-center gap-1.5">
              <span className="text-neutral-500 font-mono">⚡</span>
              <span>{formatKM(vehicle.mileage)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-neutral-500 font-mono">⛽</span>
              <span>{vehicle.fuelType}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-neutral-500 font-mono">⚙</span>
              <span>{vehicle.transmission}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-neutral-500 font-mono">🚗</span>
              <span>{vehicle.bodyType}</span>
            </div>
          </div>
        </div>

        {/* Quick Action Button */}
        <div className="pt-3 mt-3 border-t border-white/5 flex items-center justify-between gap-2">
          <button
            onClick={() => setSelectedVehicle(vehicle)}
            className="flex-1 py-1.5 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white text-[11px] font-semibold transition-colors"
          >
            View Details
          </button>
          {isAvailable && (
            <button
              onClick={handleBookTestDrive}
              className="py-1.5 px-3 rounded-lg bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-400 text-[11px] font-semibold transition-colors"
            >
              Test Drive
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
