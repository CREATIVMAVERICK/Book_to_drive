import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Vehicle } from '../../types';
import { StatusBadge } from '../common/Badge';
import { OptimizedImage } from '../common/OptimizedImage';
import {
  X,
  Calendar,
  Sparkles,
  Gauge,
  Fuel,
  Zap,
  ShieldCheck,
  CheckCircle2,
  IndianRupee,
  Compass,
  Layers,
  ArrowRight,
  Share2,
  PhoneCall,
  ArrowLeftRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatINR, formatINRLakh, formatKM } from '../../utils/formatters';

export const VehicleDetailModal: React.FC = () => {
  const {
    selectedVehicle,
    setSelectedVehicle,
    setIsTestDriveModalOpen,
    setTestDriveVehicle,
    setIsAiConciergeOpen,
    vehicles,
    showToast,
    comparedVehicleIds,
    toggleCompareVehicle,
    setIsCompareModalOpen
  } = useApp();

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Financing calculator state inside detail modal
  const [downPayment, setDownPayment] = useState<number>(() =>
    selectedVehicle ? Math.round(selectedVehicle.price * 0.2) : 20000
  );
  const [termMonths, setTermMonths] = useState<number>(60);
  const [interestRate, setInterestRate] = useState<number>(5.49);

  if (!selectedVehicle) return null;

  // Monthly payment calculation with zero-interest guard
  const loanAmount = Math.max(0, selectedVehicle.price - downPayment);
  const monthlyRate = interestRate > 0 ? interestRate / 100 / 12 : 0;
  const monthlyPayment =
    monthlyRate > 0
      ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) /
        (Math.pow(1 + monthlyRate, termMonths) - 1)
      : loanAmount / (termMonths || 1);

  // Related vehicles
  const relatedVehicles = vehicles
    .filter(
      (v) =>
        v.id !== selectedVehicle.id &&
        (v.bodyType === selectedVehicle.bodyType ||
          Math.abs(v.price - selectedVehicle.price) < 50000 ||
          v.make === selectedVehicle.make)
    )
    .slice(0, 3);

  const handleBookDrive = () => {
    setTestDriveVehicle(selectedVehicle);
    setIsTestDriveModalOpen(true);
  };

  const handleAskAi = () => {
    setIsAiConciergeOpen(true);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Vehicle link copied to clipboard!');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto glass-modal-backdrop flex items-start justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          className="relative w-full max-w-5xl glass-panel rounded-3xl overflow-hidden shadow-2xl my-8 text-neutral-200 flex flex-col"
        >
          {/* Top Bar Header */}
          <div className="sticky top-0 z-20 glass-header px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <StatusBadge status={selectedVehicle.status} />
              <span className="text-xs text-neutral-400 font-mono">Stock #{selectedVehicle.stockNumber}</span>
              <span className="hidden sm:inline text-white/20">|</span>
              <span className="hidden sm:inline text-xs text-neutral-400 font-mono">VIN: {selectedVehicle.vin}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleCompareVehicle(selectedVehicle)}
                className={`py-1.5 px-3 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  comparedVehicleIds.includes(selectedVehicle.id)
                    ? 'bg-red-600 text-white border-red-500 shadow-md shadow-red-600/30'
                    : 'bg-white/5 hover:bg-white/10 border-white/10 text-neutral-300 hover:text-white'
                }`}
                title={comparedVehicleIds.includes(selectedVehicle.id) ? 'Remove from comparison' : 'Add to comparison'}
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span>{comparedVehicleIds.includes(selectedVehicle.id) ? 'Compared' : 'Compare'}</span>
              </button>

              <button
                onClick={handleShare}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                title="Share Vehicle"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                id="close-vehicle-detail-btn"
                onClick={() => setSelectedVehicle(null)}
                className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 hover:text-red-400 border border-white/10 text-neutral-300 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 md:p-8 space-y-8">
            
            {/* Top Showcase: Gallery & Key Price Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Multi-photo Gallery */}
              <div className="lg:col-span-7 space-y-3">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black/60 border border-white/10 shadow-inner group">
                  <OptimizedImage
                    src={selectedVehicle.images[activeImageIndex] || selectedVehicle.images[0]}
                    alt={`${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}`}
                    containerClassName="w-full h-full"
                    priority={true}
                  />
                  
                  {/* Photo Counter */}
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md text-[11px] font-mono text-neutral-300 border border-white/10">
                    {activeImageIndex + 1} / {selectedVehicle.images.length} Photos
                  </div>
                </div>

                {/* Thumbnails Strip */}
                {selectedVehicle.images.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {selectedVehicle.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`relative w-20 h-14 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                          activeImageIndex === idx ? 'border-orange-500 scale-95 shadow-md glow-orange' : 'border-white/10 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <OptimizedImage
                          src={img}
                          alt="thumb"
                          containerClassName="w-full h-full"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Title, Pricing & Primary CTAs */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-orange-400 mb-1 tracking-wide font-mono">
                    <span>{selectedVehicle.year}</span>
                    <span>•</span>
                    <span>{selectedVehicle.bodyType}</span>
                    <span>•</span>
                    <span>{selectedVehicle.fuelType}</span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight uppercase">
                    {selectedVehicle.make} {selectedVehicle.model}
                  </h1>
                  <p className="text-sm font-medium text-neutral-400 mt-1 mb-4 font-mono">
                    {selectedVehicle.trim}
                  </p>

                  {/* Price Box */}
                  <div className="glass-card rounded-2xl p-4 mb-6 shadow-md border-white/10">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <div className="text-[10px] text-neutral-400 uppercase tracking-widest font-semibold font-mono">
                          BookToDrive Verified Price
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-black text-white font-mono tracking-tight">
                            {formatINR(selectedVehicle.price)}
                          </span>
                          <span className="text-sm font-bold text-orange-400 font-mono">
                            ({formatINRLakh(selectedVehicle.price)})
                          </span>
                        </div>
                      </div>
                      {selectedVehicle.msrp && (
                        <div className="text-right">
                          <div className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono">New Car Ex-Showroom</div>
                          <div className="text-sm text-neutral-400 line-through font-mono">
                            {formatINR(selectedVehicle.msrp)}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-neutral-300 font-mono">
                      <span>Estimated Monthly EMI</span>
                      <span className="font-bold text-orange-400 font-mono">
                        {formatINR(Math.round(monthlyPayment))} / mo*
                      </span>
                    </div>
                  </div>
                </div>

                {/* Primary Action Buttons */}
                <div className="space-y-3">
                  {selectedVehicle.status === 'available' ? (
                    <button
                      onClick={handleBookDrive}
                      className="w-full py-3.5 px-4 rounded-xl accent-gradient hover:opacity-95 text-white font-bold text-sm uppercase tracking-wider shadow-xl shadow-red-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer glow-red"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book VIP Test Drive</span>
                    </button>
                  ) : (
                    <div className="w-full py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-center text-xs font-semibold text-neutral-400 font-mono">
                      Vehicle currently {selectedVehicle.status.toUpperCase()} — Join Waiting List
                    </div>
                  )}

                  <button
                    onClick={() => toggleCompareVehicle(selectedVehicle)}
                    className={`w-full py-2.5 px-4 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      comparedVehicleIds.includes(selectedVehicle.id)
                        ? 'bg-red-500/20 text-red-300 border-red-500/50 hover:bg-red-500/30'
                        : 'bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border-white/10'
                    }`}
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5 text-red-400" />
                    <span>{comparedVehicleIds.includes(selectedVehicle.id) ? 'Remove from Comparison' : 'Add to Side-by-Side Comparison'}</span>
                  </button>

                  {comparedVehicleIds.length >= 2 && (
                    <button
                      onClick={() => {
                        setSelectedVehicle(null);
                        setIsCompareModalOpen(true);
                      }}
                      className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-red-600/25"
                    >
                      <ArrowLeftRight className="w-3.5 h-3.5" />
                      <span>Compare {comparedVehicleIds.length} Vehicles Side-by-Side</span>
                    </button>
                  )}

                  <button
                    onClick={handleAskAi}
                    className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-200 hover:text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-orange-400" />
                    <span>Ask AI About This {selectedVehicle.model}</span>
                  </button>
                </div>

              </div>

            </div>

            {/* Vehicle Technical Specifications Matrix */}
            <div>
              <h3 className="text-base font-black text-white uppercase tracking-wider mb-4 flex items-center gap-2 font-mono">
                <Gauge className="w-4 h-4 text-orange-400" />
                <span>Technical Specifications & Performance</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                <div className="glass-card rounded-xl p-3.5">
                  <div className="text-[10px] text-neutral-400 uppercase font-semibold font-mono">Engine / Powertrain</div>
                  <div className="text-xs font-bold text-white mt-1 line-clamp-1">{selectedVehicle.engine}</div>
                </div>

                <div className="glass-card rounded-xl p-3.5">
                  <div className="text-[10px] text-neutral-400 uppercase font-semibold font-mono">Horsepower & Torque</div>
                  <div className="text-xs font-bold text-white mt-1 font-mono">
                    {selectedVehicle.horsepower} HP {selectedVehicle.torque ? `• ${selectedVehicle.torque} lb-ft` : ''}
                  </div>
                </div>

                <div className="glass-card rounded-xl p-3.5">
                  <div className="text-[10px] text-neutral-400 uppercase font-semibold font-mono">Transmission</div>
                  <div className="text-xs font-bold text-white mt-1">{selectedVehicle.transmission}</div>
                </div>

                <div className="glass-card rounded-xl p-3.5">
                  <div className="text-[10px] text-neutral-400 uppercase font-semibold font-mono">Drivetrain</div>
                  <div className="text-xs font-bold text-white mt-1">{selectedVehicle.drivetrain}</div>
                </div>

                <div className="glass-card rounded-xl p-3.5">
                  <div className="text-[10px] text-neutral-400 uppercase font-semibold font-mono">Odometer / Certified Run</div>
                  <div className="text-xs font-bold text-white mt-1 font-mono">
                    {formatKM(selectedVehicle.mileage)}
                  </div>
                </div>

                <div className="glass-card rounded-xl p-3.5">
                  <div className="text-[10px] text-neutral-400 uppercase font-semibold font-mono">Fuel Economy / Efficiency</div>
                  <div className="text-xs font-bold text-white mt-1 font-mono">
                    {selectedVehicle.fuelType === 'Electric'
                      ? '420 km range on full charge'
                      : `${selectedVehicle.mpgCity} km/l City • ${selectedVehicle.mpgHwy} km/l Hwy (ARAI)`}
                  </div>
                </div>

                <div className="glass-card rounded-xl p-3.5">
                  <div className="text-[10px] text-neutral-400 uppercase font-semibold font-mono">Exterior Color</div>
                  <div className="text-xs font-bold text-white mt-1 line-clamp-1">{selectedVehicle.exteriorColor}</div>
                </div>

                <div className="glass-card rounded-xl p-3.5">
                  <div className="text-[10px] text-neutral-400 uppercase font-semibold font-mono">Interior Upholstery</div>
                  <div className="text-xs font-bold text-white mt-1 line-clamp-1">{selectedVehicle.interiorColor}</div>
                </div>
              </div>
            </div>

            {/* Features & Description */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Description */}
              <div className="glass-card rounded-2xl p-5">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 font-mono">
                  Vehicle Overview
                </h4>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {selectedVehicle.description}
                </p>
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-2 text-xs text-emerald-400 font-mono">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Certified Clean Title & Full Inspection Pass</span>
                </div>
              </div>

              {/* Equipment & Packages */}
              <div className="glass-card rounded-2xl p-5">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 font-mono">
                  Key Packages & Options
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedVehicle.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-neutral-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Interactive Live Finance Estimator */}
            <div id="financing-section" className="glass-card rounded-2xl p-6 shadow-xl border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <div>
                  <h3 className="text-base font-bold text-white uppercase tracking-wider flex items-center gap-2 font-mono">
                    <span className="text-emerald-400 font-bold">₹</span>
                    <span>Smart EMI & Auto Loan Estimator</span>
                  </h3>
                  <p className="text-xs text-neutral-400 mt-0.5 font-mono">
                    Tie-ups with SBI, HDFC Bank, ICICI & Kotak Prime with competitive interest rates.
                  </p>
                </div>

                <div className="text-right">
                  <div className="text-xs text-neutral-400 font-mono">Estimated Monthly EMI</div>
                  <div className="text-2xl font-black text-emerald-400 font-mono">
                    {formatINR(Math.round(monthlyPayment))}
                    <span className="text-xs text-neutral-400 font-normal"> / mo*</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                {/* Down Payment Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-neutral-400 font-medium">Down Payment</span>
                    <span className="font-mono text-white font-bold">{formatINR(downPayment)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={selectedVehicle.price}
                    step="10000"
                    value={downPayment}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-neutral-500 mt-1 font-mono">
                    <span>₹0 (Zero Down)</span>
                    <span>50%</span>
                    <span>100% (Full Cash)</span>
                  </div>
                </div>

                {/* Term Select */}
                <div>
                  <label className="block text-neutral-400 font-medium mb-2">Loan Term</label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[36, 48, 60, 72].map((t) => (
                      <button
                        key={t}
                        onClick={() => setTermMonths(t)}
                        className={`py-2 rounded-lg font-mono font-bold transition-all cursor-pointer ${
                          termMonths === t
                            ? 'accent-gradient text-white shadow-md'
                            : 'bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300'
                        }`}
                      >
                        {t} mo
                      </button>
                    ))}
                  </div>
                </div>

                {/* APR Interest Rate */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-neutral-400 font-medium">Estimated APR</span>
                    <span className="font-mono text-white font-bold">{interestRate}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="12"
                    step="0.25"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-neutral-500 mt-1 font-mono">
                    <span>0% (Promo)</span>
                    <span>5.49% (Prime)</span>
                    <span>12%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* "You May Also Like" Related Vehicles */}
            {relatedVehicles.length > 0 && (
              <div className="pt-4 border-t border-white/5">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-mono">
                  You May Also Like
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {relatedVehicles.map((rel) => (
                    <div
                      key={rel.id}
                      onClick={() => {
                        setSelectedVehicle(rel);
                        setActiveImageIndex(0);
                      }}
                      className="glass-card hover:glass-card-hover rounded-xl p-3 flex gap-3 cursor-pointer transition-all hover:border-red-500/40"
                    >
                      <OptimizedImage
                        src={rel.images[0]}
                        alt={rel.model}
                        containerClassName="w-20 h-16 rounded-lg shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] text-orange-400 font-bold font-mono">{rel.year} {rel.make}</div>
                        <div className="text-xs font-bold text-white truncate">{rel.model}</div>
                        <div className="text-xs font-mono text-neutral-300 mt-1">{formatINRLakh(rel.price)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Footer Action */}
          <div className="glass-header border-t border-b-0 px-6 py-4 flex items-center justify-between text-xs text-neutral-400 font-mono">
            <span>Showroom Location: {selectedVehicle.location}</span>
            <button
              onClick={() => setSelectedVehicle(null)}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold uppercase tracking-wider cursor-pointer"
            >
              Close Window
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
