import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Lead, LeadStatus } from '../../types';
import { StatusBadge } from '../common/Badge';
import {
  Users,
  Search,
  Plus,
  Filter,
  UserCheck,
  Calendar,
  IndianRupee,
  Trash2,
  Edit2,
  Mail,
  Phone,
  Car,
  X,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatINR, formatINRLakh } from '../../utils/formatters';

export const LeadsView: React.FC = () => {
  const {
    leads,
    vehicles,
    employees,
    addLead,
    updateLead,
    deleteLead,
    convertLeadToCustomer,
    setDealerTab,
    setTestDriveVehicle,
    setIsTestDriveModalOpen
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<string>('all');

  // Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [source, setSource] = useState<string>('Website');
  const [interestedVehicleId, setInterestedVehicleId] = useState<string>('');
  const [budgetMin, setBudgetMin] = useState<number>(50000);
  const [budgetMax, setBudgetMax] = useState<number>(150000);
  const [status, setStatus] = useState<LeadStatus>('New');
  const [assignedEmployeeId, setAssignedEmployeeId] = useState<string>('');
  const [notes, setNotes] = useState('');

  const filteredLeads = leads.filter((l) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.phone.includes(q) ||
        (l.notes && l.notes.toLowerCase().includes(q));
      if (!match) return false;
    }
    if (statusFilter !== 'all' && l.status !== statusFilter) return false;
    if (sourceFilter !== 'all' && l.source !== sourceFilter) return false;
    return true;
  });

  const handleOpenAdd = () => {
    setName('');
    setEmail('');
    setPhone('');
    setSource('Website');
    setInterestedVehicleId(vehicles[0]?.id || '');
    setBudgetMin(50000);
    setBudgetMax(150000);
    setStatus('New');
    setAssignedEmployeeId(employees[2]?.id || employees[0]?.id || '');
    setNotes('');
    setEditingLead(null);
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (lead: Lead) => {
    setEditingLead(lead);
    setName(lead.name);
    setEmail(lead.email);
    setPhone(lead.phone);
    setSource(lead.source);
    setInterestedVehicleId(lead.interestedVehicleId || '');
    setBudgetMin(lead.budgetMin || 50000);
    setBudgetMax(lead.budgetMax || 150000);
    setStatus(lead.status);
    setAssignedEmployeeId(lead.assignedEmployeeId || '');
    setNotes(lead.notes || '');
    setIsAddModalOpen(true);
  };

  const handleSaveLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingLead) {
      await updateLead(editingLead.id, {
        name,
        email,
        phone,
        source: source as any,
        interestedVehicleId: interestedVehicleId || undefined,
        budgetMin,
        budgetMax,
        status,
        assignedEmployeeId: assignedEmployeeId || undefined,
        notes
      });
    } else {
      await addLead({
        name,
        email,
        phone,
        source: source as any,
        interestedVehicleId: interestedVehicleId || undefined,
        budgetMin,
        budgetMax,
        status,
        assignedEmployeeId: assignedEmployeeId || undefined,
        notes
      });
    }
    setIsAddModalOpen(false);
  };

  const handleScheduleDrive = (lead: Lead) => {
    const car = vehicles.find((v) => v.id === lead.interestedVehicleId) || vehicles[0];
    setTestDriveVehicle(car);
    setIsTestDriveModalOpen(true);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 text-neutral-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">Leads & Inquiries CRM</h2>
          <p className="text-xs text-neutral-400 mt-1">
            Capture, qualify, and convert buyer inquiries into VIP showroom test drives and closed sales.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-bold text-xs shadow-lg shadow-red-600/25 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Lead</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="glass-card rounded-2xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shadow-lg">
        
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search leads by name, email, phone, notes..."
            className="w-full glass-input rounded-xl pl-10 pr-4 py-2 text-white text-xs outline-none focus:border-orange-500 font-mono"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="glass-input rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-orange-500 font-mono"
          >
            <option value="all" className="bg-[#121212] text-white">All Statuses ({leads.length})</option>
            <option value="New" className="bg-[#121212] text-white">New</option>
            <option value="Contacted" className="bg-[#121212] text-white">Contacted</option>
            <option value="Qualified" className="bg-[#121212] text-white">Qualified</option>
            <option value="Lost" className="bg-[#121212] text-white">Lost</option>
          </select>

          {/* Source Filter */}
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="glass-input rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-orange-500 font-mono"
          >
            <option value="all" className="bg-[#121212] text-white">All Sources</option>
            <option value="AI Concierge" className="bg-[#121212] text-white">AI Concierge</option>
            <option value="Website" className="bg-[#121212] text-white">Website</option>
            <option value="Walk-in" className="bg-[#121212] text-white">Walk-in</option>
            <option value="Referral" className="bg-[#121212] text-white">Referral</option>
            <option value="Phone" className="bg-[#121212] text-white">Phone</option>
          </select>
        </div>

      </div>

      {/* Leads Table */}
      <div className="glass-panel rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="glass-header text-neutral-400 uppercase tracking-wider font-semibold text-[10px] font-mono">
              <tr>
                <th className="py-3.5 px-4">Lead & Contact</th>
                <th className="py-3.5 px-4">Source</th>
                <th className="py-3.5 px-4">Interested Vehicle</th>
                <th className="py-3.5 px-4">Budget Range</th>
                <th className="py-3.5 px-4">AI Score</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Assigned Rep</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredLeads.map((lead) => {
                const car = vehicles.find((v) => v.id === lead.interestedVehicleId);
                const rep = employees.find((e) => e.id === lead.assignedEmployeeId);

                return (
                  <tr key={lead.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-bold text-white text-xs sm:text-sm">{lead.name}</div>
                      <div className="text-neutral-400 text-[11px] flex items-center gap-2 mt-0.5 font-mono">
                        <span className="flex items-center gap-1">
                          <Mail className="w-3 h-3 text-neutral-400" />
                          {lead.email}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3 text-neutral-400" />
                          {lead.phone}
                        </span>
                      </div>
                      {lead.notes && (
                        <div className="text-[11px] text-neutral-400 mt-1 italic line-clamp-1">
                          "{lead.notes}"
                        </div>
                      )}
                    </td>

                    <td className="py-4 px-4">
                      <span className="px-2 py-0.5 rounded-md bg-white/5 text-neutral-300 border border-white/10 font-mono font-medium text-[11px]">
                        {lead.source}
                      </span>
                    </td>

                    <td className="py-4 px-4">
                      {car ? (
                        <div className="flex items-center gap-2">
                          <img
                            src={car.images[0]}
                            alt={car.model}
                            className="w-10 h-7 object-cover rounded bg-black"
                          />
                          <div>
                            <div className="font-bold text-white text-[11px]">
                              {car.year} {car.make} {car.model}
                            </div>
                            <div className="text-[10px] text-orange-400 font-mono">
                              {formatINR(car.price)} ({formatINRLakh(car.price)})
                            </div>
                          </div>
                        </div>
                      ) : (
                        <span className="text-neutral-500 italic">General Inquiry</span>
                      )}
                    </td>

                    <td className="py-4 px-4 font-mono font-medium text-neutral-300">
                      {lead.budgetMin && lead.budgetMax
                        ? `${formatINRLakh(lead.budgetMin)} – ${formatINRLakh(lead.budgetMax)}`
                        : 'Flexible'}
                    </td>

                    <td className="py-4 px-4">
                      <span
                        className={`font-mono font-bold px-2 py-0.5 rounded text-[11px] border ${
                          lead.score >= 80
                            ? 'bg-purple-500/10 text-purple-400 border-purple-500/30'
                            : lead.score >= 60
                            ? 'bg-orange-500/10 text-orange-400 border-orange-500/30'
                            : 'bg-white/5 text-neutral-400 border-white/10'
                        }`}
                      >
                        {lead.score} / 100
                      </span>
                    </td>

                    <td className="py-4 px-4">
                      <StatusBadge status={lead.status} size="sm" />
                    </td>

                    <td className="py-4 px-4 text-neutral-300 font-medium">
                      {rep ? rep.name : <span className="text-neutral-500">Unassigned</span>}
                    </td>

                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* Quick Convert to Customer */}
                        <button
                          onClick={() => convertLeadToCustomer(lead.id)}
                          className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 transition-colors cursor-pointer"
                          title="Convert to Registered Customer"
                        >
                          <UserCheck className="w-3.5 h-3.5" />
                        </button>

                        {/* Schedule Test Drive */}
                        <button
                          onClick={() => handleScheduleDrive(lead)}
                          className="p-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 transition-colors cursor-pointer"
                          title="Schedule Test Drive"
                        >
                          <Calendar className="w-3.5 h-3.5" />
                        </button>

                        {/* Edit */}
                        <button
                          onClick={() => handleOpenEdit(lead)}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                          title="Edit Lead Details"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() => deleteLead(lead.id)}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 hover:text-red-400 border border-white/10 text-neutral-400 transition-colors cursor-pointer"
                          title="Delete Lead"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Lead Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto glass-modal-backdrop flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
            >
              <div className="glass-header px-6 py-4 flex items-center justify-between">
                <h3 className="font-black text-white text-base uppercase font-mono">
                  {editingLead ? 'Edit Lead Profile' : 'Add New Inbound Lead'}
                </h3>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveLead} className="p-6 space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Lead Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Inquiry Source</label>
                    <select
                      value={source}
                      onChange={(e) => setSource(e.target.value)}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    >
                      <option value="Website" className="bg-[#121212] text-white">Website Showroom</option>
                      <option value="AI Concierge" className="bg-[#121212] text-white">AI Concierge</option>
                      <option value="Walk-in" className="bg-[#121212] text-white">Showroom Walk-in</option>
                      <option value="Referral" className="bg-[#121212] text-white">VIP Referral</option>
                      <option value="Phone" className="bg-[#121212] text-white">Phone Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-400 mb-1 font-medium font-mono">Interested Vehicle</label>
                  <select
                    value={interestedVehicleId}
                    onChange={(e) => setInterestedVehicleId(e.target.value)}
                    className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                  >
                    <option value="" className="bg-[#121212] text-white">-- No specific car selected --</option>
                    {vehicles.map((v) => (
                      <option key={v.id} value={v.id} className="bg-[#121212] text-white">
                        {v.year} {v.make} {v.model} ({formatINR(v.price)})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as any)}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    >
                      <option value="New" className="bg-[#121212] text-white">New</option>
                      <option value="Contacted" className="bg-[#121212] text-white">Contacted</option>
                      <option value="Qualified" className="bg-[#121212] text-white">Qualified</option>
                      <option value="Lost" className="bg-[#121212] text-white">Lost</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Assign Consultant</label>
                    <select
                      value={assignedEmployeeId}
                      onChange={(e) => setAssignedEmployeeId(e.target.value)}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    >
                      <option value="" className="bg-[#121212] text-white">Unassigned</option>
                      {employees.map((e) => (
                        <option key={e.id} value={e.id} className="bg-[#121212] text-white">
                          {e.name} ({e.role})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-400 mb-1 font-medium font-mono">Lead Notes & Trade-In Info</label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Customer notes, trade-in vehicle details, preferred contact times..."
                    className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                  />
                </div>

                <div className="pt-4 border-t border-white/10 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 rounded-xl font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 accent-gradient hover:opacity-90 text-white rounded-xl font-bold uppercase tracking-wider cursor-pointer shadow-md glow-red"
                  >
                    Save Lead
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
