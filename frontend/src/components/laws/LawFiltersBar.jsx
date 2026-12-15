import React from 'react';
import { Search, RotateCcw } from 'lucide-react';

const DOMAIN_TABS = [
  { id: 'ALL', label: 'All Statutory Acts' },
  { id: 'CONSTITUTION', label: 'Constitution of India' },
  { id: 'CRIMINAL', label: 'Criminal Law (IPC & CrPC)' },
  { id: 'ENVIRONMENT', label: 'Environmental & NGT' },
  { id: 'CIVIL', label: 'Civil, Contract & Property' },
  { id: 'CORPORATE', label: 'Corporate & IBC' },
  { id: 'CONSUMER', label: 'Consumer, Cyber & RTI' },
];

const LawFiltersBar = ({
  selectedType,
  setSelectedType,
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  selectedLawType,
  setSelectedLawType,
  selectedStatus,
  setSelectedStatus,
  selectedLetter,
  setSelectedLetter,
  categories,
  resetPage,
  onReset,
}) => (
  <>
    <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-900/90 border border-slate-800 rounded-2xl">
      {DOMAIN_TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setSelectedType(tab.id)}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            selectedType === tab.id
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-extrabold'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>

    <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2 relative">
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); resetPage(); }}
            placeholder="Search acts (e.g. BNS, Constitution, 138, RERA)..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-950 border border-slate-750 text-sm font-medium text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 shadow-inner"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => { setSelectedCategory(e.target.value); resetPage(); }}
          className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-750 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 shadow-inner cursor-pointer"
        >
          <option value="" className="bg-slate-900 text-slate-400">All 36 Legal Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id} className="bg-slate-900 text-white">{cat.name}</option>
          ))}
        </select>

        <select
          value={selectedLawType}
          onChange={(e) => { setSelectedLawType(e.target.value); resetPage(); }}
          className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-750 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 cursor-pointer"
        >
          <option value="" className="bg-slate-900 text-slate-400">All Jurisdictions</option>
          <option value="CONSTITUTION" className="bg-slate-900 text-white">Constitution</option>
          <option value="CENTRAL_ACT" className="bg-slate-900 text-white">Central Acts</option>
          <option value="STATE_ACT" className="bg-slate-900 text-white">State Acts</option>
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => { setSelectedStatus(e.target.value); resetPage(); }}
          className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-750 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 cursor-pointer"
        >
          <option value="" className="bg-slate-900 text-slate-400">All Statuses</option>
          <option value="IN_FORCE" className="bg-slate-900 text-white">In Force</option>
          <option value="AMENDED" className="bg-slate-900 text-white">Amended</option>
          <option value="REPEALED" className="bg-slate-900 text-white">Repealed</option>
        </select>
      </div>

      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
        <div className="flex items-center gap-1 overflow-x-auto min-w-0 pb-0.5 sm:pb-0">
          <button
            type="button"
            onClick={() => { setSelectedLetter(''); resetPage(); }}
            className={`px-2 py-1 rounded-lg text-[10px] sm:text-[11px] font-bold transition shrink-0 ${
              selectedLetter === '' ? 'bg-amber-500 text-slate-950' : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            ALL
          </button>
          {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => { setSelectedLetter(ch); resetPage(); }}
              className={`px-1.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-mono font-bold transition shrink-0 ${
                selectedLetter === ch ? 'bg-amber-500 text-slate-950' : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {ch}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap bg-slate-950 text-amber-400 border border-amber-500/30 hover:bg-amber-500 hover:text-slate-950 transition-colors cursor-pointer shrink-0"
        >
          <RotateCcw className="w-3 h-3 shrink-0" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  </>
);

export default LawFiltersBar;
