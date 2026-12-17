import React from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowLeftRight, X, Trash2, Plus, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { OptimizedImage } from '../common/OptimizedImage';
import { formatINRLakh } from '../../utils/formatters';

export const CompareFloatingBar: React.FC = () => {
  const {
    vehicles,
    comparedVehicleIds,
    removeVehicleFromCompare,
    clearComparedVehicles,
    setIsCompareModalOpen
  } = useApp();

  if (comparedVehicleIds.length === 0) return null;

  const comparedVehicles = comparedVehicleIds
    .map((id) => vehicles.find((v) => v.id === id))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  const canCompare = comparedVehicles.length >= 2;
  const remainingSlots = Math.max(0, 4 - comparedVehicles.length);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="fixed bottom-4 sm:bottom-6 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none"
      >
        <div className="max-w-4xl mx-auto pointer-events-auto">
          <div className="glass-panel border border-white/15 rounded-2xl p-3 sm:p-4 shadow-2xl backdrop-blur-2xl bg-[#0F0F0F]/90 text-white flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 ring-1 ring-white/10">
            
            {/* Left: Selected vehicle thumbnails */}
            <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              <div className="flex items-center gap-1.5 shrink-0 pr-1 border-r border-white/10 mr-1 hidden md:flex">
                <div className="w-8 h-8 rounded-xl bg-red-500/10 border border-red-500/25 flex items-center justify-center text-red-400">
                  <ArrowLeftRight className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-white tracking-wide uppercase">Compare</div>
                  <div className="text-[10px] text-neutral-400">{comparedVehicles.length}/4 Selected</div>
                </div>
              </div>

              {/* Vehicle Items */}
              {comparedVehicles.map((car) => (
                <div
                  key={car.id}
                  className="group relative flex items-center gap-2 bg-[#1A1A1A] border border-white/10 hover:border-red-500/40 rounded-xl p-1.5 pr-2.5 shrink-0 transition-colors"
                >
                  <div className="w-10 h-7 rounded-lg overflow-hidden bg-black/60 shrink-0">
                    <OptimizedImage
                      src={car.images[0]}
                      alt={`${car.make} ${car.model}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <div className="text-[11px] font-bold text-white leading-tight max-w-[110px] truncate">
                      {car.year} {car.make}
                    </div>
                    <div className="text-[10px] text-red-400 font-medium font-mono">
                      {formatINRLakh(car.price)}
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeVehicleFromCompare(car.id);
                    }}
                    title="Remove from comparison"
                    className="ml-1 w-4 h-4 rounded-full bg-white/10 hover:bg-red-500 hover:text-white text-neutral-400 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                </div>
              ))}

              {/* Ghost slots for empty spots up to 4 */}
              {remainingSlots > 0 && (
                <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-dashed border-white/15 text-[10px] text-neutral-400 shrink-0 select-none">
                  <Plus className="w-3 h-3 text-neutral-400" />
                  <span>Add {remainingSlots} more</span>
                </div>
              )}
            </div>

            {/* Right: Actions */}
            <div className="flex items-center justify-between sm:justify-end gap-2.5 w-full sm:w-auto shrink-0 border-t sm:border-t-0 pt-2 sm:pt-0 border-white/10">
              <button
                onClick={clearComparedVehicles}
                className="py-2 px-3 rounded-xl text-neutral-400 hover:text-white hover:bg-white/5 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Clear</span>
              </button>

              <button
                onClick={() => setIsCompareModalOpen(true)}
                disabled={!canCompare}
                className={`py-2 px-4 sm:px-5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-lg ${
                  canCompare
                    ? 'bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-600 text-white shadow-red-600/30'
                    : 'bg-white/10 text-neutral-400 cursor-not-allowed border border-white/5'
                }`}
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span>
                  {canCompare
                    ? `Compare ${comparedVehicles.length} Cars`
                    : 'Select 1 More Car'}
                </span>
              </button>
            </div>

          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
