import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, Bell, ExternalLink, Menu, X, Check } from 'lucide-react';

interface DealerHeaderProps {
  mobileMenuOpen?: boolean;
  onToggleMobileMenu?: () => void;
}

export const DealerHeader: React.FC<DealerHeaderProps> = ({ mobileMenuOpen, onToggleMobileMenu }) => {
  const { setMode, notifications, unreadNotifsCount, markAllNotificationsRead } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  return (
    <header className="sticky top-0 z-20 w-full bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/5 px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
      
      {/* Mobile Menu Trigger & Search */}
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        {onToggleMobileMenu && (
          <button
            onClick={onToggleMobileMenu}
            className="lg:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white transition-colors cursor-pointer border border-white/10 shrink-0"
            aria-label={mobileMenuOpen ? 'Close navigation sidebar' : 'Open navigation sidebar'}
            aria-expanded={mobileMenuOpen}
            title={mobileMenuOpen ? 'Close navigation sidebar' : 'Open navigation sidebar'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-red-400" /> : <Menu className="w-5 h-5" />}
          </button>
        )}

        {/* Global Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search customers, vehicles, leads, sales..."
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            className="w-full bg-[#141414] border border-white/5 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        
        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white relative transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {unreadNotifsCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#E53E3E] ring-2 ring-[#0A0A0A]"></span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 glass-panel rounded-2xl p-4 border border-white/10 shadow-2xl z-50">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                <h3 className="font-bold text-xs text-white uppercase tracking-wider">Notifications</h3>
                {unreadNotifsCount > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-[10px] text-red-400 hover:text-red-300 font-semibold"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {notifications.slice(0, 5).map((n) => (
                  <div
                    key={n.id}
                    className="p-2.5 rounded-xl bg-[#141414] border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <div className="text-xs font-semibold text-white">{n.title}</div>
                    <div className="text-[11px] text-neutral-400 mt-0.5">{n.message}</div>
                    <div className="text-[9px] text-neutral-500 mt-1">
                      {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* View Site Button (PDF Header right) */}
        <button
          onClick={() => setMode('customer')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white text-xs font-semibold transition-all cursor-pointer"
        >
          <span>View Site</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>

      </div>
    </header>
  );
};
