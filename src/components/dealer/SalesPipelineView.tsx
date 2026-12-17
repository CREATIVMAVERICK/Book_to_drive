import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sale, SaleStatus } from '../../types';
import { StatusBadge } from '../common/Badge';
import {
  TrendingUp,
  Plus,
  ArrowRight,
  ArrowLeft,
  IndianRupee,
  User,
  Car,
  Calendar,
  Trash2,
  Edit2,
  X,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatINR, formatINRLakh } from '../../utils/formatters';

export const SalesPipelineView: React.FC = () => {
  const {
    sales,
    vehicles,
    customers,
    employees,
    addSale,
    updateSale,
    deleteSale,
    currentUser
  } = useApp();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingSale, setEditingSale] = useState<Sale | null>(null);

  // Form State
  const [vehicleId, setVehicleId] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [salePrice, setSalePrice] = useState<number>(100000);
  const [tradeInAllowance, setTradeInAllowance] = useState<number>(0);
  const [downPayment, setDownPayment] = useState<number>(20000);
  const [status, setStatus] = useState<SaleStatus>('New Deal');
  const [paymentType, setPaymentType] = useState<'Cash' | 'Finance' | 'Lease'>('Finance');
  const [notes, setNotes] = useState('');

  const stages: SaleStatus[] = [
    'New Deal',
    'Negotiation',
    'Finance',
    'Approved',
    'Ready for Delivery',
    'Delivered'
  ];

  const handleOpenAdd = () => {
    const avail = vehicles.find((v) => v.status === 'available') || vehicles[0];
    setVehicleId(avail?.id || '');
    setCustomerId(customers[0]?.id || '');
    setEmployeeId(currentUser.id);
    setSalePrice(avail?.price || 100000);
    setTradeInAllowance(0);
    setDownPayment(20000);
    setStatus('New Deal');
    setPaymentType('Finance');
    setNotes('');
    setEditingSale(null);
    setIsAddModalOpen(true);
  };

  const handleVehicleChange = (vId: string) => {
    setVehicleId(vId);
    const car = vehicles.find((v) => v.id === vId);
    if (car) {
      setSalePrice(car.price);
      setDownPayment(Math.round(car.price * 0.2));
    }
  };

  const handleSaveSale = async (e: React.FormEvent) => {
    e.preventDefault();
    const tax = (salePrice - tradeInAllowance) * 0.08625;
    const fees = 1200;
    const totalAmount = Math.round(salePrice - tradeInAllowance + tax + fees);

    const saleData: Partial<Sale> = {
      vehicleId,
      customerId,
      employeeId,
      salePrice: Number(salePrice),
      tradeInAllowance: Number(tradeInAllowance),
      downPayment: Number(downPayment),
      taxRate: 0.08625,
      fees,
      totalAmount,
      status,
      paymentType,
      notes
    };

    if (editingSale) {
      await updateSale(editingSale.id, saleData);
    } else {
      await addSale(saleData);
    }
    setIsAddModalOpen(false);
  };

  const handleMoveStage = async (sale: Sale, direction: 'forward' | 'backward') => {
    const currentIndex = stages.indexOf(sale.status);
    if (direction === 'forward' && currentIndex < stages.length - 1) {
      await updateSale(sale.id, { status: stages[currentIndex + 1] });
    } else if (direction === 'backward' && currentIndex > 0) {
      await updateSale(sale.id, { status: stages[currentIndex - 1] });
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 text-neutral-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">Deal Flow & Sales Pipeline</h2>
          <p className="text-xs text-neutral-400 mt-1">
            Visual Kanban board to track negotiations, trade-ins, F&I approvals, and customer vehicle deliveries.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-bold text-xs shadow-lg shadow-red-600/25 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Deal</span>
        </button>
      </div>

      {/* Kanban Board Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 overflow-x-auto pb-4">
        {stages.map((stage) => {
          const stageSales = sales.filter((s) => s.status === stage);
          const stageTotal = stageSales.reduce((sum, s) => sum + s.totalAmount, 0);

          return (
            <div
              key={stage}
              className="bg-[#121212] border border-neutral-800/90 rounded-2xl p-3 flex flex-col justify-between min-h-[580px]"
            >
              {/* Column Header */}
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
                  <span className="text-xs font-bold text-white truncate">{stage}</span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-neutral-800 text-orange-400 border border-neutral-700">
                    {stageSales.length}
                  </span>
                </div>
                <div className="text-[10px] font-mono text-neutral-400 mt-1 mb-3">
                  {formatINRLakh(stageTotal)} volume
                </div>

                {/* Cards List */}
                <div className="space-y-3">
                  {stageSales.map((sale) => {
                    const car = vehicles.find((v) => v.id === sale.vehicleId);
                    const cust = customers.find((c) => c.id === sale.customerId);
                    const rep = employees.find((e) => e.id === sale.employeeId);

                    return (
                      <div
                        key={sale.id}
                        className="bg-[#181818] hover:bg-[#1E1E1E] border border-neutral-700/80 hover:border-orange-500/50 rounded-xl p-3 space-y-2 transition-all shadow-md group"
                      >
                        <div className="flex items-start justify-between">
                          <span className="font-mono text-[10px] font-bold text-orange-400">
                            {sale.dealNumber}
                          </span>
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-neutral-900 text-neutral-300 border border-neutral-800">
                            {sale.paymentType}
                          </span>
                        </div>

                        {/* Car thumbnail & info */}
                        {car && (
                          <div className="flex items-center gap-2">
                            <img
                              src={car.images[0]}
                              alt={car.model}
                              className="w-10 h-8 object-cover rounded bg-black shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="font-bold text-white text-[11px] truncate">
                                {car.year} {car.make} {car.model}
                              </div>
                              <div className="text-[10px] text-neutral-400 font-mono">
                                {formatINR(car.price)}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Customer */}
                        <div className="text-[11px] text-neutral-300 flex items-center gap-1">
                          <User className="w-3 h-3 text-neutral-400" />
                          <span className="font-medium truncate">{cust ? cust.name : 'Customer'}</span>
                        </div>

                        {/* Deal Value */}
                        <div className="pt-2 border-t border-neutral-800/80 flex items-baseline justify-between text-xs">
                          <span className="text-[10px] text-neutral-400">Total Deal</span>
                          <span className="font-mono font-bold text-emerald-400">
                            {formatINR(sale.totalAmount)}
                          </span>
                        </div>

                        {/* Stage Mover Buttons */}
                        <div className="flex items-center justify-between pt-1 text-neutral-400">
                          <button
                            disabled={stage === 'New Deal'}
                            onClick={() => handleMoveStage(sale, 'backward')}
                            className="p-1 hover:text-white disabled:opacity-20 cursor-pointer"
                            title="Move back"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => deleteSale(sale.id)}
                            className="p-1 hover:text-red-400 text-neutral-400 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                            title="Delete Deal"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>

                          <button
                            disabled={stage === 'Delivered'}
                            onClick={() => handleMoveStage(sale, 'forward')}
                            className="p-1 text-orange-400 hover:text-orange-300 disabled:opacity-20 cursor-pointer"
                            title="Advance stage"
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Quick Add for this stage */}
              <div className="pt-3 border-t border-neutral-800/80 mt-3">
                <button
                  onClick={handleOpenAdd}
                  className="w-full py-1.5 rounded-lg bg-[#181818] hover:bg-neutral-800 border border-neutral-800 text-[10px] font-semibold text-neutral-400 hover:text-white transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Deal</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Deal Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#121212] border border-neutral-800 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl my-6"
            >
              <div className="bg-[#161616] border-b border-neutral-800 px-6 py-4 flex items-center justify-between">
                <h3 className="font-bold text-white text-base">Create Pipeline Deal</h3>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveSale} className="p-6 space-y-4 text-xs">
                <div>
                  <label className="block text-neutral-400 mb-1 font-medium">Vehicle *</label>
                  <select
                    value={vehicleId}
                    onChange={(e) => handleVehicleChange(e.target.value)}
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
                    <label className="block text-neutral-400 mb-1 font-medium">Customer *</label>
                    <select
                      value={customerId}
                      onChange={(e) => setCustomerId(e.target.value)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    >
                      {customers.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.phone})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Sales Consultant</label>
                    <select
                      value={employeeId}
                      onChange={(e) => setEmployeeId(e.target.value)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    >
                      {employees.map((e) => (
                        <option key={e.id} value={e.id}>
                          {e.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Agreed Sale Price (₹ INR)</label>
                    <input
                      type="number"
                      required
                      value={salePrice}
                      onChange={(e) => setSalePrice(Number(e.target.value))}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Trade-In Exchange (₹)</label>
                    <input
                      type="number"
                      value={tradeInAllowance}
                      onChange={(e) => setTradeInAllowance(Number(e.target.value))}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Down Payment (₹)</label>
                    <input
                      type="number"
                      value={downPayment}
                      onChange={(e) => setDownPayment(Number(e.target.value))}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Payment Type</label>
                    <select
                      value={paymentType}
                      onChange={(e) => setPaymentType(e.target.value as any)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    >
                      <option value="Finance">Finance Loan</option>
                      <option value="Lease">Lease Contract</option>
                      <option value="Cash">Cash Wire</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Pipeline Stage</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as any)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    >
                      {stages.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-400 mb-1 font-medium">Deal Notes</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Trade-in VIN, special delivery requests, lender stipulations..."
                    className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                  />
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
                    Save Deal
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
