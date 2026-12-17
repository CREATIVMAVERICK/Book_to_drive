import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, Bell, Zap, Palette, Shield, Building2, Save } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { settings, updateSettings, showToast } = useApp();

  const [activeTab, setActiveTab] = useState<'general' | 'notifications' | 'automations' | 'appearance' | 'security'>('general');
  const [formData, setFormData] = useState({
    name: settings.name || 'BookToDrive India',
    website: settings.website || 'www.booktodrive.in',
    email: settings.email || 'sales@booktodrive.in',
    phone: settings.phone || '+91 98111 23456',
    address: settings.address ? `${settings.address}, ${settings.city}, ${settings.state} ${settings.zip}` : 'Plot 45, Udyog Vihar Phase 4, Gurugram, Delhi NCR 122015'
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSettings({
      name: formData.name,
      website: formData.website,
      email: formData.email,
      phone: formData.phone
    });
    showToast('Dealership profile updated successfully!', 'success');
  };

  const tabs = [
    { id: 'general' as const, label: 'General', icon: Settings },
    { id: 'notifications' as const, label: 'Notifications', icon: Bell },
    { id: 'automations' as const, label: 'Automations', icon: Zap },
    { id: 'appearance' as const, label: 'Appearance', icon: Palette },
    { id: 'security' as const, label: 'Security', icon: Shield }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Settings</h1>
        <p className="text-xs text-neutral-400 mt-0.5">Manage your dealership configuration</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Settings Navigation Tabs (PDF Page 18 Left) */}
        <div className="lg:col-span-3 space-y-1">
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#E53E3E] text-white shadow-md shadow-red-900/30'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Settings Content Area (PDF Page 18 Right) */}
        <div className="lg:col-span-9 glass-panel rounded-2xl p-6 border border-white/10 space-y-6">
          
          <div className="flex items-center gap-2 text-sm font-bold text-white pb-4 border-b border-white/5">
            <Building2 className="w-4 h-4 text-red-400" />
            <span>Dealership Profile</span>
          </div>

          {/* Profile Header Card */}
          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#141414] border border-white/5">
            <div className="w-12 h-12 rounded-xl bg-[#E53E3E] text-white font-black text-sm flex items-center justify-center shadow-md shadow-red-900/30">
              BTD
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">BookToDrive India</h3>
              <p className="text-[11px] text-neutral-400">
                Dealer Operations & CRM Portal • Certified Dealership Hub
              </p>
            </div>
          </div>

          {/* Form Fields */}
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Dealership Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#141414] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Website
                </label>
                <input
                  type="text"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="w-full bg-[#141414] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#141414] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Phone
                </label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#141414] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                Address
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full bg-[#141414] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E53E3E] hover:bg-red-600 text-white text-xs font-semibold shadow-md shadow-red-900/30 transition-all cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Changes</span>
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};
