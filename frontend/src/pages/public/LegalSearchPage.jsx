import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Search,
  Scale,
  BookOpen,
  FileText,
  FolderTree,
  ChevronRight,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { globalSearchRequest } from '../../store/slices/searchSlice';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import AskLegalAIDrawer from '../../components/common/AskLegalAIDrawer';

const LegalSearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const initialQ = searchParams.get('q') || searchParams.get('search') || '';
  const [searchTerm, setSearchTerm] = useState(initialQ);
  const [activeTab, setActiveTab] = useState('ALL');

  const { query, results, total, loading } = useSelector((state) => state.search);

  useEffect(() => {
    setSearchTerm(initialQ);
    if (initialQ) {
      dispatch(globalSearchRequest({ q: initialQ, type: activeTab }));
    }
  }, [dispatch, initialQ, activeTab]);

  // Debounced live search as the user types on LegalSearchPage (400ms)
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
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
            Global Legal Knowledge Search
          </h1>
          <p className="text-sm text-slate-400">
            Search across statutory acts, bare act sections, plain-English explanations, and legal guides.
          </p>
        </div>

        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="relative max-w-3xl mx-auto">
          <Search className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search keywords, section numbers, offences (e.g. Murder, Theft, Section 103, Bail, CPA)..."
            className="w-full pl-12 pr-32 py-4 rounded-2xl bg-slate-900 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-2xl text-base"
          />
          <button
            type="submit"
            className="absolute right-2.5 top-2.5 px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-sm transition-all shadow-md"
          >
            Search
          </button>
        </form>

        {/* Grounded Legal AI Assistant */}
        <div className="max-w-3xl mx-auto">
          <AskLegalAIDrawer />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-900 pb-4">
          {[
            { id: 'ALL', label: 'All Results' },
            { id: 'LAWS', label: 'Bare Acts & Laws' },
            { id: 'SECTIONS', label: 'Sections & Articles' },
            { id: 'ARTICLES', label: 'Legal Articles' },
            { id: 'CATEGORIES', label: 'Legal Categories' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === tab.id
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Results Display */}
        <div>
          {loading ? (
            <div className="py-20 text-center text-slate-400">
              Searching legal knowledge repository...
            </div>
          ) : total > 0 ? (
            <div className="space-y-10">
              {/* Sections Results */}
              {(activeTab === 'ALL' || activeTab === 'SECTIONS') && results.sections && results.sections.length > 0 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2 font-serif border-b border-slate-900 pb-2">
                    <Scale className="w-5 h-5 text-amber-400" />
                    Statutory Sections ({results.sections.length})
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {results.sections.map((sec) => (
                      <Link
                        key={sec.id}
                        to={`/laws/${sec.law?.id || 1}/sections/${sec.id}`}
                        className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between group shadow-lg"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono font-bold text-amber-400">
                              {sec.section_number}
                            </span>
                            <span className="text-[11px] font-mono text-slate-400">
                              {sec.law?.short_name || sec.law?.title}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                            {sec.title}
                          </h3>
                          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                            {sec.layman_explanation || sec.statutory_text}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-end text-xs text-amber-400 font-semibold">
                          Read Explanation <ChevronRight className="w-3.5 h-3.5 ml-1" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Acts & Laws Results */}
              {(activeTab === 'ALL' || activeTab === 'LAWS') && results.laws && results.laws.length > 0 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2 font-serif border-b border-slate-900 pb-2">
                    <BookOpen className="w-5 h-5 text-amber-400" />
                    Acts & Statutes ({results.laws.length})
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {results.laws.map((law) => (
                      <Link
                        key={law.id}
                        to={`/laws/${law.id}`}
                        className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between group shadow-lg"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Badge variant="warning">{law.category?.name || 'Act'}</Badge>
                            <span className="text-xs font-mono text-slate-400">{law.year}</span>
                          </div>
                          <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                            {law.title}
                          </h3>
                          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                            {law.description}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-end text-xs text-amber-400 font-semibold">
                          Explore Act <ChevronRight className="w-3.5 h-3.5 ml-1" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Articles Results */}
              {(activeTab === 'ALL' || activeTab === 'ARTICLES') && results.articles && results.articles.length > 0 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2 font-serif border-b border-slate-900 pb-2">
                    <FileText className="w-5 h-5 text-amber-400" />
                    Legal Articles ({results.articles.length})
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {results.articles.map((art) => (
                      <Link
                        key={art.id}
                        to={`/articles/${art.slug}`}
                        className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between group shadow-lg"
                      >
                        <div className="space-y-2">
                          <Badge variant="default">{art.category?.name || 'Guide'}</Badge>
                          <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                            {art.title}
                          </h3>
                          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                            {art.excerpt}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-end text-xs text-amber-400 font-semibold">
                          Read Guide <ChevronRight className="w-3.5 h-3.5 ml-1" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : query ? (
            <div className="py-16 text-center rounded-3xl bg-slate-900/40 border border-slate-800 space-y-3">
              <Search className="w-10 h-10 text-slate-600 mx-auto" />
              <h3 className="text-lg font-bold text-white">No results found for &ldquo;{query}&rdquo;</h3>
              <p className="text-xs text-slate-400">Try searching for broader terms like &ldquo;Crime&rdquo;, &ldquo;FIR&rdquo;, &ldquo;Bail&rdquo;, &ldquo;Section 103&rdquo;, or &ldquo;Consumer&rdquo;.</p>
            </div>
          ) : (
            <div className="py-16 text-center text-slate-500">
              Enter a search query above to discover statutory provisions and citizen guides.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LegalSearchPage;
