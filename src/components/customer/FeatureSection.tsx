import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, 
  Zap, 
  Bot, 
  Headphones, 
  ArrowRight, 
  ArrowUpRight,
  Check, 
  Sparkles,
  Car,
  Truck,
  BatteryCharging,
  Gauge
} from 'lucide-react';
import { motion } from 'motion/react';
import { LiveAnimatedRoad } from '../common/LiveAnimatedRoad';
import { VehicleCard } from './VehicleCard';

export const FeatureSection: React.FC = () => {
  const { setCustomerTab, vehicles } = useApp();

  // Featured 6 vehicles from initial data matching the screenshot
  const featuredVehicles = vehicles.slice(0, 6);

  return (
    <div className="w-full bg-[#080808] text-white py-8 space-y-24">
      
      {/* 1. FIND YOUR TYPE - BROWSE BY CATEGORY (PDF Page 8/Screenshot) */}
      <section id="categories-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] font-bold tracking-wider uppercase mb-3">
            <Car className="w-3.5 h-3.5" />
            <span>Browse by Category</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Find Your Type
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Sedans */}
          <div
            onClick={() => {
              setCustomerTab('inventory');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group relative rounded-2xl bg-[#111111] hover:bg-[#161616] border border-white/5 hover:border-red-500/40 p-6 flex items-center justify-between cursor-pointer transition-all duration-300 shadow-lg hover:-translate-y-1"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/15 text-red-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Car className="w-6 h-6" />
              </div>
              <span className="font-bold text-lg text-white group-hover:text-red-400 transition-colors">
                Sedans
              </span>
            </div>
            <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-red-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>

          {/* SUVs */}
          <div
            onClick={() => {
              setCustomerTab('inventory');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group relative rounded-2xl bg-[#111111] hover:bg-[#161616] border border-white/5 hover:border-red-500/40 p-6 flex items-center justify-between cursor-pointer transition-all duration-300 shadow-lg hover:-translate-y-1"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/15 text-red-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Car className="w-6 h-6" />
              </div>
              <span className="font-bold text-lg text-white group-hover:text-red-400 transition-colors">
                SUVs
              </span>
            </div>
            <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-red-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>

          {/* Trucks */}
          <div
            onClick={() => {
              setCustomerTab('inventory');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group relative rounded-2xl bg-[#111111] hover:bg-[#161616] border border-white/5 hover:border-red-500/40 p-6 flex items-center justify-between cursor-pointer transition-all duration-300 shadow-lg hover:-translate-y-1"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/15 text-red-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Truck className="w-6 h-6" />
              </div>
              <span className="font-bold text-lg text-white group-hover:text-red-400 transition-colors">
                Trucks
              </span>
            </div>
            <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-red-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>

          {/* Electric */}
          <div
            onClick={() => {
              setCustomerTab('inventory');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group relative rounded-2xl bg-[#111111] hover:bg-[#161616] border border-white/5 hover:border-red-500/40 p-6 flex items-center justify-between cursor-pointer transition-all duration-300 shadow-lg hover:-translate-y-1"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/15 text-red-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BatteryCharging className="w-6 h-6" />
              </div>
              <span className="font-bold text-lg text-white group-hover:text-red-400 transition-colors">
                Electric
              </span>
            </div>
            <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-red-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE BOOKTODRIVE - PLATFORM (With Running Road Background) */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden rounded-3xl py-12">
        {/* Continuous 3D Perspective Road Flow */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <LiveAnimatedRoad 
            variant="hero" 
            speed="cruising" 
            className="w-full max-w-4xl h-full" 
            opacity={0.6}
          />
        </div>

        <div className="relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] font-bold tracking-wider uppercase mb-3">
              <Zap className="w-3 h-3" />
              <span>Platform</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Why Choose <br />
              <span className="text-[#EF4444]">BookToDrive</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: 150-Point Inspection */}
            <div className="glass-card rounded-2xl p-6 border border-white/5 hover:border-red-500/30 transition-all group backdrop-blur-md">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-base mb-2">150-Point Inspection</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Every vehicle passes our rigorous quality check
              </p>
            </div>

            {/* Card 2: Instant Booking */}
            <div className="glass-card rounded-2xl p-6 border border-white/5 hover:border-red-500/30 transition-all group backdrop-blur-md">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-base mb-2">Instant Booking</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Book test drives in under 60 seconds
              </p>
            </div>

            {/* Card 3: AI Concierge */}
            <div className="glass-card rounded-2xl p-6 border border-white/5 hover:border-red-500/30 transition-all group backdrop-blur-md">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Bot className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-base mb-2">AI Concierge</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                24/7 intelligent support and recommendations
              </p>
            </div>

            {/* Card 4: Trusted Service */}
            <div className="glass-card rounded-2xl p-6 border border-white/5 hover:border-red-500/30 transition-all group backdrop-blur-md">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Headphones className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-base mb-2">Trusted Service</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Dedicated support before and after your purchase
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED VEHICLES (Latest Arrivals 6 Vehicles Grid Matching Screenshot) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] font-bold tracking-wider uppercase mb-2">
              <Zap className="w-3 h-3" />
              <span>Latest Arrivals</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Featured Vehicles
            </h2>
          </div>

          <button
            onClick={() => {
              setCustomerTab('inventory');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-sm font-bold text-red-400 hover:text-red-300 transition-colors cursor-pointer group"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </section>

      {/* 4. NOT SURE WHICH CAR FITS YOU BANNER (Road Style View & Perspective Animation) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#0A0A0A] border border-white/10 shadow-2xl">
          {/* Continuous 3D Perspective Road Flow */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <LiveAnimatedRoad 
              variant="hero" 
              speed="cruising" 
              className="w-full max-w-4xl h-full" 
              opacity={0.65}
            />
          </div>

          <div className="relative grid md:grid-cols-2 gap-8 items-center p-8 md:p-14">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="space-y-5"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/15 border border-red-500/30">
                <Bot className="w-4 h-4 text-[#EF4444]" /> <span className="text-sm text-[#EF4444] font-medium">AI Concierge</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-white leading-tight">
                Not Sure Which<br />Car Fits You?
              </h2>
              <p className="text-neutral-400 text-base sm:text-lg">
                Our AI Concierge analyzes your needs, budget, and preferences to recommend the perfect vehicle from our inventory — instantly.
              </p>
              <button
                onClick={() => {
                  setCustomerTab('ai-concierge');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E53E3E] text-white font-semibold hover:bg-red-600 transition-all shadow-xl shadow-red-900/30 hover:scale-[1.02] cursor-pointer"
              >
                <span>Start Chatting</span> <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="relative">
                <motion.div
                  animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-3xl bg-red-600/20 blur-2xl"
                />
                <div className="relative w-32 h-32 rounded-3xl bg-[#141414]/90 backdrop-blur-xl border border-red-500/30 flex items-center justify-center shadow-2xl">
                  <Bot className="w-16 h-16 text-[#EF4444]" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS (Simple Process with Laser Connecting Track) */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
            <Gauge className="w-3.5 h-3.5 text-red-500" />
            <span className="text-xs font-medium text-red-500 uppercase tracking-wider">Simple Process</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-white">How It Works</h2>
        </motion.div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-red-500/20 to-transparent overflow-hidden pointer-events-none">
            <motion.div
              className="absolute top-0 h-px w-28 bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_8px_#ef4444]"
              animate={{ left: ["-25%", "125%"] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          {[
            { step: "01", title: "Browse", desc: "Explore curated inventory with AI-powered filters" },
            { step: "02", title: "Book", desc: "Schedule a test drive at your convenience" },
            { step: "03", title: "Finance", desc: "Get pre-approved with our financing options" },
            { step: "04", title: "Drive", desc: "Pick up your new vehicle and hit the road" },
          ].map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative text-center space-y-3 z-10"
            >
              <div className="relative w-16 h-16 mx-auto rounded-2xl bg-[#121212] border border-red-500/30 flex items-center justify-center shadow-lg shadow-red-500/10">
                <span className="text-xl font-bold text-red-500 font-mono">{s.step}</span>
                <motion.div
                  animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-2xl border border-red-500/40 pointer-events-none"
                />
              </div>
              <h3 className="font-bold text-white text-lg">{s.title}</h3>
              <p className="text-sm text-neutral-400 max-w-[200px] mx-auto leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. HANDPICKED QUALITY YOU CAN TRUST */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] font-bold tracking-wider uppercase mb-4">
              <ShieldCheck className="w-3 h-3" />
              <span>Premium Selection</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Handpicked Quality You Can Trust
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed mb-6">
              Every vehicle undergoes a rigorous 150-point inspection. From engine performance to interior comfort, we ensure each car meets the highest standards.
            </p>

            {/* Checklist */}
            <div className="grid grid-cols-2 gap-3 mb-8 text-xs font-medium text-neutral-300">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center">
                  <Check className="w-2.5 h-2.5" />
                </div>
                <span>150-Point Inspection</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center">
                  <Check className="w-2.5 h-2.5" />
                </div>
                <span>Certified History</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center">
                  <Check className="w-2.5 h-2.5" />
                </div>
                <span>7-Day Return</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center">
                  <Check className="w-2.5 h-2.5" />
                </div>
                <span>Warranty Included</span>
              </div>
            </div>

            <button
              onClick={() => {
                setCustomerTab('inventory');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E53E3E] hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-red-900/30 transition-all cursor-pointer"
            >
              <span>Explore Inventory</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right Stats 2x2 Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="glass-panel rounded-2xl p-6 border border-white/10 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">150</div>
              <div className="text-xs text-neutral-400">Point Inspection</div>
            </div>

            <div className="glass-panel rounded-2xl p-6 border border-white/10 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">7</div>
              <div className="text-xs text-neutral-400">Day Return Policy</div>
            </div>

            <div className="glass-panel rounded-2xl p-6 border border-white/10 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">99%</div>
              <div className="text-xs text-neutral-400">Customer Satisfaction</div>
            </div>

            <div className="glass-panel rounded-2xl p-6 border border-white/10 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">24/7</div>
              <div className="text-xs text-neutral-400">Hour AI Support</div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
