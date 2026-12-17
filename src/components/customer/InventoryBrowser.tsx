import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { VehicleCard } from './VehicleCard';
import { CompareFloatingBar } from './CompareFloatingBar';
import { Search, SlidersHorizontal, Car, Filter, X, ArrowUpDown, ArrowLeftRight } from 'lucide-react';
import { BodyType, FuelType } from '../../types';
import { LiveAnimatedRoad } from '../common/LiveAnimatedRoad';

export const InventoryBrowser: React.FC = () => {
  const { vehicles, setCustomerTab, comparedVehicleIds, setIsCompareModalOpen } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBodyType, setSelectedBodyType] = useState<string>('All');
  const [selectedFuelType, setSelectedFuelType] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'year-desc' | 'mileage-asc'>('featured');
  const [showFilters, setShowFilters] = useState(false);

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((v) => {
      // Text Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = `${v.year} ${v.make} ${v.model} ${v.trim}`.toLowerCase().includes(q);
        const matchFuel = v.fuelType.toLowerCase().includes(q);
        const matchBody = v.bodyType.toLowerCase().includes(q);
        if (!matchName && !matchFuel && !matchBody) return false;
      }

      // Body Type
      if (selectedBodyType !== 'All' && v.bodyType !== selectedBodyType) return false;

      // Fuel Type
      if (selectedFuelType !== 'All' && v.fuelType !== selectedFuelType) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'year-desc') return b.year - a.year;
      if (sortBy === 'mileage-asc') return a.mileage - b.mileage;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [vehicles, searchQuery, selectedBodyType, selectedFuelType, sortBy]);

  return (
    <section id="inventory-section" className="relative isolate w-full bg-[#080808] py-16 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-screen">
      {/* 3D Animated Road Background Flow */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 flex items-center justify-center">
        <div className="w-full max-w-6xl h-full min-h-[1000px]">
          <LiveAnimatedRoad variant="hero" speed="cruising" className="w-full h-full" opacity={0.75} />
        </div>
        {/* Top ambient horizon glow */}
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#080808] via-[#080808]/40 to-transparent pointer-events-none" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#080808] via-[#080808]/70 to-transparent pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header (PDF Page 10 & 15) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] font-bold tracking-wider uppercase mb-2">
              <Car className="w-3.5 h-3.5" />
              <span>Premium Inventory</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Vehicle Inventory
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              Find the perfect vehicle from our premium selection of {vehicles.length}+ cars
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            {comparedVehicleIds.length > 0 && (
              <button
                onClick={() => setIsCompareModalOpen(true)}
                className="py-1.5 px-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-400 hover:bg-red-500/25 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span>Compare ({comparedVehicleIds.length})</span>
              </button>
            )}

            <button
              onClick={() => {
                setCustomerTab('inventory');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs font-semibold text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              View All →
            </button>
          </div>
        </div>

        {/* Search & Filter Bar (PDF Page 15) */}
        <div className="glass-panel rounded-2xl p-3 border border-white/10 mb-8 flex flex-col sm:flex-row items-center gap-3 shadow-xl">
          {/* Search Input */}
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              placeholder="Search by make, model, or year..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#141414] border border-white/5 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter Toggle Button */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                showFilters || selectedBodyType !== 'All' || selectedFuelType !== 'All'
                  ? 'bg-red-500/10 border-red-500/30 text-red-400'
                  : 'bg-[#141414] border-white/5 text-neutral-300 hover:text-white'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="flex-1 sm:flex-none bg-[#141414] border border-white/5 rounded-xl px-3 py-2.5 text-xs text-neutral-300 focus:outline-none focus:border-red-500 cursor-pointer"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="year-desc">Newest Year</option>
              <option value="mileage-asc">Lowest Mileage</option>
            </select>
          </div>
        </div>

        {/* Expandable Filter Options */}
        {showFilters && (
          <div className="glass-panel rounded-2xl p-4 border border-white/10 mb-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {/* Body Type Filter */}
            <div>
              <label className="block text-[11px] font-medium text-neutral-400 mb-1.5">Body Style</label>
              <select
                value={selectedBodyType}
                onChange={(e) => setSelectedBodyType(e.target.value)}
                className="w-full bg-[#141414] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500 cursor-pointer"
              >
                <option value="All">All Body Types</option>
                <option value="Hatchback">Hatchback</option>
                <option value="SUV">SUV</option>
                <option value="Sedan">Sedan</option>
                <option value="MPV">MPV / MUV</option>
                <option value="Coupe">Coupe</option>
                <option value="Convertible">Convertible</option>
                <option value="Truck">Truck</option>
              </select>
            </div>

            {/* Fuel Type Filter */}
            <div>
              <label className="block text-[11px] font-medium text-neutral-400 mb-1.5">Fuel & Powertrain</label>
              <select
                value={selectedFuelType}
                onChange={(e) => setSelectedFuelType(e.target.value)}
                className="w-full bg-[#141414] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500 cursor-pointer"
              >
                <option value="All">All Powertrains</option>
                <option value="Gasoline">Petrol / Gasoline</option>
                <option value="Diesel">Diesel</option>
                <option value="Electric">Electric (EV)</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Plug-in Hybrid">Plug-in Hybrid</option>
              </select>
            </div>

            {/* Reset Filter Button */}
            <div className="flex items-end">
              <button
                onClick={() => {
                  setSelectedBodyType('All');
                  setSelectedFuelType('All');
                  setSearchQuery('');
                  setSortBy('featured');
                }}
                className="w-full py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 text-xs font-semibold transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        )}

        {/* Results Counter */}
        <div className="text-xs text-neutral-400 mb-4">
          {filteredVehicles.length} vehicles found
        </div>

        {/* Vehicles Grid (3 columns matching PDF Page 10 & 15) */}
        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 glass-panel rounded-2xl border border-white/5">
            <Car className="w-10 h-10 text-neutral-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white mb-1">No vehicles match your criteria</h3>
            <p className="text-xs text-neutral-400 mb-4">Try clearing filters or adjusting your search keyword.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedBodyType('All');
                setSelectedFuelType('All');
              }}
              className="px-4 py-2 rounded-xl bg-[#E53E3E] text-white text-xs font-semibold"
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>

      {/* Floating Side-by-Side Comparison Dock */}
      <CompareFloatingBar />
    </section>
  );
};
