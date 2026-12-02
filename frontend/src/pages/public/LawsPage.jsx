import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Scale,
  Search,
  BookOpen,
  Filter,
  ChevronRight,
  Sparkles,
  Calendar,
  Layers,
  ArrowRight,
  Landmark,
  ShieldCheck,
  Building,
  GraduationCap,
  Gavel,
  Briefcase,
  SlidersHorizontal,
  CheckCircle2
} from 'lucide-react';
import { fetchLawsRequest } from '../../store/slices/lawSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';

const LawsPage = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category_id') || '');
  const [selectedType, setSelectedType] = useState('ALL');
  const [selectedLawType, setSelectedLawType] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedLetter, setSelectedLetter] = useState('');
  const [page, setPage] = useState(1);
  const LIMIT = 24;

  const { laws, total, loading } = useSelector((state) => state.laws);
  const { categories } = useSelector((state) => state.legalCategories);

  useEffect(() => {
    dispatch(fetchCategoriesRequest());
  }, [dispatch]);

  useEffect(() => {
    const params = {
      search: searchTerm,
      category_id: selectedCategory,
      law_type: selectedLawType,
      status: selectedStatus,
      letter: selectedLetter,
      page,
      limit: LIMIT,
    };
    dispatch(fetchLawsRequest(params));
  }, [dispatch, searchTerm, selectedCategory, selectedLawType, selectedStatus, selectedLetter, page]);

  const safeLaws = Array.isArray(laws) ? laws : [];
  const safeCategories = Array.isArray(categories) ? categories : [];

  // Filter by law type tab
  const filteredLaws = safeLaws.filter((law) => {
    if (selectedType === 'CONSTITUTION') return law.law_type === 'CONSTITUTION' || law.short_name?.includes('Constitution');
    if (selectedType === 'CRIMINAL') return law.short_name?.includes('IPC') || law.short_name?.includes('CrPC') || law.title?.includes('Penal Code') || law.title?.includes('Criminal Procedure');
    if (selectedType === 'ENVIRONMENT') return law.short_name?.includes('Environment') || law.short_name?.includes('NGT');
    if (selectedType === 'CIVIL') return law.short_name?.includes('CPC') || law.short_name?.includes('Contract') || law.short_name?.includes('NI') || law.short_name?.includes('Property');
    if (selectedType === 'CORPORATE') return law.short_name?.includes('Companies') || law.short_name?.includes('IBC');
    if (selectedType === 'CONSUMER') return law.short_name?.includes('Consumer') || law.short_name?.includes('IT') || law.short_name?.includes('DPDP') || law.short_name?.includes('POSH') || law.short_name?.includes('RTI');
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-poppins selection:bg-amber-500 selection:text-slate-950 py-10 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        
        {/* ========================================================================= */}
        {/* 1. MASTER HEADER WITH STATUTORY EMBLEM */}
        {/* ========================================================================= */}
        <div className="border-b border-slate-850 pb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <Landmark className="w-4 h-4 text-amber-400" />
              <span>Master Statutory Repository & Bare Acts</span>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> 100% Free Open Access
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-serif tracking-tight leading-tight">
            Indian Statutory Acts, Codes & Bare Acts
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            The authoritative statutory laws of India—including the Constitution of India (Parts I–XXII), Indian Penal Code (IPC 1860), Code of Criminal Procedure (CrPC 1973), Environmental Acts, and Civil Codes—decoded into clear plain language with practical citizen applications.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* 2. STATUTORY DOMAIN TABS */}
        {/* ========================================================================= */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-900/90 border border-slate-800 rounded-2xl">
          {[
            { id: 'ALL', label: 'All Statutory Acts' },
            { id: 'CONSTITUTION', label: 'Constitution of India' },
            { id: 'CRIMINAL', label: 'Criminal Law (IPC & CrPC)' },
            { id: 'ENVIRONMENT', label: 'Environmental & NGT' },
            { id: 'CIVIL', label: 'Civil, Contract & Property' },
            { id: 'CORPORATE', label: 'Corporate & IBC' },
            { id: 'CONSUMER', label: 'Consumer, Cyber & RTI' },
          ].map((tab) => (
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

        {/* ========================================================================= */}
        {/* 3. SEARCH, CATEGORY, JURISDICTION & STATUS FILTERS + A-Z BAR */}
        {/* ========================================================================= */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2 relative">
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setPage(1);
                }}
                placeholder="Search acts (e.g. BNS, Constitution, 138, RERA)..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-950 border border-slate-750 text-sm font-medium text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 shadow-inner"
              />
            </div>

            <div>
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setPage(1);
                }}
                className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-750 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 shadow-inner cursor-pointer"
              >
                <option value="" className="bg-slate-900 text-slate-400">All 36 Legal Categories</option>
                {safeCategories.map((cat) => (
                  <option key={cat.id} value={cat.id} className="bg-slate-900 text-white">
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <select
                value={selectedLawType}
                onChange={(e) => {
                  setSelectedLawType(e.target.value);
                  setPage(1);
                }}
                className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-750 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 cursor-pointer"
              >
                <option value="" className="bg-slate-900 text-slate-400">All Jurisdictions</option>
                <option value="CONSTITUTION" className="bg-slate-900 text-white">Constitution</option>
                <option value="CENTRAL_ACT" className="bg-slate-900 text-white">Central Acts</option>
                <option value="STATE_ACT" className="bg-slate-900 text-white">State Acts</option>
              </select>
            </div>

            <div>
              <select
                value={selectedStatus}
                onChange={(e) => {
                  setSelectedStatus(e.target.value);
                  setPage(1);
                }}
                className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-750 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 cursor-pointer"
              >
                <option value="" className="bg-slate-900 text-slate-400">All Statuses</option>
                <option value="IN_FORCE" className="bg-slate-900 text-white">In Force</option>
                <option value="AMENDED" className="bg-slate-900 text-white">Amended</option>
                <option value="REPEALED" className="bg-slate-900 text-white">Repealed</option>
              </select>
            </div>
          </div>

          {/* A-Z Quick-Jump Bar */}
          <div className="flex flex-wrap items-center gap-1 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={() => {
                setSelectedLetter('');
                setPage(1);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                selectedLetter === ''
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              ALL
            </button>
            {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => {
                  setSelectedLetter(ch);
                  setPage(1);
                }}
                className={`px-2 py-1 rounded-lg text-[11px] font-mono font-bold transition ${
                  selectedLetter === ch
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. MASTER STATUTORY ACTS GRID */}
        {/* ========================================================================= */}
        <div>
          {loading ? (
            <div className="py-24 text-center space-y-4">
              <div className="w-12 h-12 rounded-full border-2 border-amber-500 border-t-transparent animate-spin mx-auto" />
              <p className="text-sm text-slate-400 font-medium">Loading statutory database from API...</p>
            </div>
          ) : filteredLaws.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLaws.map((law) => (
                <Link
                  key={law.id}
                  to={`/laws/${law.id}`}
                  className="p-7 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between group shadow-xl backdrop-blur-md"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30 truncate max-w-[78%]">
                        {law.short_name || `Act of ${law.year}`}
                      </span>
                      <span className="text-xs font-mono text-slate-400 font-bold shrink-0">{law.year}</span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors font-serif leading-snug">
                        {law.title}
                      </h3>
                      <p className="text-xs font-mono text-amber-400/90 mt-1">
                        {law.act_number || 'Central Statute'} &bull; {law.category?.name || 'Statutory Code'}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">
                      {law.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-3 text-xs text-slate-400">
                    <span
                      className={`flex items-center gap-1.5 font-mono whitespace-nowrap shrink-0 ${
                        law.status === 'REPEALED' ? 'text-rose-400' : 'text-emerald-400'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          law.status === 'REPEALED' ? 'bg-rose-400' : 'bg-emerald-400 animate-pulse'
                        }`}
                      />
                      {law.status === 'REPEALED'
                        ? 'Repealed'
                        : law.status === 'AMENDED'
                        ? 'Amended'
                        : 'In Force'}
                    </span>
                    <span className="text-amber-400 group-hover:translate-x-1 transition-transform flex items-center font-bold whitespace-nowrap shrink-0">
                      Read Bare Act <ChevronRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center rounded-3xl bg-slate-900/40 border border-slate-800 space-y-3">
              <Scale className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-xl font-bold text-white font-serif">No statutory laws match your filter</h3>
              <p className="text-xs text-slate-400">Try selecting a different domain or clearing your search term.</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('');
                  setSelectedType('ALL');
                  setSelectedLawType('');
                  setSelectedStatus('');
                  setSelectedLetter('');
                  setPage(1);
                }}
              >
                Reset Filters
              </Button>
            </div>
          )}

          {/* Server-Side Pagination Controls */}
          {total > LIMIT && (
            <div className="mt-8 flex items-center justify-between border-t border-slate-800 pt-6">
              <span className="text-xs font-mono text-slate-400">
                Showing page {page} of {Math.ceil(total / LIMIT)} ({total} total acts)
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  disabled={page >= Math.ceil(total / LIMIT)}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default LawsPage;
