import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, 
  Bot, 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  Users, 
  Car, 
  Clock, 
  AlertTriangle, 
  FileSearch, 
  Compass, 
  TrendingUp, 
  Sparkles,
  Award,
  ChevronRight,
  HeartHandshake
} from 'lucide-react';
import { motion } from 'motion/react';

export const AboutUsPage: React.FC = () => {
  const { setCustomerTab } = useApp();
  const [activeStoryTab, setActiveStoryTab] = useState<'problem' | 'solution' | 'experience'>('problem');

  const customerJourneys = [
    {
      name: "Rohan & Priya Mehta",
      role: "Family of Four, Upgrading to Mid-Size SUV",
      story: "Before BookToDrive, we wasted three consecutive Saturdays getting ambushed by aggressive dealership markups and 4-hour desk negotiations. With BookToDrive's AI Concierge, we specified our exact trunk dimensions for family luggage, zero-haggle budget, and safety criteria. We locked in a certified Hyundai Creta in 6 minutes and took a 45-minute home test drive.",
      metric: "Saved 18 Hours & ₹1.85 Lakh",
      tag: "Family Upgrade"
    },
    {
      name: "Dr. Alicia Chen",
      role: "Healthcare Professional, EV Transition",
      story: "I had range anxiety and zero time to decode charging logistics or battery degradation. BookToDrive ran an automated 150-point battery health diagnostic and recommended a certified Tesla Model Y with remaining battery warranty. Instant digital financing was pre-approved before I even finished my morning coffee.",
      metric: "Pre-Approved in 90 Secs",
      tag: "Electric Pioneer"
    },
    {
      name: "Derrick Holbrook",
      role: "Independent Contractor, Heavy Hauler",
      story: "Used truck lots usually hide rust or tow damage behind fresh tire shine. BookToDrive gave me complete transparency: transparent frame torque scans, certified CarFax history, and transparent digital pricing with no surprise dealer add-ons or fake ceramic coating fees.",
      metric: "100% Transparent Pricing",
      tag: "Truck Owner"
    }
  ];

  return (
    <div className="w-full bg-[#080808] text-white min-h-screen pb-24 space-y-24">
      
      {/* 1. HERO SECTION - THE PURPOSE & PROBLEM SOLVED */}
      <section className="relative pt-12 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* Ambient backdrop glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-red-600/10 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative z-10 text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Our Mission & Origin</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            We Built BookToDrive to Fix the <span className="text-[#EF4444]">Broken Car Buying Experience</span>
          </h1>

          <p className="text-base sm:text-lg text-neutral-400 leading-relaxed max-w-2xl mx-auto">
            Traditional car buying is plagued by opaque markups, aggressive showroom pressure, hidden defects, and endless paperwork. We engineered an intelligent, transparent ecosystem that puts genuine clarity and control back in your hands.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => {
                setCustomerTab('inventory');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E53E3E] hover:bg-red-600 text-white font-bold text-sm shadow-xl shadow-red-900/30 transition-all cursor-pointer"
            >
              <span>Explore Verified Inventory</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setCustomerTab('ai-concierge');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#141414] hover:bg-[#1A1A1A] border border-white/10 text-white font-semibold text-sm transition-all cursor-pointer"
            >
              <Bot className="w-4 h-4 text-red-400" />
              <span>Talk with AI Concierge</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. THE 4 SYSTEMIC PROBLEMS WE DISRUPTED (DEEP RESEARCH BREAKDOWN) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] font-bold tracking-wider uppercase mb-3">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>The Reality of Traditional Dealerships</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            The Industry's Deep Flaws — And How We Solved Them
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-2xl">
            Over 87% of car buyers report feeling stressed, misled, or exhausted during the traditional buying process. Here is what we changed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Flaw 1 */}
          <div className="glass-card rounded-2xl p-7 border border-white/10 relative overflow-hidden group hover:border-red-500/40 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/15 text-red-400 flex items-center justify-center font-mono font-bold text-lg">
                01
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-red-950/60 text-red-300 border border-red-800/40">
                The Pain: 4+ Hour Showroom Traps
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Eliminating Showroom Hostage Negotiations</h3>
            <p className="text-neutral-400 text-sm leading-relaxed mb-4">
              <strong className="text-neutral-200">The Problem:</strong> Traditional dealers intentionally drag out physical visits to wear down buyer resolve with endless back-and-forth manager approvals.
            </p>
            <div className="pt-3 border-t border-white/5 flex items-start gap-2.5 text-xs text-red-300">
              <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span><strong>BookToDrive Fix:</strong> 60-second online test drive scheduling, real-time availability slots, and 100% digital self-serve reservation with zero pressure.</span>
            </div>
          </div>

          {/* Flaw 2 */}
          <div className="glass-card rounded-2xl p-7 border border-white/10 relative overflow-hidden group hover:border-red-500/40 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/15 text-red-400 flex items-center justify-center font-mono font-bold text-lg">
                02
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-red-950/60 text-red-300 border border-red-800/40">
                The Pain: Hidden Junk Fees & Surprises
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Radical Upfront Price Transparency</h3>
            <p className="text-neutral-400 text-sm leading-relaxed mb-4">
              <strong className="text-neutral-200">The Problem:</strong> Advertised internet prices that mysteriously balloon by $3,000 to $6,000 with mandatory nitrogen, prep, and dealer documentation fees.
            </p>
            <div className="pt-3 border-t border-white/5 flex items-start gap-2.5 text-xs text-red-300">
              <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span><strong>BookToDrive Fix:</strong> The price you see on our screen is the out-the-door price. Transparent taxes, zero fabricated markups, and clear itemization.</span>
            </div>
          </div>

          {/* Flaw 3 */}
          <div className="glass-card rounded-2xl p-7 border border-white/10 relative overflow-hidden group hover:border-red-500/40 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/15 text-red-400 flex items-center justify-center font-mono font-bold text-lg">
                03
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-red-950/60 text-red-300 border border-red-800/40">
                The Pain: Unverified Mechanical State
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Uncompromising 150-Point Certified Inspection</h3>
            <p className="text-neutral-400 text-sm leading-relaxed mb-4">
              <strong className="text-neutral-200">The Problem:</strong> Cosmetic details masking transmission issues, failing batteries, or concealed structural accidents.
            </p>
            <div className="pt-3 border-t border-white/5 flex items-start gap-2.5 text-xs text-red-300">
              <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span><strong>BookToDrive Fix:</strong> Every car undergoes a 150-point mechanical, structural, and electrical audit backed by a 7-day money-back guarantee and included warranty.</span>
            </div>
          </div>

          {/* Flaw 4 */}
          <div className="glass-card rounded-2xl p-7 border border-white/10 relative overflow-hidden group hover:border-red-500/40 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/15 text-red-400 flex items-center justify-center font-mono font-bold text-lg">
                04
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-red-950/60 text-red-300 border border-red-800/40">
                The Pain: Complex Financing Jargon
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Intelligent Digital Pre-Approval</h3>
            <p className="text-neutral-400 text-sm leading-relaxed mb-4">
              <strong className="text-neutral-200">The Problem:</strong> Back-office finance rooms with inflated interest rate spreads, pushy add-on pitches, and opaque loan underwriting.
            </p>
            <div className="pt-3 border-t border-white/5 flex items-start gap-2.5 text-xs text-red-300">
              <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span><strong>BookToDrive Fix:</strong> Instant AI finance estimation, multi-tier credit matching, and soft-credit pre-qualification that protects your credit score.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. REAL CUSTOMER EXPERIENCES & STORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] font-bold tracking-wider uppercase mb-3">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Proven Experiences</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Real Drivers Who Escaped the Dealership Grind
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base mt-2">
            Here is how everyday drivers and families discovered their ideal vehicle through the BookToDrive platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {customerJourneys.map((item, idx) => (
            <div key={idx} className="glass-panel rounded-2xl p-6 border border-white/10 flex flex-col justify-between hover:border-red-500/30 transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-red-500/15 text-red-400 border border-red-500/30 uppercase tracking-wide">
                    {item.tag}
                  </span>
                  <span className="text-xs font-bold text-neutral-300 bg-white/5 px-2.5 py-1 rounded-md">
                    {item.metric}
                  </span>
                </div>
                <p className="text-neutral-300 text-sm leading-relaxed mb-6 italic">
                  "{item.story}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/5">
                <div className="font-bold text-white text-base">{item.name}</div>
                <div className="text-xs text-neutral-400 mt-0.5">{item.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. OUR THREE PILLARS (HOW THE TECHNOLOGY WORKS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#0D0D0D] border border-white/10 p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">AI-Powered Vehicle Matching</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Our recommendation engine translates your actual lifestyle constraints — commute mileage, child seats, towing specs, and strict monthly limits — into exact vehicle options.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">On-Demand Test Drives</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Choose your convenient time slot. Our vehicles arrive sanitized, fully inspected, and prepped for a zero-hassle route test so you can evaluate performance in peace.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Guaranteed Peace of Mind</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Every vehicle includes a verified vehicle history dossier, 150-point mechanical certification, complimentary warranty, and a straightforward 7-day money-back guarantee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-red-950/50 via-[#140606] to-[#0D0D0D] border border-red-500/30 p-8 sm:p-14 overflow-hidden text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/15 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Join the Modern Automotive Era</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Ready to Experience Car Buying Without the Friction?
          </h2>

          <p className="text-neutral-300 text-sm sm:text-base max-w-xl mx-auto">
            Browse our inspected inventory today or chat with our 24/7 AI Concierge to find your ideal match in seconds.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => {
                setCustomerTab('inventory');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#E53E3E] hover:bg-red-600 text-white font-bold text-sm shadow-xl shadow-red-900/40 transition-all cursor-pointer"
            >
              <span>Browse All Vehicles</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setCustomerTab('test-drive');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#181818] hover:bg-[#202020] border border-white/10 text-white font-semibold text-sm transition-all cursor-pointer"
            >
              <span>Schedule a Test Drive</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
