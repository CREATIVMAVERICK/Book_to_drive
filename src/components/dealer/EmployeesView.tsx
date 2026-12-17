import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Employee, EmployeeRole } from '../../types';
import {
  Users,
  Plus,
  Mail,
  Phone,
  IndianRupee,
  TrendingUp,
  Award,
  Trash2,
  Edit2,
  X,
  Shield,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatINR, formatINRLakh } from '../../utils/formatters';

export const EmployeesView: React.FC = () => {
  const { employees, sales, addEmployee, updateEmployee, deleteEmployee } = useApp();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<EmployeeRole>('Sales Consultant');
  const [commissionRate, setCommissionRate] = useState<number>(3.0);
  const [monthlyTarget, setMonthlyTarget] = useState<number>(300000);

  const handleOpenAdd = () => {
    setName('');
    setEmail('');
    setPhone('');
    setRole('Sales Consultant');
    setCommissionRate(3.0);
    setMonthlyTarget(300000);
    setEditingEmployee(null);
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (emp: Employee) => {
    setEditingEmployee(emp);
    setName(emp.name);
    setEmail(emp.email);
    setPhone(emp.phone);
    setRole(emp.role);
    setCommissionRate(emp.commissionRate || 3.0);
    setMonthlyTarget(emp.monthlyTarget || 300000);
    setIsAddModalOpen(true);
  };

  const handleSaveEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingEmployee) {
      await updateEmployee(editingEmployee.id, {
        name,
        email,
        phone,
        role,
        commissionRate: Number(commissionRate),
        monthlyTarget: Number(monthlyTarget)
      });
    } else {
      await addEmployee({
        name,
        email,
        phone,
        role,
        commissionRate: Number(commissionRate),
        monthlyTarget: Number(monthlyTarget)
      });
    }
    setIsAddModalOpen(false);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 text-neutral-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">Staff & Sales Team Operations</h2>
          <p className="text-xs text-neutral-400 mt-1">
            Manage showroom executives, F&I directors, commission rates, and monthly gross profit performance.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-bold text-xs shadow-lg shadow-red-600/25 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Team Member</span>
        </button>
      </div>

      {/* Staff Directory Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {employees.map((emp) => {
          const empSales = sales.filter((s) => s.employeeId === emp.id);
          const totalVolume = empSales.reduce((sum, s) => sum + s.totalAmount, 0);
          const commissionEarned = Math.round(totalVolume * ((emp.commissionRate || 2.5) / 100));

          return (
            <div
              key={emp.id}
              className="bg-[#141414] border border-neutral-800 hover:border-neutral-700 rounded-3xl p-6 transition-all shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-neutral-800 to-neutral-900 border border-neutral-700 flex items-center justify-center text-white font-extrabold text-base">
                      {emp.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">{emp.name}</h3>
                      <div className="text-xs font-semibold text-orange-400 flex items-center gap-1 mt-0.5">
                        <Briefcase className="w-3 h-3" />
                        <span>{emp.role}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEdit(emp)}
                      className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteEmployee(emp.id)}
                      className="p-1.5 rounded-lg bg-neutral-800 hover:bg-red-500/20 text-neutral-400 hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-neutral-400 py-3 border-y border-neutral-800">
                  <div className="flex items-center gap-2 text-neutral-300">
                    <Mail className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{emp.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-300">
                    <Phone className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{emp.phone}</span>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <div className="bg-[#181818] border border-neutral-800 rounded-xl p-3">
                    <div className="text-[10px] uppercase text-neutral-400 font-semibold">Active Volume</div>
                    <div className="text-sm font-bold text-white font-mono mt-1">
                      {formatINRLakh(totalVolume)}
                    </div>
                    <div className="text-[10px] text-neutral-400 mt-0.5">{empSales.length} closed units</div>
                  </div>

                  <div className="bg-[#181818] border border-neutral-800 rounded-xl p-3">
                    <div className="text-[10px] uppercase text-neutral-400 font-semibold">Est. Commission</div>
                    <div className="text-sm font-bold text-emerald-400 font-mono mt-1">
                      {formatINR(commissionEarned ?? 0)}
                    </div>
                    <div className="text-[10px] text-neutral-400 mt-0.5">{emp.commissionRate}% rate</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-neutral-800 flex items-center justify-between text-xs">
                <span className="text-neutral-400">Monthly Target:</span>
                <span className="font-mono font-bold text-white">
                  {formatINRLakh(emp.monthlyTarget || 2500000)}
                </span>
              </div>

            </div>
          );
        })}
      </div>

      {/* Add / Edit Employee Modal */}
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
                <h3 className="font-bold text-white text-base">
                  {editingEmployee ? 'Edit Team Member' : 'Add Showroom Team Member'}
                </h3>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveEmployee} className="p-6 space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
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
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Role</label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value as EmployeeRole)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    >
                      <option value="General Manager">General Manager</option>
                      <option value="Sales Manager">Sales Manager</option>
                      <option value="Sales Consultant">Sales Consultant</option>
                      <option value="F&I Manager">F&I Manager</option>
                      <option value="Service Advisor">Service Advisor</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Commission Rate (%)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={commissionRate}
                      onChange={(e) => setCommissionRate(Number(e.target.value))}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Monthly Sales Target (₹ INR)</label>
                    <input
                      type="number"
                      value={monthlyTarget}
                      onChange={(e) => setMonthlyTarget(Number(e.target.value))}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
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
                    Save Employee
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
