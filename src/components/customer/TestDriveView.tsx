import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar,
  Clock,
  Car,
  User,
  Mail,
  Phone,
  FileText,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Fuel,
  Gauge,
  MapPin,
  Building2,
  Home,
  Share2,
  Compass,
  Zap,
  Check
} from 'lucide-react';
import { LiveAnimatedRoad } from '../common/LiveAnimatedRoad';
import { formatINRLakh, formatKM } from '../../utils/formatters';
import confetti from 'canvas-confetti';

export const TestDriveView: React.FC = () => {
  const { vehicles, bookTestDrive, showToast, setCustomerTab, authUser } = useApp();

  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(vehicles[0]?.id || '');
  const [driveLocation, setDriveLocation] = useState<'showroom' | 'doorstep'>('showroom');
  const [doorstepAddress, setDoorstepAddress] = useState('');
  const [name, setName] = useState(authUser?.name || '');
  const [phone, setPhone] = useState(authUser?.phone || '');
  const [email, setEmail] = useState(authUser?.email || '');

  // Default to tomorrow's date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const defaultDateStr = tomorrow.toISOString().split('T')[0];
  const [date, setDate] = useState(defaultDateStr);

  const timeSlots = [
    '10:00 AM',
    '11:30 AM',
    '01:00 PM',
    '02:30 PM',
    '04:00 PM',
    '05:30 PM',
    '07:00 PM'
  ];
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('11:30 AM');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [confirmedBookingId, setConfirmedBookingId] = useState<string>('');

  // Update selected vehicle if list changes or initial load
  useEffect(() => {
    if (vehicles.length > 0 && !selectedVehicleId) {
      const avail = vehicles.find((v) => v.status === 'available') || vehicles[0];
      setSelectedVehicleId(avail.id);
    }
  }, [vehicles, selectedVehicleId]);

  // Autofill user details if auth state updates
  useEffect(() => {
    if (authUser) {
      if (!name && authUser.name) setName(authUser.name);
      if (!email && authUser.email) setEmail(authUser.email);
      if (!phone && authUser.phone) setPhone(authUser.phone);
    }
  }, [authUser]);

  const selectedVehicle = vehicles.find((v) => v.id === selectedVehicleId) || vehicles[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim() || !selectedVehicleId) {
      showToast('Please fill in your name, phone, and email to proceed.', 'error');
      return;
    }

    try {
      setIsSubmitting(true);
      const vehicle = vehicles.find((v) => v.id === selectedVehicleId);
      const locationNote = driveLocation === 'doorstep'
        ? `[Doorstep Delivery: ${doorstepAddress || 'Customer Address'}]`
        : '[Dealership Flagship Showroom - Gurugram]';

      const fullNotes = [
        locationNote,
        licenseNumber ? `DL No: ${licenseNumber}` : '',
        notes ? `Notes: ${notes}` : '',
        vehicle ? `Vehicle: ${vehicle.year} ${vehicle.make} ${vehicle.model} (${vehicle.trim || ''})` : ''
      ].filter(Boolean).join(' | ');

      const booking = await bookTestDrive({
        vehicleId: selectedVehicleId,
        customerName: name.trim(),
        customerEmail: email.trim(),
        customerPhone: phone.trim(),
        date,
        timeSlot: selectedTimeSlot,
        licenseNumber: licenseNumber.trim(),
        notes: fullNotes
      });

      setConfirmedBookingId(booking.id || `BTD-${Math.floor(100000 + Math.random() * 900000)}`);
      setSubmittedSuccess(true);
      showToast('Test drive scheduled successfully! Confirmation sent to your email & WhatsApp.', 'success');

      // Trigger Confetti Celebration
      try {
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.6 },
          colors: ['#EF4444', '#F97316', '#DC2626', '#FFFFFF']
        });
      } catch {}
    } catch {
      showToast('Failed to schedule appointment. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <div className="relative isolate w-full bg-[#080808] road-perspective-bg py-12 sm:py-16 px-4 sm:px-6 lg:px-8 min-h-screen flex flex-col justify-center items-center overflow-hidden">
      {/* 3D Animated Road Background Flow */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden" aria-hidden="true">
        <div className="w-full h-full min-h-[900px]">
          <LiveAnimatedRoad variant="hero" speed="cruising" className="w-full h-full" opacity={0.75} />
        </div>
        {/* Subtle top horizon ambient fade */}
        <div className="absolute top-0 inset-x-0 h-36 bg-gradient-to-b from-[#080808] via-[#080808]/40 to-transparent pointer-events-none" />
        {/* Subtle bottom fade */}
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#080808] via-[#080808]/70 to-transparent pointer-events-none" />
      </div>

      {/* Main Foreground Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/15 border border-red-500/30 text-red-400 text-[11px] font-bold tracking-wider uppercase mb-3 shadow-lg shadow-red-950/40 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-red-400" />
            <span>VIP Experience Program</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3 drop-shadow-lg uppercase">
            Book a <span className="text-[#EF4444]">Test Drive</span>
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 max-w-lg mx-auto">
            Experience peak performance firsthand. Choose your car, select doorstep or showroom test drive, and cruise with zero purchase obligation.
          </p>
        </div>

        {submittedSuccess ? (
          /* Confirmation Ticket Card */
          <div className="w-full max-w-2xl bg-[#0E0E0E]/95 backdrop-blur-2xl rounded-3xl p-8 sm:p-10 border border-white/15 shadow-[0_0_80px_rgba(0,0,0,0.9)] text-center relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-red-600/15 blur-3xl rounded-full pointer-events-none" />
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-emerald-950/40">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            
            <span className="text-[11px] font-bold tracking-widest uppercase text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              Booking Confirmed
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-3 mb-2">
              You're Ready to Drive!
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto mb-6">
              Thank you, <span className="text-white font-semibold">{name}</span>. We have locked in your VIP slot. Our customer concierge will reach out to confirm your vehicle prep.
            </p>

            {/* Ticket Details Panel */}
            <div className="bg-[#141414] rounded-2xl p-5 border border-white/10 text-left space-y-3 mb-6">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
                <span className="text-neutral-400">Booking Reference</span>
                <span className="font-mono font-bold text-red-400 tracking-wider">{confirmedBookingId}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-neutral-400">Vehicle</span>
                <span className="text-white font-medium">
                  {selectedVehicle?.year} {selectedVehicle?.make} {selectedVehicle?.model} {selectedVehicle?.trim || ''}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-neutral-400">Date & Slot</span>
                <span className="text-white font-medium">{date} at {selectedTimeSlot}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-neutral-400">Location</span>
                <span className="text-white font-medium">
                  {driveLocation === 'doorstep' ? `Doorstep (${doorstepAddress || 'Provided Address'})` : 'Gurugram Flagship Showroom'}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-neutral-400">Contact Details</span>
                <span className="text-white font-medium">{phone} | {email}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => {
                  setSubmittedSuccess(false);
                  setDoorstepAddress('');
                  setLicenseNumber('');
                  setNotes('');
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold cursor-pointer transition-colors"
              >
                Book Another Drive
              </button>
              <button
                onClick={() => setCustomerTab('inventory')}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#E53E3E] hover:bg-red-600 text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition-all shadow-lg shadow-red-900/40"
              >
                Explore Full Inventory
              </button>
            </div>
          </div>
        ) : (
          /* Two-Column Cockpit Layout: Left = Selected Car Showcase & Guarantees, Right = Booking Form */
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN (5 Cols): Live Vehicle Showcase & VIP Guarantees */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Selected Car Showcase Card */}
              {selectedVehicle && (
                <div className="bg-[#0E0E0E]/95 backdrop-blur-2xl rounded-3xl p-6 border border-white/15 shadow-2xl relative overflow-hidden group">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-bold uppercase tracking-wider">
                      <Zap className="w-3 h-3" />
                      <span>Ready For Test Drive</span>
                    </span>
                    <span className="text-xs font-bold text-white">
                      {formatINRLakh(selectedVehicle.price)}
                    </span>
                  </div>

                  {/* Vehicle Image */}
                  <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-[#181818] mb-4 border border-white/5">
                    <img
                      src={selectedVehicle.images?.[0] || '/BTD_vid_poster.jpg'}
                      alt={`${selectedVehicle.make} ${selectedVehicle.model}`}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                      <span className="font-bold drop-shadow">
                        {selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}
                      </span>
                      <span className="text-[10px] bg-black/60 px-2 py-0.5 rounded backdrop-blur">
                        {selectedVehicle.trim || selectedVehicle.bodyType}
                      </span>
                    </div>
                  </div>

                  {/* Vehicle Specs Grid */}
                  <div className="grid grid-cols-3 gap-2 text-center text-xs mb-4">
                    <div className="bg-[#161616] rounded-xl p-2.5 border border-white/5">
                      <Fuel className="w-3.5 h-3.5 text-neutral-400 mx-auto mb-1" />
                      <div className="text-[10px] text-neutral-400">Fuel</div>
                      <div className="font-semibold text-white truncate">{selectedVehicle.fuelType}</div>
                    </div>
                    <div className="bg-[#161616] rounded-xl p-2.5 border border-white/5">
                      <Gauge className="w-3.5 h-3.5 text-neutral-400 mx-auto mb-1" />
                      <div className="text-[10px] text-neutral-400">Mileage</div>
                      <div className="font-semibold text-white">{formatKM(selectedVehicle.mileage)}</div>
                    </div>
                    <div className="bg-[#161616] rounded-xl p-2.5 border border-white/5">
                      <Car className="w-3.5 h-3.5 text-neutral-400 mx-auto mb-1" />
                      <div className="text-[10px] text-neutral-400">Gearbox</div>
                      <div className="font-semibold text-white truncate">{selectedVehicle.transmission}</div>
                    </div>
                  </div>

                  {/* Quick Switch Car Pills */}
                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                      Quick Switch Vehicle
                    </label>
                    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                      {vehicles.slice(0, 5).map((v) => (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setSelectedVehicleId(v.id)}
                          className={`px-3 py-1.5 rounded-xl text-[11px] font-medium shrink-0 cursor-pointer transition-all border ${
                            selectedVehicleId === v.id
                              ? 'bg-red-500/20 text-red-300 border-red-500/40 shadow-sm'
                              : 'bg-[#181818] text-neutral-300 border-white/5 hover:border-white/20'
                          }`}
                        >
                          {v.make} {v.model}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* VIP Guarantees */}
              <div className="bg-[#0E0E0E]/95 backdrop-blur-2xl rounded-3xl p-6 border border-white/15 shadow-xl space-y-3.5 text-left">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                  The BookToDrive Guarantee
                </h3>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">140-Point Pre-Drive Check</div>
                    <div className="text-[11px] text-neutral-400">Every car is sanitized, fueled, and road-tested prior to handover.</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">45-Minute Pure Cruise</div>
                    <div className="text-[11px] text-neutral-400">Ample time to test real-world highway speed, suspension, and parking ease.</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">Zero Pressure Guarantee</div>
                    <div className="text-[11px] text-neutral-400">No pushy sales calls. Drive, evaluate, and decide on your terms.</div>
                  </div>
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN (7 Cols): Cockpit Booking Form */}
            <div className="lg:col-span-7 bg-[#0E0E0E]/95 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/15 shadow-[0_0_60px_rgba(0,0,0,0.85)] ring-1 ring-white/10 text-left">
              
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Reserve Your Driving Slot
                  </h2>
                  <p className="text-xs text-neutral-400">
                    Select your preferred venue and appointment time
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center">
                  <Compass className="w-5 h-5" />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* 1. Drive Location Toggle */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-2">
                    Test Drive Location
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setDriveLocation('showroom')}
                      className={`p-3 rounded-xl border text-left flex items-center gap-3 cursor-pointer transition-all ${
                        driveLocation === 'showroom'
                          ? 'bg-red-500/15 border-red-500/50 text-white ring-1 ring-red-500/30'
                          : 'bg-[#181818] border-white/10 text-neutral-400 hover:border-white/20'
                      }`}
                    >
                      <Building2 className={`w-4 h-4 shrink-0 ${driveLocation === 'showroom' ? 'text-red-400' : 'text-neutral-500'}`} />
                      <div>
                        <div className="text-xs font-bold">Dealership Hub</div>
                        <div className="text-[10px] text-neutral-400">Sector 29, Gurugram</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDriveLocation('doorstep')}
                      className={`p-3 rounded-xl border text-left flex items-center gap-3 cursor-pointer transition-all ${
                        driveLocation === 'doorstep'
                          ? 'bg-red-500/15 border-red-500/50 text-white ring-1 ring-red-500/30'
                          : 'bg-[#181818] border-white/10 text-neutral-400 hover:border-white/20'
                      }`}
                    >
                      <Home className={`w-4 h-4 shrink-0 ${driveLocation === 'doorstep' ? 'text-red-400' : 'text-neutral-500'}`} />
                      <div>
                        <div className="text-xs font-bold">Doorstep Delivery</div>
                        <div className="text-[10px] text-neutral-400">Home or Office</div>
                      </div>
                    </button>
                  </div>

                  {driveLocation === 'doorstep' && (
                    <div className="mt-3">
                      <input
                        type="text"
                        placeholder="Enter your street address in Delhi NCR / Gurugram..."
                        value={doorstepAddress}
                        onChange={(e) => setDoorstepAddress(e.target.value)}
                        className="w-full bg-[#1A1A1A] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                        required={driveLocation === 'doorstep'}
                      />
                    </div>
                  )}
                </div>

                {/* 2. Choose Car (Dropdown for full catalog) */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                    Selected Vehicle
                  </label>
                  <div className="relative">
                    <select
                      value={selectedVehicleId}
                      onChange={(e) => setSelectedVehicleId(e.target.value)}
                      className="w-full bg-[#1A1A1A] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 appearance-none cursor-pointer"
                      required
                    >
                      {vehicles.map((v) => (
                        <option key={v.id} value={v.id} className="bg-[#1A1A1A] text-white">
                          {v.year} {v.make} {v.model} {v.trim ? `- ${v.trim}` : ''} ({formatINRLakh(v.price)})
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-neutral-400">
                      <Car className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>

                {/* 3. Date & Time Selection */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      min={todayStr}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-[#1A1A1A] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-2">
                      Preferred Time Slot
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`py-2 px-2.5 rounded-xl text-xs font-semibold text-center border cursor-pointer transition-all ${
                            selectedTimeSlot === slot
                              ? 'bg-[#E53E3E] text-white border-red-500 shadow-md shadow-red-900/40'
                              : 'bg-[#181818] border-white/10 text-neutral-300 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 4. Contact Details: Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="e.g. Aarav Mehta"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#1A1A1A] border border-white/15 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                        required
                      />
                      <User className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-3 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                      Phone (WhatsApp)
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        placeholder="+91 98111 23456"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#1A1A1A] border border-white/15 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                        required
                      />
                      <Phone className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-3 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* 5. Email & Driving License */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        placeholder="aarav@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#1A1A1A] border border-white/15 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                        required
                      />
                      <Mail className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-3 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                      Driving License No. (Optional)
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="DL-0420110012345"
                        value={licenseNumber}
                        onChange={(e) => setLicenseNumber(e.target.value)}
                        className="w-full bg-[#1A1A1A] border border-white/15 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                      />
                      <FileText className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-3 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* 6. Special Requests */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                    Special Requests / Route Preferences (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Interested in testing expressway cruising speed, trunk cargo space test..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-2 py-4 px-6 rounded-xl bg-[#E53E3E] hover:bg-red-600 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-red-950/60 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50"
                >
                  <span>{isSubmitting ? 'Confirming Appointment...' : 'Confirm VIP Test Drive'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-[11px] text-neutral-400 text-center">
                  🔒 By booking, your contact details remain private. No spam, ever.
                </p>
              </form>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
