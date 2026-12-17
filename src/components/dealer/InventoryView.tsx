import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Vehicle, VehicleStatus, BodyType, FuelType } from '../../types';
import { StatusBadge } from '../common/Badge';
import {
  Car,
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  Calendar,
  X,
  Sparkles,
  Gauge,
  Fuel,
  Zap,
  CheckCircle2,
  Image as ImageIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatINR, formatINRLakh, formatKM } from '../../utils/formatters';

export const InventoryView: React.FC = () => {
  const {
    vehicles,
    addVehicle,
    updateVehicle,
    updateVehicleStatus,
    deleteVehicle,
    setSelectedVehicle,
    setTestDriveVehicle,
    setIsTestDriveModalOpen
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [bodyFilter, setBodyFilter] = useState<string>('all');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);

  // Form State
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState<number>(2024);
  const [trim, setTrim] = useState('');
  const [vin, setVin] = useState('');
  const [stockNumber, setStockNumber] = useState('');
  const [price, setPrice] = useState<number>(100000);
  const [mileage, setMileage] = useState<number>(1000);
  const [bodyType, setBodyType] = useState<BodyType>('Coupe');
  const [fuelType, setFuelType] = useState<FuelType>('Gasoline');
  const [transmission, setTransmission] = useState('Automatic');
  const [drivetrain, setDrivetrain] = useState('AWD');
  const [engine, setEngine] = useState('3.0L Twin-Turbo');
  const [horsepower, setHorsepower] = useState<number>(450);
  const [torque, setTorque] = useState<number>(400);
  const [mpgCity, setMpgCity] = useState<number>(18);
  const [mpgHwy, setMpgHwy] = useState<number>(24);
  const [exteriorColor, setExteriorColor] = useState('Obsidian Black');
  const [interiorColor, setInteriorColor] = useState('Black Leather');
  const [status, setStatus] = useState<VehicleStatus>('available');
  const [imageUrl, setImageUrl] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Showroom Floor');

  const filteredVehicles = vehicles.filter((v) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        v.make.toLowerCase().includes(q) ||
        v.model.toLowerCase().includes(q) ||
        v.trim.toLowerCase().includes(q) ||
        v.vin.toLowerCase().includes(q) ||
        v.stockNumber.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (statusFilter !== 'all' && v.status !== statusFilter) return false;
    if (bodyFilter !== 'all' && v.bodyType !== bodyFilter) return false;
    return true;
  });

  const handleOpenAdd = () => {
    setEditingVehicle(null);
    setMake('');
    setModel('');
    setYear(2024);
    setTrim('');
    setVin(`VIN${Math.floor(10000000 + Math.random() * 90000000)}`);
    setStockNumber(`BTD-${Math.floor(1000 + Math.random() * 9000)}`);
    setPrice(95000);
    setMileage(500);
    setBodyType('Coupe');
    setFuelType('Gasoline');
    setTransmission('Automatic');
    setDrivetrain('AWD');
    setEngine('Twin-Turbo V6');
    setHorsepower(480);
    setTorque(450);
    setMpgCity(18);
    setMpgHwy(25);
    setExteriorColor('Metallic Black');
    setInteriorColor('Black Nappa Leather');
    setStatus('available');
    setImageUrl('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85');
    setFeaturesText('Keyless Go, Premium Surround Audio, Sport Chrono, Carbon Ceramic Brakes');
    setDescription('Pristine dealer-certified showroom vehicle.');
    setLocation('Showroom Floor');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (v: Vehicle) => {
    setEditingVehicle(v);
    setMake(v.make);
    setModel(v.model);
    setYear(v.year);
    setTrim(v.trim);
    setVin(v.vin);
    setStockNumber(v.stockNumber);
    setPrice(v.price);
    setMileage(v.mileage);
    setBodyType(v.bodyType);
    setFuelType(v.fuelType);
    setTransmission(v.transmission);
    setDrivetrain(v.drivetrain);
    setEngine(v.engine);
    setHorsepower(v.horsepower);
    setTorque(v.torque || 400);
    setMpgCity(v.mpgCity);
    setMpgHwy(v.mpgHwy);
    setExteriorColor(v.exteriorColor);
    setInteriorColor(v.interiorColor);
    setStatus(v.status);
    setImageUrl(v.images[0] || '');
    setFeaturesText(v.features.join(', '));
    setDescription(v.description);
    setLocation(v.location);
    setIsModalOpen(true);
  };

  const handleSaveVehicle = async (e: React.FormEvent) => {
    e.preventDefault();
    const featuresList = featuresText
      .split(',')
      .map((f) => f.trim())
      .filter(Boolean);

    const vehicleData: Partial<Vehicle> = {
      make,
      model,
      year: Number(year),
      trim,
      vin,
      stockNumber,
      price: Number(price),
      mileage: Number(mileage),
      bodyType,
      fuelType,
      transmission,
      drivetrain,
      engine,
      horsepower: Number(horsepower),
      torque: Number(torque),
      mpgCity: Number(mpgCity),
      mpgHwy: Number(mpgHwy),
      exteriorColor,
      interiorColor,
      status,
      images: imageUrl ? [imageUrl] : ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85'],
      features: featuresList.length ? featuresList : ['Certified Inspection', 'Premium Package'],
      description,
      location
    };

    if (editingVehicle) {
      await updateVehicle(editingVehicle.id, vehicleData);
    } else {
      await addVehicle(vehicleData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 text-neutral-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">Inventory Manager</h2>
          <p className="text-xs text-neutral-400 mt-1">
            Real-time showroom floor inventory, stock statuses, pricing adjustments, and vehicle specifications.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-bold text-xs shadow-lg shadow-red-600/25 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Vehicle</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="glass-card rounded-2xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shadow-lg">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search inventory by make, model, trim, VIN, stock #..."
            className="w-full glass-input rounded-xl pl-10 pr-4 py-2 text-white text-xs outline-none focus:border-orange-500 font-mono"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="glass-input rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-orange-500 font-mono"
          >
            <option value="all" className="bg-[#121212] text-white">All Statuses ({vehicles.length})</option>
            <option value="available" className="bg-[#121212] text-white">Available ({vehicles.filter((v) => v.status === 'available').length})</option>
            <option value="reserved" className="bg-[#121212] text-white">Reserved ({vehicles.filter((v) => v.status === 'reserved').length})</option>
            <option value="sold" className="bg-[#121212] text-white">Sold ({vehicles.filter((v) => v.status === 'sold').length})</option>
          </select>

          <select
            value={bodyFilter}
            onChange={(e) => setBodyFilter(e.target.value)}
            className="glass-input rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-orange-500 font-mono"
          >
            <option value="all" className="bg-[#121212] text-white">All Body Types</option>
            <option value="SUV" className="bg-[#121212] text-white">SUV</option>
            <option value="Coupe" className="bg-[#121212] text-white">Coupe</option>
            <option value="Sedan" className="bg-[#121212] text-white">Sedan</option>
            <option value="Convertible" className="bg-[#121212] text-white">Convertible</option>
            <option value="Truck" className="bg-[#121212] text-white">Truck</option>
            <option value="Wagon" className="bg-[#121212] text-white">Wagon</option>
          </select>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="glass-panel rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="glass-header text-neutral-400 uppercase tracking-wider font-semibold text-[10px] font-mono">
              <tr>
                <th className="py-3.5 px-4">Vehicle</th>
                <th className="py-3.5 px-4">VIN & Stock</th>
                <th className="py-3.5 px-4">Specs</th>
                <th className="py-3.5 px-4">Price & Est. Monthly</th>
                <th className="py-3.5 px-4">Mileage</th>
                <th className="py-3.5 px-4">Status & Action</th>
                <th className="py-3.5 px-4 text-right">Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredVehicles.map((vehicle) => (
                <tr key={vehicle.id} className="hover:bg-white/[0.03] transition-colors">
                  
                  {/* Photo & Make/Model */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={vehicle.images[0]}
                        alt={vehicle.model}
                        className="w-14 h-10 object-cover rounded-lg bg-black shrink-0"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85';
                        }}
                      />
                      <div>
                        <div className="font-bold text-white text-xs sm:text-sm">
                          {vehicle.year} {vehicle.make} {vehicle.model}
                        </div>
                        <div className="text-[11px] text-neutral-400 font-mono">{vehicle.trim}</div>
                      </div>
                    </div>
                  </td>

                  {/* VIN & Stock # */}
                  <td className="py-3.5 px-4 font-mono text-[11px]">
                    <div className="text-white font-bold">{vehicle.stockNumber}</div>
                    <div className="text-neutral-400 truncate max-w-[120px]">{vehicle.vin}</div>
                  </td>

                  {/* Engine & HP */}
                  <td className="py-3.5 px-4">
                    <div className="text-white font-medium font-mono">{vehicle.horsepower} HP • {vehicle.drivetrain}</div>
                    <div className="text-neutral-400 text-[11px]">{vehicle.fuelType} • {vehicle.transmission}</div>
                  </td>

                  {/* Price */}
                  <td className="py-3.5 px-4 font-mono">
                    <div className="text-white font-bold text-sm">{formatINR(vehicle.price)}</div>
                    <div className="text-[10px] text-orange-400">
                      {formatINRLakh(vehicle.price)}
                    </div>
                  </td>

                  {/* Mileage */}
                  <td className="py-3.5 px-4 font-mono text-neutral-300">
                    {formatKM(vehicle.mileage)}
                  </td>

                  {/* Status Dropdown */}
                  <td className="py-3.5 px-4">
                    <select
                      value={vehicle.status}
                      onChange={(e) => updateVehicleStatus(vehicle.id, e.target.value as VehicleStatus)}
                      className={`text-xs font-bold rounded-lg px-2.5 py-1 border outline-none cursor-pointer font-mono ${
                        vehicle.status === 'available'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : vehicle.status === 'reserved'
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                          : 'bg-red-500/10 text-red-400 border-red-500/30'
                      }`}
                    >
                      <option value="available" className="bg-[#181818] text-white">Available</option>
                      <option value="reserved" className="bg-[#181818] text-white">Reserved</option>
                      <option value="sold" className="bg-[#181818] text-white">Sold</option>
                    </select>
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => setSelectedVehicle(vehicle)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                        title="View Public Presentation"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleOpenEdit(vehicle)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                        title="Edit Specs & Pricing"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => deleteVehicle(vehicle.id)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 hover:text-red-400 border border-white/10 text-neutral-400 transition-colors cursor-pointer"
                        title="Remove from Showroom"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Vehicle Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto glass-modal-backdrop flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl my-6"
            >
              <div className="glass-header px-6 py-4 flex items-center justify-between">
                <h3 className="font-black text-white text-base uppercase font-mono">
                  {editingVehicle ? 'Edit Vehicle Profile' : 'Add Vehicle to Live Inventory'}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveVehicle} className="p-6 space-y-4 text-xs max-h-[75vh] overflow-y-auto">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Make *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Porsche"
                      value={make}
                      onChange={(e) => setMake(e.target.value)}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Model *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 911 GT3"
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Year *</label>
                    <input
                      type="number"
                      required
                      value={year}
                      onChange={(e) => setYear(Number(e.target.value))}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Trim Package</label>
                    <input
                      type="text"
                      placeholder="e.g. Touring Package"
                      value={trim}
                      onChange={(e) => setTrim(e.target.value)}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Price (₹ INR) *</label>
                    <input
                      type="number"
                      required
                      value={price}
                      onChange={(e) => setPrice(Number(e.target.value))}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Mileage (km) *</label>
                    <input
                      type="number"
                      required
                      value={mileage}
                      onChange={(e) => setMileage(Number(e.target.value))}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Body Style</label>
                    <select
                      value={bodyType}
                      onChange={(e) => setBodyType(e.target.value as BodyType)}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    >
                      <option value="Coupe" className="bg-[#121212] text-white">Coupe</option>
                      <option value="SUV" className="bg-[#121212] text-white">SUV</option>
                      <option value="Sedan" className="bg-[#121212] text-white">Sedan</option>
                      <option value="Convertible" className="bg-[#121212] text-white">Convertible</option>
                      <option value="Truck" className="bg-[#121212] text-white">Truck</option>
                      <option value="Wagon" className="bg-[#121212] text-white">Wagon</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Fuel / Powertrain</label>
                    <select
                      value={fuelType}
                      onChange={(e) => setFuelType(e.target.value as FuelType)}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    >
                      <option value="Gasoline" className="bg-[#121212] text-white">Gasoline</option>
                      <option value="Electric" className="bg-[#121212] text-white">Electric</option>
                      <option value="Hybrid" className="bg-[#121212] text-white">Hybrid</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Transmission</label>
                    <input
                      type="text"
                      value={transmission}
                      onChange={(e) => setTransmission(e.target.value)}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Drivetrain</label>
                    <input
                      type="text"
                      value={drivetrain}
                      onChange={(e) => setDrivetrain(e.target.value)}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Horsepower (HP)</label>
                    <input
                      type="number"
                      value={horsepower}
                      onChange={(e) => setHorsepower(Number(e.target.value))}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Torque (lb-ft)</label>
                    <input
                      type="number"
                      value={torque}
                      onChange={(e) => setTorque(Number(e.target.value))}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">City / Hwy MPG</label>
                    <div className="flex gap-1">
                      <input
                        type="number"
                        placeholder="City"
                        value={mpgCity}
                        onChange={(e) => setMpgCity(Number(e.target.value))}
                        className="w-1/2 glass-input rounded-xl px-2 py-2 text-white outline-none font-mono"
                      />
                      <input
                        type="number"
                        placeholder="Hwy"
                        value={mpgHwy}
                        onChange={(e) => setMpgHwy(Number(e.target.value))}
                        className="w-1/2 glass-input rounded-xl px-2 py-2 text-white outline-none font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-neutral-400 mb-1 font-medium font-mono">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as VehicleStatus)}
                      className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono"
                    >
                      <option value="available" className="bg-[#121212] text-white">Available</option>
                      <option value="reserved" className="bg-[#121212] text-white">Reserved</option>
                      <option value="sold" className="bg-[#121212] text-white">Sold</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-400 mb-1 font-medium font-mono">Vehicle Photo URL</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/photo-..."
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500 font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 mb-1 font-medium font-mono">
                    Features & Options (comma separated)
                  </label>
                  <input
                    type="text"
                    placeholder="Carbon Ceramic Brakes, Premium Sound, Panoramic Roof..."
                    value={featuresText}
                    onChange={(e) => setFeaturesText(e.target.value)}
                    className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 mb-1 font-medium font-mono">Showroom Description</label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full glass-input rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500"
                  />
                </div>

                <div className="pt-4 border-t border-white/10 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 rounded-xl font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 accent-gradient hover:opacity-90 text-white rounded-xl font-bold uppercase tracking-wider cursor-pointer shadow-md glow-red"
                  >
                    Save Vehicle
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
