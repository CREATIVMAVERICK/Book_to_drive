import React from 'react';
import { useApp, DealerTab } from '../../context/AppContext';
import {
  LayoutDashboard,
  Users,
  Car,
  GitBranch,
  IndianRupee,
  FileText,
  UserCheck,
  Clock,
  Settings,
  LogOut,
  X,
  Sparkles,
  Calendar,
  ExternalLink
} from 'lucide-react';

interface DealerSidebarProps {
  onClose?: () => void;
}

export const DealerSidebar: React.FC<DealerSidebarProps> = ({ onClose }) => {
  const { dealerTab, setDealerTab, setMode, authUser, currentUser, signOutUser } = useApp();

  const overviewItems: { id: DealerTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'ai-insights', label: 'AI Market Insights', icon: Sparkles }
  ];

  const operationsItems: { id: DealerTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'leads', label: 'Leads', icon: Users },
    { id: 'customers', label: 'Customers', icon: UserCheck },
    { id: 'inventory', label: 'Vehicles', icon: Car },
    { id: 'test-drives', label: 'Test Drives', icon: Calendar },
    { id: 'sales', label: 'Sales Pipeline', icon: GitBranch },
    { id: 'finance', label: 'Finance & Loans', icon: IndianRupee }
  ];

  const adminItems: { id: DealerTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'employees', label: 'Employees', icon: Users },
    { id: 'automation', label: 'Automation Log', icon: Clock },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const handleItemClick = (id: DealerTab) => {
    setDealerTab(id);
    if (onClose) {
      onClose();
    }
  };

  const renderNavGroup = (title: string, items: typeof operationsItems) => (
    <div className="mb-4">
      <div className="text-[10px] uppercase font-bold text-neutral-500 px-3 mb-1.5 tracking-wider">
        {title}
      </div>
      <div className="space-y-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = dealerTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer group ${
                isActive
                  ? 'bg-[#E53E3E] text-white shadow-md shadow-red-900/30'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5 active:bg-white/10'
              }`}
              title={item.label}
            >
              <div className="flex items-center gap-3 truncate">
                <Icon className={`w-4 h-4 shrink-0 transition-colors ${isActive ? 'text-white' : 'text-neutral-400 group-hover:text-white'}`} />
                <span className="truncate">{item.label}</span>
              </div>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0 shadow-sm" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <aside className="w-64 max-w-[85vw] bg-[#0A0A0A] border-r border-white/5 flex flex-col justify-between h-full lg:h-screen lg:sticky lg:top-0 shrink-0 z-30 shadow-2xl lg:shadow-none select-none">
      
      {/* Brand Header with Close Button for Mobile/Tablet */}
      <div className="p-4 border-b border-white/5 flex items-center justify-between">
        <div 
          onClick={() => handleItemClick('dashboard')}
          className="flex items-center gap-2.5 cursor-pointer group"
          title="Go to Dashboard"
        >
          <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-white/10 text-red-500 flex items-center justify-center font-black text-xs group-hover:border-red-500/40 transition-colors">
            BTD
          </div>
          <div>
            <div className="font-bold text-sm text-white tracking-tight leading-tight group-hover:text-red-400 transition-colors">
              BookToDrive India
            </div>
            <div className="text-[10px] text-neutral-500 font-medium">
              Dealer Operations Hub
            </div>
          </div>
        </div>

        {/* Close Button on Mobile / Tablet */}
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close menu"
            title="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation Sections */}
      <nav className="p-3 flex-1 overflow-y-auto scrollbar-none">
        {renderNavGroup('Overview', overviewItems)}
        {renderNavGroup('Operations', operationsItems)}
        {renderNavGroup('Administration', adminItems)}

        {/* Customer Portal Switcher for Mobile/Tablet in Drawer */}
        <div className="pt-2 mt-2 border-t border-white/5 lg:hidden">
          <button
            onClick={() => {
              if (onClose) onClose();
              setMode('customer');
            }}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-neutral-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              <ExternalLink className="w-4 h-4 text-red-400" />
              <span>Customer Showroom</span>
            </span>
            <span className="text-[10px] text-neutral-500 font-mono">Exit Portal</span>
          </button>
        </div>
      </nav>

      {/* User Profile Footer */}
      <div className="p-3 border-t border-white/5 bg-[#070707] flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-full bg-red-500/20 border border-red-500/30 text-red-400 font-bold text-xs flex items-center justify-center shrink-0">
            {(authUser?.name || currentUser?.name || 'A').charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-white truncate">
              {authUser?.name || currentUser?.name || 'Admin User'}
            </div>
            <div className="text-[10px] text-neutral-500 truncate flex items-center gap-1">
              <span className="capitalize">{authUser?.role || currentUser?.role || 'Staff'}</span>
              {authUser?.isDemo && <span className="text-[9px] text-red-400 font-mono">(Demo)</span>}
            </div>
          </div>
        </div>

        <button
          onClick={signOutUser}
          title="Sign Out"
          className="p-1.5 rounded-lg text-neutral-500 hover:text-red-400 hover:bg-white/5 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>

    </aside>
  );
};
