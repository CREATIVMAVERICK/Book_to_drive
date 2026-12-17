import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, ArrowRight, Star, Bot, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

export const HeroSection: React.FC = () => {
  const { setCustomerTab } = useApp();
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);

  // Initialize and ensure smooth playback without interrupting load requests
  useEffect(() => {
    const videoEl = bgVideoRef.current;
    if (!videoEl) return;

    // Ensure muted is set both as attribute and property for autoplay compliance
    videoEl.muted = true;
    videoEl.defaultMuted = true;

    const playVideo = () => {
      if (videoEl && videoEl.paused) {
        const promise = videoEl.play();
        if (promise !== undefined) {
          promise
            .then(() => setIsLoaded(true))
            .catch(() => {
              // Silently handle autoplay restrictions if document isn't active
            });
        }
      }
    };

    playVideo();

    // Auto-resume playback if tab becomes visible again
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        playVideo();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <section className="relative isolate w-full overflow-hidden bg-[#080808] pt-8 pb-16">
      
      {/* 1. LOOPING BACKGROUND VIDEO BEHIND SELECTED RIGHT/SHOWROOM AREA */}
      <div className="absolute top-0 right-0 bottom-0 w-full lg:w-[65%] xl:w-[60%] pointer-events-none overflow-hidden z-0 select-none">
        {/* Looping video element with zero-copy GPU hardware acceleration & gapless loop */}
        <video
          ref={bgVideoRef}
          poster="/BTD_vid_poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          onCanPlay={() => setIsLoaded(true)}
          onPlaying={() => setIsLoaded(true)}
          style={{
            transform: 'translate3d(0, 0, 0)',
            backfaceVisibility: 'hidden',
            willChange: 'transform'
          }}
          className={`w-full h-full object-cover object-center transition-opacity duration-500 ease-out ${
            isLoaded ? 'opacity-85' : 'opacity-40'
          }`}
        >
          <source src="/BTD_vid_1.webm" type="video/webm" />
          <source src="/BTD_vid_1.mp4" type="video/mp4" />
        </video>

        {/* Ambient Dark Gradients & Subtle Edge Blending for Crisp Showcase Aesthetics */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/20 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/50 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808] pointer-events-none" />
        
        {/* Subtle sports red anamorphic glow */}
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-red-600/10 blur-[130px] rounded-full pointer-events-none" />
      </div>

      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-red-600/15 blur-[140px] rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Column: Headlines & CTAs */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/25 mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-red-400" />
            <span className="text-xs font-semibold text-red-400">
              India's Trusted Certified Pre-Owned Dealership
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.08] mb-5 uppercase"
          >
            Find Your <br />
            Perfect <span className="text-[#EF4444]">Drive</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-lg mb-8"
          >
            140-point certified pre-owned cars with transparent on-road pricing in INR. Powered by AI recommendations, low-interest bank loan EMI assistance, and instant test drives.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto mb-10"
          >
            <button
              id="hero-browse-inventory-btn"
              onClick={() => {
                setCustomerTab('inventory');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#E53E3E] hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider shadow-xl shadow-red-900/40 hover:scale-[1.02] transition-all cursor-pointer"
            >
              <span>Browse Inventory</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="hero-ask-ai-btn"
              onClick={() => {
                setCustomerTab('ai-concierge');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-neutral-900/80 hover:bg-neutral-800 border border-white/10 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              <Bot className="w-4 h-4 text-red-400" />
              <span>Ask AI Concierge</span>
            </button>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 w-full max-w-md"
          >
            <div>
              <div className="text-2xl sm:text-3xl font-black text-white">60+</div>
              <div className="text-[11px] text-neutral-400 font-medium">Vehicles in Stock</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-white">10,000+</div>
              <div className="text-[11px] text-neutral-400 font-medium">Happy Families</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-white flex items-center gap-1">
                4.9 <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              </div>
              <div className="text-[11px] text-neutral-400 font-medium">Customer Rating</div>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex items-center gap-1 text-[10px] font-bold text-neutral-500 uppercase tracking-widest mt-8 cursor-pointer hover:text-neutral-300 transition-colors"
            onClick={() => {
              const el = document.getElementById('categories-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>Scroll</span>
            <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
          </motion.div>

        </div>

        {/* Right Column: Clean open space showcasing the looping video seamlessly */}
        <div className="lg:col-span-6 relative min-h-[360px] sm:min-h-[440px] pointer-events-none" />

      </div>
    </section>
  );
};


