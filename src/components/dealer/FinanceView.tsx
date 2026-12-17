import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FinanceApp, FinanceStatus } from '../../types';
import { StatusBadge } from '../common/Badge';
import {
  IndianRupee,
  Calculator,
  Plus,
  Search,
  CheckCircle2,
  XCircle,
  Building2,
  CreditCard,
  User,
  Car,
  Trash2,
  Edit2,
  X,
  FileCheck,
  ShieldCheck,
  Percent
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatINR, formatINRLakh } from '../../utils/formatters';

export const FinanceView: React.FC = () => {
  const {
    financeApps,
    vehicles,
    customers,
    addFinanceApp,
    updateFinanceApp,
    deleteFinanceApp
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form State
  const [vehicleId, setVehicleId] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [annualIncome, setAnnualIncome] = useState<number>(1800000);
  const [employmentStatus, setEmploymentStatus] = useState('Employed');
  const [loanAmount, setLoanAmount] = useState<number>(900000);
  const [downPayment, setDownPayment] = useState<number>(300000);
  const [termMonths, setTermMonths] = useState<number>(48);
  const [interestRate, setInterestRate] = useState<number>(8.25);
  const [lender, setLender] = useState('HDFC Auto Finance Premier');
  const [status, setStatus] = useState<FinanceStatus>('Submitted');

  // Interactive Live Calculator in Side Panel
  const [calcVehiclePrice, setCalcVehiclePrice] = useState<number>(1450000);
  const [calcDown, setCalcDown] = useState<number>(300000);
  const [calcTrade, setCalcTrade] = useState<number>(150000);
  const [calcRate, setCalcRate] = useState<number>(8.25);
  const [calcTerm, setCalcTerm] = useState<number>(48);

  const financedAmt = Math.max(0, calcVehiclePrice - calcDown - calcTrade);
  const monthlyRate = calcRate / 100 / 12;
  const estimatedMonthly =
    monthlyRate > 0
      ? (financedAmt * (monthlyRate * Math.pow(1 + monthlyRate, calcTerm))) /
        (Math.pow(1 + monthlyRate, calcTerm) - 1)
      : financedAmt / calcTerm;

  const filteredApps = financeApps.filter((app) => {
    const cust = customers.find((c) => c.id === app.customerId);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        (cust && cust.name.toLowerCase().includes(q)) ||
        (app.lender && app.lender.toLowerCase().includes(q)) ||
        app.employmentStatus.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (statusFilter !== 'all' && app.status !== statusFilter) return false;
    return true;
  });

  const handleOpenAdd = () => {
    const car = vehicles[0];
    setVehicleId(car?.id || '');
    setCustomerId(customers[0]?.id || '');
    setAnnualIncome(1800000);
    setEmploymentStatus('Employed');
    setLoanAmount(car ? Math.round(car.price * 0.8) : 800000);
    setDownPayment(car ? Math.round(car.price * 0.2) : 200000);
    setTermMonths(48);
    setInterestRate(8.25);
    setLender('HDFC Auto Finance Premier');
    setStatus('Submitted');
    setIsAddModalOpen(true);
  };

  const handleSaveApp = async (e: React.FormEvent) => {
    e.preventDefault();
    const monthlyPayment = Math.round(
      (loanAmount * ((interestRate / 100 / 12) * Math.pow(1 + interestRate / 100 / 12, termMonths))) /
        (Math.pow(1 + interestRate / 100 / 12, termMonths) - 1)
    );

    await addFinanceApp({
      customerId,
      vehicleId,
      annualIncome,
      employer: employmentStatus,
      requestedAmount: loanAmount,
      loanAmount,
      downPayment,
      termMonths,
      interestRate,
      monthlyPayment,
      lenderName: lender,
      lender,
      status
    });
    setIsAddModalOpen(false);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 text-neutral-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">Finance & Insurance (F&I) Office</h2>
          <p className="text-xs text-neutral-400 mt-1">
            Lender credit decisions, prime tier loan originations, and real-time payment calculations.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-bold text-xs shadow-lg shadow-red-600/25 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Credit Application</span>
        </button>
      </div>

      {/* Top F&I Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-[#141414] border border-neutral-800 rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">Origination Volume</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <span className="font-bold">₹</span>
            </div>
          </div>
          <div className="text-2xl font-black text-white font-mono">
            {formatINRLakh(financeApps.reduce((sum, a) => sum + (a.loanAmount || a.requestedAmount || 0), 0))}
          </div>
          <div className="text-xs text-neutral-400 mt-1">Across {financeApps.length} active credit files</div>
        </div>

        <div className="bg-[#141414] border border-neutral-800 rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">Approval Rate</span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-white font-mono">
            {Math.round((financeApps.filter((a) => a.status === 'Approved').length / (financeApps.length || 1)) * 100)}%
          </div>
          <div className="text-xs text-neutral-400 mt-1">Prime & Super Prime Tier Lending</div>
        </div>

        <div className="bg-[#141414] border border-neutral-800 rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">Partner Banks & NBFCs</span>
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xs text-neutral-300 space-y-1">
            <div className="flex justify-between"><span>HDFC Bank:</span> <strong className="text-orange-400 font-mono">8.50% p.a.</strong></div>
            <div className="flex justify-between"><span>SBI / ICICI:</span> <strong className="text-orange-400 font-mono">8.75% p.a.</strong></div>
          </div>
        </div>

      </div>

      {/* Main Content Grid: F&I Table & Live Deal Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Table of Applications */}
        <div className="lg:col-span-8 bg-[#141414] border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between">
          <div>
            <div className="p-4 border-b border-neutral-800 flex items-center justify-between gap-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search applications..."
                  className="w-full bg-[#0E0E0E] border border-neutral-700 rounded-xl pl-10 pr-4 py-1.5 text-white text-xs outline-none focus:border-orange-500"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-[#0E0E0E] border border-neutral-700 rounded-xl px-3 py-1.5 text-white text-xs outline-none focus:border-orange-500"
              >
                <option value="all">All ({financeApps.length})</option>
                <option value="Approved">Approved</option>
                <option value="Submitted">Submitted</option>
                <option value="Under Review">Under Review</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#181818] border-b border-neutral-800 text-neutral-400 uppercase tracking-wider font-semibold text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Applicant & Vehicle</th>
                    <th className="py-3 px-4">Lender</th>
                    <th className="py-3 px-4">Loan Terms</th>
                    <th className="py-3 px-4">Est. Monthly</th>
                    <th className="py-3 px-4">Decision</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/80">
                  {filteredApps.map((app) => {
                    const cust = customers.find((c) => c.id === app.customerId);
                    const car = vehicles.find((v) => v.id === app.vehicleId);

                    return (
                      <tr key={app.id} className="hover:bg-[#181818]/60 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-white text-xs">{cust ? cust.name : 'Applicant'}</div>
                          <div className="text-[11px] text-neutral-400">
                            {car ? `${car.year} ${car.make} ${car.model}` : 'Vehicle'}
                          </div>
                        </td>

                        <td className="py-3.5 px-4 font-medium text-neutral-300">
                          {app.lenderName || app.lender || 'Prime Pool'}
                        </td>

                        <td className="py-3.5 px-4 font-mono text-[11px]">
                          <div className="text-white">
                            {formatINR(app.requestedAmount ?? app.loanAmount ?? 0)} loan
                          </div>
                          <div className="text-neutral-400">{app.termMonths} mo @ {app.interestRate}% APR</div>
                        </td>

                        <td className="py-3.5 px-4 font-mono font-bold text-emerald-400 text-xs">
                          {formatINR(app.monthlyPayment ?? 0)}/mo
                        </td>

                        <td className="py-3.5 px-4">
                          <select
                            value={app.status}
                            onChange={(e) => updateFinanceApp(app.id, { status: e.target.value as any })}
                            className={`text-xs font-bold rounded-lg px-2 py-0.5 border outline-none cursor-pointer ${
                              app.status === 'Approved'
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                : app.status === 'Under Review'
                                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                                : 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                            }`}
                          >
                            <option value="Submitted" className="bg-[#181818] text-white">Submitted</option>
                            <option value="Under Review" className="bg-[#181818] text-white">Under Review</option>
                            <option value="Approved" className="bg-[#181818] text-white">Approved</option>
                            <option value="Rejected" className="bg-[#181818] text-white">Rejected</option>
                          </select>
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => deleteFinanceApp(app.id)}
                            className="p-1.5 rounded-lg bg-neutral-800 hover:bg-red-500/20 text-neutral-400 hover:text-red-400 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Live F&I Payment Calculator Box */}
        <div className="lg:col-span-4 bg-[#141414] border border-neutral-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-neutral-800">
            <Calculator className="w-4 h-4 text-orange-400" />
            <h3 className="font-bold text-white text-sm uppercase tracking-wider">
              Showroom Deal Calculator
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-neutral-400 mb-1 font-medium">Vehicle Price (₹)</label>
              <input
                type="number"
                value={calcVehiclePrice}
                onChange={(e) => setCalcVehiclePrice(Number(e.target.value))}
                className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-neutral-400 mb-1 font-medium">Down (₹)</label>
                <input
                  type="number"
                  value={calcDown}
                  onChange={(e) => setCalcDown(Number(e.target.value))}
                  className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono outline-none"
                />
              </div>
              <div>
                <label className="block text-neutral-400 mb-1 font-medium">Trade Allowance (₹)</label>
                <input
                  type="number"
                  value={calcTrade}
                  onChange={(e) => setCalcTrade(Number(e.target.value))}
                  className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-neutral-400 mb-1 font-medium">Interest Rate (% p.a.)</label>
                <input
                  type="number"
                  step="0.1"
                  value={calcRate}
                  onChange={(e) => setCalcRate(Number(e.target.value))}
                  className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono outline-none"
                />
              </div>
              <div>
                <label className="block text-neutral-400 mb-1 font-medium">Tenure (Months)</label>
                <select
                  value={calcTerm}
                  onChange={(e) => setCalcTerm(Number(e.target.value))}
                  className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none"
                >
                  <option value={36}>36 Months</option>
                  <option value={48}>48 Months</option>
                  <option value={60}>60 Months</option>
                  <option value={72}>72 Months</option>
                  <option value={84}>84 Months</option>
                </select>
              </div>
            </div>

            {/* Calculated Payment Display */}
            <div className="mt-4 p-4 rounded-2xl bg-gradient-to-br from-neutral-900 to-[#181818] border border-orange-500/30 text-center">
              <div className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider">
                Estimated Monthly EMI
              </div>
              <div className="text-3xl font-black text-orange-400 font-mono mt-1">
                {formatINR(Math.round(estimatedMonthly))}
                <span className="text-xs text-neutral-400 font-normal"> /mo</span>
              </div>
              <div className="text-[11px] text-neutral-400 mt-2">
                Financed Principal: <strong className="text-white">{formatINR(financedAmt)}</strong>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Add Modal */}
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
                <h3 className="font-bold text-white text-base">New F&I Credit Application</h3>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveApp} className="p-6 space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Customer *</label>
                    <select
                      value={customerId}
                      onChange={(e) => setCustomerId(e.target.value)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    >
                      {customers.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Vehicle *</label>
                    <select
                      value={vehicleId}
                      onChange={(e) => setVehicleId(e.target.value)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    >
                      {vehicles.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.year} {v.make} {v.model}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Annual Income (₹)</label>
                    <input
                      type="number"
                      required
                      value={annualIncome}
                      onChange={(e) => setAnnualIncome(Number(e.target.value))}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Employment Status</label>
                    <select
                      value={employmentStatus}
                      onChange={(e) => setEmploymentStatus(e.target.value)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    >
                      <option value="Employed">Salaried (Full-Time)</option>
                      <option value="Self-Employed">Self-Employed / Business Owner</option>
                      <option value="Retired">Retired / Pensioner</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Loan Amount (₹)</label>
                    <input
                      type="number"
                      required
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Down Payment (₹)</label>
                    <input
                      type="number"
                      required
                      value={downPayment}
                      onChange={(e) => setDownPayment(Number(e.target.value))}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Term</label>
                    <select
                      value={termMonths}
                      onChange={(e) => setTermMonths(Number(e.target.value))}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    >
                      <option value={36}>36 mo</option>
                      <option value={48}>48 mo</option>
                      <option value={60}>60 mo</option>
                      <option value={72}>72 mo</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">APR (%)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Lender</label>
                    <input
                      type="text"
                      value={lender}
                      onChange={(e) => setLender(e.target.value)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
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
                    Submit Application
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
