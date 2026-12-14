import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Search } from 'lucide-react';
import { globalSearchRequest } from '../../store/slices/searchSlice';
import AskLegalAIDrawer from '../../components/common/AskLegalAIDrawer';
import SearchResultsSections from '../../components/search/SearchResultsSections';

const TABS = [
  { id: 'ALL', label: 'All Results' },
  { id: 'LAWS', label: 'Bare Acts & Laws' },
  { id: 'SECTIONS', label: 'Sections & Articles' },
  { id: 'ARTICLES', label: 'Legal Articles' },
  { id: 'CATEGORIES', label: 'Legal Categories' },
];

const LegalSearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const initialQ = searchParams.get('q') || searchParams.get('search') || '';
  const [searchTerm, setSearchTerm] = useState(initialQ);
  const [activeTab, setActiveTab] = useState('ALL');

  const { query, results, total, loading } = useSelector((state) => state.search);

  useEffect(() => {
    setSearchTerm(initialQ);
    if (initialQ) dispatch(globalSearchRequest({ q: initialQ, type: activeTab }));
  }, [dispatch, initialQ, activeTab]);

  useEffect(() => {
    const trimmed = searchTerm.trim();
    if (trimmed.length < 2 || trimmed === initialQ) return;
    const timer = setTimeout(() => {
      setSearchParams({ q: trimmed });
      dispatch(globalSearchRequest({ q: trimmed, type: activeTab }));
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, initialQ, activeTab, dispatch, setSearchParams]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setSearchParams({ q: searchTerm.trim() });
      dispatch(globalSearchRequest({ q: searchTerm.trim(), type: activeTab }));
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">Global Legal Knowledge Search</h1>
          <p className="text-sm text-slate-400">Search across statutory acts, bare act sections, plain-English explanations, and legal guides.</p>
        </div>

        <form onSubmit={handleSearchSubmit} className="relative max-w-3xl mx-auto">
          <Search className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search keywords, section numbers, offences (e.g. Murder, Theft, Section 103, Bail, CPA)..."
            className="w-full pl-12 pr-32 py-4 rounded-2xl bg-slate-900 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-2xl text-base"
          />
          <button type="submit" className="absolute right-2.5 top-2.5 px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-sm transition-all shadow-md">
            Search
          </button>
        </form>

        <div className="max-w-3xl mx-auto"><AskLegalAIDrawer /></div>

        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-900 pb-4">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === tab.id ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20' : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div>
          {loading ? (
            <div className="py-20 text-center text-slate-400">Searching legal knowledge repository...</div>
          ) : total > 0 ? (
            <SearchResultsSections activeTab={activeTab} results={results} />
          ) : query ? (
            <div className="py-16 text-center rounded-3xl bg-slate-900/40 border border-slate-800 space-y-3">
              <Search className="w-10 h-10 text-slate-600 mx-auto" />
              <h3 className="text-lg font-bold text-white">No results found for &ldquo;{query}&rdquo;</h3>
              <p className="text-xs text-slate-400">Try searching for broader terms like &ldquo;Crime&rdquo;, &ldquo;FIR&rdquo;, &ldquo;Bail&rdquo;, &ldquo;Section 103&rdquo;, or &ldquo;Consumer&rdquo;.</p>
            </div>
          ) : (
            <div className="py-16 text-center text-slate-500">Enter a search query above to discover statutory provisions and citizen guides.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LegalSearchPage;
