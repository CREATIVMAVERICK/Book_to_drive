import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Document, DocumentType } from '../../types';
import { StatusBadge } from '../common/Badge';
import {
  FileText,
  Plus,
  Search,
  Download,
  Eye,
  Trash2,
  CheckCircle2,
  Clock,
  ShieldCheck,
  X,
  FileCheck,
  User,
  Car
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const DocumentsView: React.FC = () => {
  const {
    documents,
    sales,
    customers,
    vehicles,
    addDocument,
    updateDocument,
    deleteDocument
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Preview / Add Modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<Document | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [type, setType] = useState<DocumentType>('Contract');
  const [saleId, setSaleId] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [vehicleId, setVehicleId] = useState('');
  const [status, setStatus] = useState<'Draft' | 'Sent' | 'Signed' | 'Archived'>('Signed');
  const [fileUrl, setFileUrl] = useState('/docs/sample-agreement.pdf');

  const filteredDocs = documents.filter((doc) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (!doc.title.toLowerCase().includes(q) && !doc.type.toLowerCase().includes(q)) {
        return false;
      }
    }
    if (typeFilter !== 'all' && doc.type !== typeFilter) return false;
    if (statusFilter !== 'all' && doc.status !== statusFilter) return false;
    return true;
  });

  const handleOpenAdd = () => {
    setTitle('Showroom Purchase Agreement & Bill of Sale');
    setType('Contract');
    setSaleId(sales[0]?.id || '');
    setCustomerId(customers[0]?.id || '');
    setVehicleId(vehicles[0]?.id || '');
    setStatus('Signed');
    setFileUrl('/docs/sample-contract.pdf');
    setIsAddModalOpen(true);
  };

  const handleSaveDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    await addDocument({
      title,
      type,
      saleId: saleId || undefined,
      customerId: customerId || undefined,
      vehicleId: vehicleId || undefined,
      status,
      fileUrl,
      signatureDate: status === 'Signed' ? new Date().toISOString().split('T')[0] : undefined
    });
    setIsAddModalOpen(false);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 text-neutral-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">Contract & Document Vault</h2>
          <p className="text-xs text-neutral-400 mt-1">
            Secure digital repository for purchase contracts, titles, warranties, credit applications, and signed bills of sale.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-bold text-xs shadow-lg shadow-red-600/25 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Document</span>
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
            placeholder="Search documents by title or type..."
            className="w-full bg-[#0E0E0E] border border-neutral-700/80 rounded-xl pl-10 pr-4 py-2 text-white text-xs outline-none focus:border-orange-500"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-[#0E0E0E] border border-neutral-700/80 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-orange-500"
          >
            <option value="all">All Document Types ({documents.length})</option>
            <option value="Contract">Contracts</option>
            <option value="Title">Titles</option>
            <option value="Invoice">Invoices</option>
            <option value="Insurance">Insurance</option>
            <option value="Warranty">Warranty</option>
            <option value="Driver License">Driver License</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#0E0E0E] border border-neutral-700/80 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-orange-500"
          >
            <option value="all">All Sign Statuses</option>
            <option value="Signed">Signed</option>
            <option value="Sent">Sent</option>
            <option value="Draft">Draft</option>
            <option value="Archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocs.map((doc) => {
          const cust = customers.find((c) => c.id === doc.customerId);
          const car = vehicles.find((v) => v.id === doc.vehicleId);

          return (
            <div
              key={doc.id}
              className="bg-[#141414] border border-neutral-800 hover:border-neutral-700 rounded-2xl p-5 transition-all shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
                    <FileText className="w-5 h-5" />
                  </div>
                  <StatusBadge status={doc.status} size="sm" />
                </div>

                <h3 className="font-bold text-white text-sm mb-1 line-clamp-1">{doc.title}</h3>
                <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">
                  {doc.type} Document
                </span>

                <div className="space-y-1 text-xs text-neutral-400 py-3 my-3 border-y border-neutral-800/80">
                  {cust && (
                    <div className="flex items-center gap-1.5 text-neutral-300">
                      <User className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{cust.name}</span>
                    </div>
                  )}
                  {car && (
                    <div className="flex items-center gap-1.5 text-neutral-300">
                      <Car className="w-3.5 h-3.5 text-neutral-400" />
                      <span className="truncate">{car.year} {car.make} {car.model}</span>
                    </div>
                  )}
                  {doc.signatureDate && (
                    <div className="text-[11px] text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Signed on {doc.signatureDate}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
                <button
                  onClick={() => setPreviewDoc(doc)}
                  className="text-xs font-semibold text-orange-400 hover:text-orange-300 flex items-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview Vault File</span>
                </button>

                <button
                  onClick={() => deleteDocument(doc.id)}
                  className="p-1.5 rounded-lg bg-neutral-800 hover:bg-red-500/20 text-neutral-400 hover:text-red-400 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Document Preview Modal */}
      <AnimatePresence>
        {previewDoc && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#121212] border border-neutral-800 rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl"
            >
              <div className="bg-[#161616] border-b border-neutral-800 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <FileCheck className="w-5 h-5 text-orange-400" />
                  <h3 className="font-bold text-white text-sm">{previewDoc.title}</h3>
                </div>
                <button
                  onClick={() => setPreviewDoc(null)}
                  className="p-1.5 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4 text-xs">
                <div className="bg-[#0A0A0A] border border-neutral-800 rounded-2xl p-5 space-y-3 font-mono text-[11px] text-neutral-300">
                  <div className="flex justify-between border-b border-neutral-800 pb-2 text-white font-bold">
                    <span>BOOKTODRIVE OFFICIAL VAULT RECORD</span>
                    <span className="text-emerald-400">STATUS: {previewDoc.status.toUpperCase()}</span>
                  </div>
                  <div>DOCUMENT TYPE: {previewDoc.type}</div>
                  <div>CREATED AT: {previewDoc.createdAt ? new Date(previewDoc.createdAt).toLocaleString() : 'N/A'}</div>
                  {previewDoc.signatureDate && (
                    <div className="text-emerald-400">DIGITALLY SIGNED & HASHED: {previewDoc.signatureDate}</div>
                  )}
                  <p className="text-neutral-400 text-xs mt-3 leading-relaxed font-sans">
                    This document is stored within the certified BookToDrive cryptographic document repository. Includes authenticated state transfer, vehicle identification, warranty riders, and financing disclosures.
                  </p>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => {
                      alert(`Downloading cryptographic PDF: ${previewDoc.title}`);
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white rounded-xl font-bold flex items-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Signed PDF</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Document Modal */}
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
                <h3 className="font-bold text-white text-base">Upload / Register Document</h3>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveDoc} className="p-6 space-y-4 text-xs">
                <div>
                  <label className="block text-neutral-400 mb-1 font-medium">Document Title *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Document Type</label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value as DocumentType)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    >
                      <option value="Contract">Purchase Contract</option>
                      <option value="Title">Vehicle Title</option>
                      <option value="Invoice">Official Invoice</option>
                      <option value="Insurance">Insurance Binder</option>
                      <option value="Warranty">Extended Warranty</option>
                      <option value="Driver License">Driver License Copy</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as any)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    >
                      <option value="Signed">Signed</option>
                      <option value="Sent">Sent to Customer</option>
                      <option value="Draft">Draft</option>
                      <option value="Archived">Archived</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Customer</label>
                    <select
                      value={customerId}
                      onChange={(e) => setCustomerId(e.target.value)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    >
                      <option value="">-- None --</option>
                      {customers.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium">Vehicle</label>
                    <select
                      value={vehicleId}
                      onChange={(e) => setVehicleId(e.target.value)}
                      className="w-full bg-[#181818] border border-neutral-700 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    >
                      <option value="">-- None --</option>
                      {vehicles.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.year} {v.make} {v.model}
                        </option>
                      ))}
                    </select>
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
                    Save to Vault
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
