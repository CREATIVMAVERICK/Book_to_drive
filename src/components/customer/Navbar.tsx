import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowRight, Menu, X, User as UserIcon, LogOut, Shield, ArrowLeftRight } from 'lucide-react';
import { CustomerTab } from '../../types';

export const CustomerNavbar: React.FC = () => {
  const {
    setMode,
    customerTab,
    setCustomerTab,
    authUser,
    openAuthModal,
    signOutUser,
    comparedVehicleIds,
    setIsCompareModalOpen
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [activeLabel, setActiveLabel] = useState<string>('Home');

  // Synchronize active label when tab changes
  React.useEffect(() => {
    if (customerTab === 'home') {
      setActiveLabel('Home');
    } else if (customerTab === 'inventory') {
      setActiveLabel('Inventory');
    } else if (customerTab === 'finance') {
      setActiveLabel('Finance');
    } else if (customerTab === 'test-drive') {
      setActiveLabel('Book Test Drive');
    } else if (customerTab === 'about') {
      setActiveLabel('About Us');
    } else if (customerTab === 'contact') {
      setActiveLabel('Contact');
    } else if (customerTab === 'ai-concierge') {
      setActiveLabel('AI Concierge');
    }
  }, [customerTab]);

  const navItems: { label: string; tab: CustomerTab }[] = [
    { label: 'Home', tab: 'home' },
    { label: 'Inventory', tab: 'inventory' },
    { label: 'Finance', tab: 'finance' },
    { label: 'Book Test Drive', tab: 'test-drive' },
    { label: 'About Us', tab: 'about' },
    { label: 'Contact', tab: 'contact' }
  ];

  const handleNavClick = (tab: CustomerTab, label: string) => {
    setActiveLabel(label);
    setCustomerTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-3 z-50 w-full px-4 sm:px-6 lg:px-8 pointer-events-none transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 rounded-2xl bg-[#0D0D0D]/90 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/80 flex items-center justify-between pointer-events-auto">
        
        {/* Brand Logo - BookToDrive with Custom Upward Road Logo */}
        <div 
          className="flex items-center cursor-pointer select-none" 
          onClick={() => handleNavClick('home', 'Home')}
        >
          {/* Custom Road Icon */}
          <div className="w-8 h-8 rounded-xl bg-[#141414] border border-white/10 flex items-center justify-center shadow-inner mr-2.5 overflow-hidden">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
              <path 
                d="M12 3L4 20H20L12 3Z" 
                fill="#1F0D0D" 
                stroke="#EF4444" 
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path 
                d="M12 7V17" 
                stroke="#EF4444" 
                strokeWidth="1.75" 
                strokeDasharray="2 2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="flex items-center">
            <span className="font-extrabold text-base tracking-tight text-white">
              Book<span className="text-[#E53E3E]">ToDrive</span>
            </span>
          </div>

          {/* Divider */}
          <div className="h-4 w-px bg-white/15 mx-4 hidden sm:block"></div>
        </div>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 lg:gap-2.5 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = activeLabel === item.label;

            return (
              <div key={item.label} className="relative">
                {/* External Ambient Red Glow (matching reference image) */}
                {isActive && (
                  <div className="absolute -inset-1.5 pointer-events-none -z-10">
                    {/* Diffused red ambient bloom around entire button */}
                    <div className="absolute inset-0 bg-red-600/25 blur-lg rounded-2xl" />
                    {/* Top apex concentrated red glow */}
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4/5 h-3 bg-red-500/35 blur-sm rounded-full" />
                  </div>
                )}

                <button
                  onClick={() => handleNavClick(item.tab, item.label)}
                  className={`relative transition-all duration-200 cursor-pointer text-xs font-semibold px-4 py-1.5 rounded-xl overflow-hidden ${
                    isActive
                      ? 'text-[#EF4444] bg-[#0A0505] border border-red-700/60 shadow-[0_0_12px_rgba(239,68,68,0.25)]'
                      : 'text-neutral-300 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {/* Active: Top Specular Neon Red Edge Highlight */}
                  {isActive && (
                    <>
                      {/* Top curved specular edge beam */}
                      <span className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-red-400 to-transparent opacity-95 shadow-[0_0_8px_#EF4444]"></span>
                      
                      {/* Soft downward light diffusion from top edge */}
                      <div className="absolute top-0 inset-x-0 h-3 bg-gradient-to-b from-red-500/20 to-transparent pointer-events-none -z-10" />
                    </>
                  )}

                  <span className={`relative z-10 ${isActive ? 'text-[#EF4444] font-bold drop-shadow-[0_0_8px_rgba(239,68,68,0.3)]' : ''}`}>
                    {item.label}
                  </span>
                </button>
              </div>
            );
          })}
        </nav>

        {/* Right CTA Area: User Profile / Auth Button & Dashboard Switcher */}
        <div className="flex items-center gap-2">
          {/* Quick Compare Button */}
          {comparedVehicleIds.length > 0 && (
            <button
              onClick={() => setIsCompareModalOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-400 text-xs font-semibold transition-all cursor-pointer shadow-sm"
              title="Open Side-by-Side Comparison"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Compare</span>
              <span className="w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                {comparedVehicleIds.length}
              </span>
            </button>
          )}

          {authUser ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-all cursor-pointer"
              >
                <div className="w-5 h-5 rounded-full bg-red-500/20 border border-red-500/40 text-red-400 font-bold text-[10px] flex items-center justify-center">
                  {authUser.name.charAt(0).toUpperCase()}
                </div>
                <span className="max-w-[90px] sm:max-w-[120px] truncate">{authUser.name}</span>
                {authUser.isDemo && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-400 font-mono">
                    DEMO
                  </span>
                )}
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-[#111111] border border-white/10 rounded-2xl shadow-2xl p-2 z-50">
                  <div className="px-3 py-2 border-b border-white/5 mb-1">
                    <p className="text-xs font-bold text-white truncate">{authUser.name}</p>
                    <p className="text-[10px] text-neutral-400 truncate">{authUser.email}</p>
                    <div className="mt-1 flex items-center gap-1">
                      <span className="text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">
                        {authUser.role}
                      </span>
                      {authUser.isDemo && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-400">
                          Demo Mode
                        </span>
                      )}
                    </div>
                  </div>

                  {(authUser.role === 'dealer' || authUser.role === 'admin') && (
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        setMode('dealer');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-neutral-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer text-left"
                    >
                      <Shield className="w-3.5 h-3.5 text-red-400" />
                      <span>Dealer Portal</span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      signOutUser();
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer text-left"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={openAuthModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white text-xs font-semibold transition-all cursor-pointer"
            >
              <UserIcon className="w-3.5 h-3.5 text-neutral-400" />
              <span>Sign In</span>
            </button>
          )}

          <button
            id="switch-to-dealer-mode-btn"
            onClick={() => setMode('dealer')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E53E3E] hover:bg-red-600 text-white font-bold text-xs transition-all shadow-lg shadow-red-900/40 cursor-pointer hover:scale-105 active:scale-95"
          >
            <span>Dashboard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-white/5 text-neutral-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 max-w-6xl mx-auto bg-[#111111]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 space-y-2 shadow-2xl pointer-events-auto">
          {navItems.map((item) => {
            const isActive = activeLabel === item.label;
            return (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.tab, item.label)}
                className={`relative overflow-hidden w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center justify-between ${
                  isActive
                    ? 'text-[#EF4444] bg-[#0A0505] border border-red-700/60 shadow-[0_0_12px_rgba(239,68,68,0.25)]'
                    : 'text-neutral-300 hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-red-400 to-transparent opacity-95"></span>
                )}
                <span>{item.label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] shadow-[0_0_6px_#EF4444]"></span>
                )}
              </button>
            );
          })}

          <div className="pt-2 border-t border-white/10">
            {authUser ? (
              <div className="flex items-center justify-between p-2 rounded-xl bg-white/5">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white truncate">{authUser.name}</p>
                  <p className="text-[10px] text-neutral-400 truncate">{authUser.email}</p>
                </div>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    signOutUser();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-red-500/10 text-red-400 text-xs font-semibold hover:bg-red-500/20"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openAuthModal();
                }}
                className="w-full py-2.5 rounded-xl bg-white/10 text-white font-semibold text-xs flex items-center justify-center gap-2"
              >
                <UserIcon className="w-4 h-4" />
                <span>Sign In / Register</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export const Navbar = CustomerNavbar;
