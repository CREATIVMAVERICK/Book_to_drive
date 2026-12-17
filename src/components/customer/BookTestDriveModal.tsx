import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Vehicle } from '../../types';
import {
  X,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Car,
  FileText,
  Sparkles,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { formatINR, formatINRLakh } from '../../utils/formatters';

export const BookTestDriveModal: React.FC = () => {
  const {
    isTestDriveModalOpen,
    setIsTestDriveModalOpen,
    testDriveVehicle,
    setTestDriveVehicle,
    vehicles,
    bookTestDrive,
    authUser
  } = useApp();

  const [step, setStep] = useState<number>(1);
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>('');

  // Form State
  const [date, setDate] = useState<string>('');
  const [timeSlot, setTimeSlot] = useState<string>('10:30 AM');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [licenseNumber, setLicenseNumber] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [confirmedBookingId, setConfirmedBookingId] = useState<string>('');

  // Time Slots
  const availableSlots = [
    '09:30 AM',
    '10:30 AM',
    '11:30 AM',
    '01:00 PM',
    '02:30 PM',
    '03:45 PM',
    '05:00 PM'
  ];

  // Set default vehicle and tomorrow's date
  useEffect(() => {
    if (isTestDriveModalOpen) {
      if (testDriveVehicle) {
        setSelectedVehicleId(testDriveVehicle.id);
      } else if (vehicles.length > 0) {
        const avail = vehicles.find((v) => v.status === 'available') || vehicles[0];
        setSelectedVehicleId(avail.id);
      }

      // Default tomorrow
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setDate(tomorrow.toISOString().split('T')[0]);
      if (authUser) {
        if (!name && authUser.name) setName(authUser.name);
        if (!email && authUser.email) setEmail(authUser.email);
        if (!phone && authUser.phone) setPhone(authUser.phone);
      }
      setStep(1);
    }
  }, [isTestDriveModalOpen, testDriveVehicle, vehicles, authUser]);

  if (!isTestDriveModalOpen) return null;

  const currentSelectedCar = vehicles.find((v) => v.id === selectedVehicleId) || vehicles[0];

  // Minimum date today
  const todayStr = new Date().toISOString().split('T')[0];

  const handleCompleteBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date) return;

    setIsSubmitting(true);
    try {
      const booked = await bookTestDrive({
        vehicleId: currentSelectedCar.id,
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        date: date,
        timeSlot: timeSlot,
        licenseNumber: licenseNumber,
        notes: notes
      });

      setConfirmedBookingId(booked.id);
      setStep(5); // Confirmation screen

      // Trigger Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#EF4444', '#F97316', '#F59E0B', '#FFFFFF']
        });
      } catch {}
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsTestDriveModalOpen(false);
    setStep(1);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto glass-modal-backdrop flex items-center justify-center p-3 sm:p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative z-50 w-full max-w-2xl bg-[#121212] border border-white/15 rounded-3xl overflow-hidden shadow-2xl shadow-black/95 flex flex-col my-6"
        >
          {/* Header */}
          <div className="bg-[#181818] border-b border-white/10 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl accent-gradient flex items-center justify-center text-white shadow-md">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-black text-white text-base tracking-tight uppercase font-mono">VIP Test Drive Experience</h2>
                <p className="text-xs text-neutral-400">Step {step} of 4 • Reserved Showroom Prep</p>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Indicator */}
          {step < 5 && (
            <div className="w-full bg-white/5 h-1.5 flex">
              <div
                className="accent-gradient h-full transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              ></div>
            </div>
          )}

          {/* Step Contents */}
          <div className="p-6 sm:p-8">
            
            {/* Step 1: Vehicle Selection */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-black text-white mb-1 uppercase font-mono">Select Vehicle</h3>
                  <p className="text-xs text-neutral-400">
                    Choose the exact model from our verified inventory you'd like conditioned for your private road test.
                  </p>
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-neutral-300 font-mono">Choose from Inventory</label>
                  <select
                    value={selectedVehicleId}
                    onChange={(e) => {
                      setSelectedVehicleId(e.target.value);
                      const found = vehicles.find((v) => v.id === e.target.value);
                      if (found) setTestDriveVehicle(found);
                    }}
                    className="w-full glass-input rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-orange-500 font-mono"
                  >
                    {vehicles.map((v) => (
                      <option key={v.id} value={v.id} disabled={v.status === 'sold'} className="bg-[#121212] text-white">
                        {v.year} {v.make} {v.model} ({v.trim}) — {formatINRLakh(v.price)}{' '}
                        {v.status !== 'available' ? `[${v.status.toUpperCase()}]` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Selected Car Showcase Card */}
                {currentSelectedCar && (
                  <div className="glass-card rounded-2xl p-4 flex gap-4 items-center">
                    <img
                      src={currentSelectedCar.images[0]}
                      alt={currentSelectedCar.model}
                      className="w-28 h-20 object-cover rounded-xl bg-black"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-orange-400 font-bold font-mono">
                        {currentSelectedCar.year} {currentSelectedCar.make}
                      </div>
                      <div className="text-base font-bold text-white truncate uppercase">{currentSelectedCar.model}</div>
                      <div className="text-xs text-neutral-400 mt-0.5 font-mono">
                        {currentSelectedCar.horsepower} HP • {currentSelectedCar.transmission}
                      </div>
                      <div className="text-xs font-mono font-bold text-white mt-1">
                        {formatINR(currentSelectedCar.price)}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-end pt-4 border-t border-white/5">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-2.5 accent-gradient hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center gap-2 cursor-pointer shadow-md glow-orange"
                  >
                    <span>Continue to Schedule</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Date & Time Slot Selection */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-black text-white mb-1 uppercase font-mono">Choose Date & Time Slot</h3>
                  <p className="text-xs text-neutral-400">
                    Appointments include a 45-minute highway and dynamic handling session with an advisor.
                  </p>
                </div>

                {/* Date Picker */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-2 font-mono">Preferred Date</label>
                  <input
                    type="date"
                    min={todayStr}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full glass-input rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-orange-500 font-mono"
                  />
                </div>

                {/* Time Slots */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-2 flex items-center gap-1.5 font-mono">
                    <Clock className="w-3.5 h-3.5 text-orange-400" />
                    <span>Available VIP Time Slots</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {availableSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`py-3 px-3 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border ${
                          timeSlot === slot
                            ? 'accent-gradient text-white border-orange-400 shadow-md glow-orange'
                            : 'glass-card hover:glass-card-hover text-neutral-300 border-white/10'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between pt-4 border-t border-white/5">
                  <button
                    onClick={() => setStep(1)}
                    className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 font-semibold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="px-6 py-2.5 accent-gradient hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center gap-2 cursor-pointer shadow-md glow-orange"
                  >
                    <span>Continue to Driver Details</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Customer Information */}
            {step === 3 && (
              <form onSubmit={() => setStep(4)} className="space-y-4">
                <div>
                  <h3 className="text-lg font-black text-white mb-1 uppercase font-mono">Driver Information</h3>
                  <p className="text-xs text-neutral-400">
                    Your details will be pre-registered with our guest concierge upon arrival.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-neutral-300 font-medium mb-1">Full Legal Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jordan Mitchell"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full glass-input rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-300 font-medium mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="jordan@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full glass-input rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-300 font-medium mb-1">Mobile Phone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="(555) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full glass-input rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-300 font-medium mb-1">Driver License # (Optional)</label>
                    <input
                      type="text"
                      placeholder="DL-XXXXXXXX"
                      value={licenseNumber}
                      onChange={(e) => setLicenseNumber(e.target.value)}
                      className="w-full glass-input rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-neutral-300 font-medium mb-1 font-mono">
                    Special Requests / Preferred Route
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Focus on highway acceleration and noise isolation..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full glass-input rounded-xl px-3.5 py-2.5 text-white text-xs outline-none focus:border-orange-500"
                  />
                </div>

                <div className="flex justify-between pt-4 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 font-semibold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    disabled={!name || !email || !phone}
                    onClick={() => setStep(4)}
                    className={`px-6 py-2.5 font-bold text-xs uppercase tracking-wider rounded-xl flex items-center gap-2 cursor-pointer shadow-md ${
                      name && email && phone
                        ? 'accent-gradient text-white glow-orange'
                        : 'bg-white/5 border border-white/10 text-neutral-500 cursor-not-allowed'
                    }`}
                  >
                    <span>Review Booking</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* Step 4: Summary & Final Confirmation */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-black text-white mb-1 uppercase font-mono">Review & Confirm Appointment</h3>
                  <p className="text-xs text-neutral-400">
                    Please verify your vehicle and appointment window before final reservation.
                  </p>
                </div>

                <div className="glass-card rounded-2xl p-5 space-y-4 text-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="text-neutral-400">Vehicle</span>
                    <span className="font-bold text-white uppercase">
                      {currentSelectedCar.year} {currentSelectedCar.make} {currentSelectedCar.model}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="text-neutral-400">Date & Time</span>
                    <span className="font-bold text-orange-400 font-mono">
                      {date} at {timeSlot}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="text-neutral-400">Driver</span>
                    <span className="font-bold text-white">
                      {name} ({phone})
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-neutral-400">Location</span>
                    <span className="font-medium text-neutral-300 font-mono">
                      BookToDrive Showroom (450 Prestige Way, Silicon Valley, CA)
                    </span>
                  </div>
                </div>

                <div className="flex justify-between pt-4 border-t border-white/5">
                  <button
                    onClick={() => setStep(3)}
                    className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 font-semibold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    onClick={handleCompleteBooking}
                    disabled={isSubmitting}
                    className="px-7 py-3 accent-gradient hover:opacity-90 text-white font-black text-xs uppercase tracking-wider rounded-xl flex items-center gap-2 shadow-xl shadow-red-600/30 cursor-pointer glow-red"
                  >
                    {isSubmitting ? (
                      <span>Confirming Slot...</span>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Confirm VIP Reservation</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Step 5: Confirmed Celebration */}
            {step === 5 && (
              <div className="text-center py-6 space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="text-2xl font-black text-white uppercase font-mono">VIP Test Drive Confirmed!</h3>
                  <p className="text-xs text-neutral-400 mt-2 max-w-md mx-auto">
                    We have reserved your slot. A dedicated specialist will have the{' '}
                    <strong className="text-white">
                      {currentSelectedCar.year} {currentSelectedCar.make} {currentSelectedCar.model}
                    </strong>{' '}
                    valet-conditioned for your arrival.
                  </p>
                </div>

                <div className="glass-card rounded-2xl p-5 max-w-md mx-auto text-left text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Confirmation ID</span>
                    <span className="font-mono text-orange-400 font-bold">{confirmedBookingId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Scheduled Time</span>
                    <span className="text-white font-medium font-mono">
                      {date} @ {timeSlot}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Confirmation Email</span>
                    <span className="text-neutral-300 font-mono">{email}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleClose}
                    className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold uppercase tracking-wider text-xs rounded-xl cursor-pointer"
                  >
                    Done & Return to Showroom
                  </button>
                </div>
              </div>
            )}

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
