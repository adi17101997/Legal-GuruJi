import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

const AdvocateFilters = ({
  searchTerm,
  setSearchTerm,
  selectedPracticeArea,
  setSelectedPracticeArea,
  selectedLocation,
  setSelectedLocation,
  sortBy,
  setSortBy,
  categories,
  onClear,
}) => {
  const hasFilters = searchTerm || selectedPracticeArea || selectedLocation || sortBy !== 'experience_desc';

  return (
    <div className="p-5 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-2xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 font-mono">
          <SlidersHorizontal className="w-4 h-4 text-amber-500" />
          <span>Filter &amp; Search Advocates</span>
        </div>
        {hasFilters && (
          <button onClick={onClear} className="text-xs text-amber-600 dark:text-amber-400 hover:underline font-semibold">
            Reset All Filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="relative">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by advocate name..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-xs"
          />
        </div>

        <select
          value={selectedPracticeArea}
          onChange={(e) => setSelectedPracticeArea(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-xs cursor-pointer"
        >
          <option value="">All Practice Areas (26 Domains)</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>

        <input
          type="text"
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
          placeholder="Filter by city/state (e.g. Delhi, Mumbai)..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-xs"
        />

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-xs cursor-pointer"
        >
          <option value="experience_desc">Experience: High to Low</option>
          <option value="fee_asc">Consultation Fee: Low to High</option>
          <option value="fee_desc">Consultation Fee: High to Low</option>
          <option value="rating_desc">Highest Rated</option>
        </select>
      </div>
    </div>
  );
};

export default AdvocateFilters;
