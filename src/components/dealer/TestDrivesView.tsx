import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TestDrive, TestDriveStatus } from '../../types';
import { StatusBadge } from '../common/Badge';
import {
  Calendar,
  Clock,
  Car,
  User,
  Phone,
  Mail,
  Plus,
  Search,
  CheckCircle2,
  XCircle,
  Trash2,
  X,
  FileCheck,
  Shield
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatINR } from '../../utils/formatters';

export const TestDrivesView: React.FC = () => {
  const {
    testDrives,
    vehicles,
    customers,
    employees,
    addTestDrive,
    updateTestDrive,
    deleteTestDrive
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form State
  const [vehicleId, setVehicleId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState('11:00 AM');
  const [driverLicenseNumber, setDriverLicenseNumber] = useState('');
  const [notes, setNotes] = useState('');
  const [assignedEmployeeId, setAssignedEmployeeId] = useState('');

  const filteredDrives = testDrives.filter((td) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        td.customerName.toLowerCase().includes(q) ||
        td.customerEmail.toLowerCase().includes(q) ||
        td.customerPhone.includes(q) ||
        (td.notes && td.notes.toLowerCase().includes(q));
      if (!match) return false;
    }
    if (statusFilter !== 'all' && td.status !== statusFilter) return false;
    return true;
  });

  const handleOpenAdd = () => {
    const car = vehicles.find((v) => v.status === 'available') || vehicles[0];
    setVehicleId(car?.id || '');
    setCustomerName('');
    setCustomerEmail('');
    setCustomerPhone('');
    setDate(new Date().toISOString().split('T')[0]);
    setTimeSlot('11:00 AM');
    setDriverLicenseNumber(`DL${Math.floor(1000000 + Math.random() * 9000000)}`);
    setNotes('Showroom appointment.');
    setAssignedEmployeeId(employees[2]?.id || employees[0]?.id || '');
    setIsAddModalOpen(true);
  };

  const handleSaveDrive = async (e: React.FormEvent) => {
    e.preventDefault();
    await addTestDrive({
      vehicleId,
      customerName,
      customerEmail,
      customerPhone,
      date,
      timeSlot,
      driverLicenseNumber,
      notes,
      assignedEmployeeId,
      status: 'Scheduled'
    });
    setIsAddModalOpen(false);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 text-neutral-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">VIP Test Drive Operations</h2>
          <p className="text-xs text-neutral-400 mt-1">
            Manage showroom driving appointments, customer license verification, route logistics, and handover status.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-bold text-xs shadow-lg shadow-red-600/25 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Book Test Drive</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#141414] border border-neutral-800 rounded-2xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shadow-lg">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search test drives by client name, email, phone..."
            className="w-full bg-[#0E0E0E] border border-neutral-700/80 rounded-xl pl-10 pr-4 py-2 text-white text-xs outline-none focus:border-orange-500"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-[#0E0E0E] border border-neutral-700/80 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-orange-500"
        >
          <option value="all">All Statuses ({testDrives.length})</option>
          <option value="Scheduled">Scheduled</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
          <option value="No Show">No Show</option>
        </select>
      </div>

      {/* Test Drives Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDrives.map((td) => {
          const car = vehicles.find((v) => v.id === td.vehicleId);
          const rep = employees.find((e) => e.id === td.assignedEmployeeId);

          return (
            <div
              key={td.id}
              className="bg-[#141414] border border-neutral-800 hover:border-neutral-700 rounded-2xl p-5 transition-all shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 font-mono font-bold text-xs">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">{td.timeSlot}</div>
                      <div className="text-[11px] text-neutral-400 font-mono">{td.date}</div>
                    </div>
                  </div>

                  <StatusBadge status={td.status} size="sm" />
                </div>

                {/* Car details */}
                {car && (
                  <div className="bg-[#181818] border border-neutral-800 rounded-xl p-3 flex items-center gap-3 mb-4">
                    <img
                      src={car.images[0]}
                      alt={car.model}
                      className="w-12 h-9 object-cover rounded bg-black shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-white text-xs truncate">
                        {car.year} {car.make} {car.model}
                      </div>
                      <div className="text-[11px] text-neutral-400 font-mono">
                        Stock #{car.stockNumber} • {formatINR(car.price)}
                      </div>
                    </div>
                  </div>
                )}

                {/* Client Info */}
                <div className="space-y-1.5 text-xs text-neutral-300">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{td.customerName}</span>
                  </div>
                  <div className="text-neutral-400 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-neutral-400" />
                    <span className="truncate">{td.customerEmail}</span>
                  </div>
                  <div className="text-neutral-400 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{td.customerPhone}</span>
                  </div>
                  {td.driverLicenseNumber && (
                    <div className="text-neutral-400 flex items-center gap-1.5 text-[11px]">
                      <Shield className="w-3.5 h-3.5 text-emerald-400" />
                      <span>DL on File: <strong className="text-neutral-300 font-mono">{td.driverLicenseNumber}</strong></span>
                    </div>
                  )}
                  {td.notes && (
                    <div className="text-[11px] text-neutral-400 italic pt-1 line-clamp-2">
                      "{td.notes}"
                    </div>
                  )}
                </div>
              </div>

              {/* Status Actions */}
              <div className="pt-4 mt-4 border-t border-neutral-800 flex items-center justify-between">
                <div className="text-[11px] text-neutral-400">
                  Rep: <strong className="text-neutral-300">{rep ? rep.name : 'Unassigned'}</strong>
                </div>

                <div className="flex items-center gap-1.5">
                  {td.status === 'Scheduled' && (
                    <>
                      <button
                        onClick={() => updateTestDrive(td.id, { status: 'Completed' })}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                        title="Mark Completed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Completed</span>
                      </button>
                      <button
                        onClick={() => updateTestDrive(td.id, { status: 'Cancelled' })}
                        className="p-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white"
                        title="Cancel Drive"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => deleteTestDrive(td.id)}
                    className="p-1 rounded-lg bg-neutral-800 hover:bg-red-500/20 text-neutral-400 hover:text-red-400"
                    title="Delete Record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Add Test Drive Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#121212] border border-neutral-800 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
            >
              <div className="bg-[#161616] border-b border-neutral-800 px-6 py-4 flex items-center justify-between">
                <h3 className="font-bold text-white text-base">Schedule VIP Test Drive</h3>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveDrive} className="p-6 space-y-4 text-xs">
                <div>
                  <label className="block text-neutral-400 mb-1 font-medium">Select Vehicle *</label>
                  <select
                    value={vehicleId}
                    onChange={(e) => setVehicleId(e.target.value)}
                    className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                  >
                    {vehicles.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.year} {v.make} {v.model} ({formatINR(v.price)})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Client Full Name *</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Driver License #</label>
                    <input
                      type="text"
                      value={driverLicenseNumber}
                      onChange={(e) => setDriverLicenseNumber(e.target.value)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Appointment Date *</label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Time Slot *</label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    >
                      <option value="09:00 AM">09:00 AM</option>
                      <option value="10:30 AM">10:30 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="01:30 PM">01:30 PM</option>
                      <option value="03:00 PM">03:00 PM</option>
                      <option value="04:30 PM">04:30 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-400 mb-1 font-medium">Assign Showroom Consultant</label>
                  <select
                    value={assignedEmployeeId}
                    onChange={(e) => setAssignedEmployeeId(e.target.value)}
                    className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                  >
                    {employees.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.name} ({e.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-4 border-t border-neutral-800 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-xl font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white rounded-xl font-bold cursor-pointer"
                  >
                    Confirm Booking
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
