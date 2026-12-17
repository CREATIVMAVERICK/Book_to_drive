import React from 'react';
import { useApp } from '../../context/AppContext';
import { Car, Phone, Mail, MapPin, Sparkles, ArrowRight } from 'lucide-react';
import { CustomerTab } from '../../types';

export const CustomerFooter: React.FC = () => {
  const { setCustomerTab } = useApp();

  const handleNav = (tab: CustomerTab) => {
    setCustomerTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#050505] border-t border-white/5 text-neutral-400 py-16 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div 
              className="flex items-center gap-2.5 cursor-pointer select-none"
              onClick={() => handleNav('home')}
            >
              <div className="w-8 h-8 rounded-lg bg-[#E53E3E] flex items-center justify-center text-white shadow-md shadow-red-900/30">
                <Car className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white">
                Book<span className="text-[#EF4444]">ToDrive</span>
              </span>
            </div>
            <p className="text-neutral-400 text-xs leading-relaxed max-w-sm">
              The intelligent dealership platform. Browse quality-inspected vehicles, book test drives, and get AI-powered recommendations — all in one seamless experience.
            </p>
            <button
              onClick={() => handleNav('ai-concierge')}
              className="inline-flex items-center gap-1.5 text-red-400 hover:text-red-300 font-semibold cursor-pointer transition-colors pt-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Try AI Concierge</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Explore Col */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-white transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('inventory')} className="hover:text-white transition-colors cursor-pointer">
                  Inventory
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('finance')} className="hover:text-white transition-colors cursor-pointer">
                  Finance
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('test-drive')} className="hover:text-white transition-colors cursor-pointer">
                  Book Test Drive
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-white transition-colors cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-white transition-colors cursor-pointer">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services Col */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Services</h4>
            <ul className="space-y-2 text-neutral-400">
              <li className="hover:text-neutral-300">Quality Pre-Owned Vehicles</li>
              <li className="hover:text-neutral-300">Flexible Financing Options</li>
              <li className="hover:text-neutral-300">Trade-In Appraisal</li>
              <li className="hover:text-neutral-300">Vehicle Service & Maintenance</li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Contact</h4>
            <ul className="space-y-2.5 text-neutral-400">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-red-400 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-red-400 shrink-0" />
                <span>contact@booktodrive.in</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                <span>Sector 18, Udyog Vihar, Gurugram, Delhi NCR - 122015</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <div>© 2026 BookToDrive. All rights reserved. | Powered by DealerFlow AI.</div>
          <div className="flex items-center gap-6">
            <span className="hover:text-neutral-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-neutral-400 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

