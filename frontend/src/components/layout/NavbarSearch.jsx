import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, X, ArrowRight, History, Loader2 } from 'lucide-react';
import axiosInstance from '../../services/axiosInstance';

const RECENT_SEARCHES_KEY = 'lg_recent_searches';

const loadRecentSearches = () => {
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.slice(0, 8) : [];
  } catch {
    return [];
  }
};

const NavbarSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState(loadRecentSearches);
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchBoxRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const saveRecentSearch = (term) => {
    const clean = String(term || '').trim();
    if (!clean) return;
    setRecentSearches((prev) => {
      const next = [clean, ...prev.filter((i) => i.toLowerCase() !== clean.toLowerCase())].slice(0, 8);
      try {
        localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  useEffect(() => {
    setShowSuggestions(false);
    const params = new URLSearchParams(location.search);
    const urlQuery =
      params.get('q') || (location.pathname === '/search' ? params.get('search') || '' : '');
    if (urlQuery) {
      setSearchQuery(urlQuery);
      saveRecentSearch(urlQuery);
    }
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) setShowSuggestions(false);
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  useEffect(() => {
    const q = searchQuery.trim();
    if (q.length < 2) {
      setSuggestions([]);
      setIsSearching(false);
      return;
    }
    const controller = new AbortController();
    setIsSearching(true);
    const timer = setTimeout(async () => {
      try {
        const res = await axiosInstance.get('/search/suggestions', { params: { q }, signal: controller.signal });
        setSuggestions(Array.isArray(res?.data) ? res.data : []);
        if (document.activeElement === inputRef.current) {
          setShowSuggestions(true);
        }
      } catch (err) {
        if (err?.name !== 'CanceledError' && err?.code !== 'ERR_CANCELED') setSuggestions([]);
      } finally {
        if (!controller.signal.aborted) setIsSearching(false);
      }
    }, 350);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery]);

  const goSearch = (term) => {
    const q = String(term || '').trim();
    setShowSuggestions(false);
    if (q) {
      saveRecentSearch(q);
      navigate(`/search?q=${encodeURIComponent(q)}`);
    } else {
      navigate('/search');
    }
  };

  return (
    <div ref={searchBoxRef} className="w-full max-w-2xl mx-auto px-0 sm:px-2 relative">
      <form onSubmit={(e) => { e.preventDefault(); goSearch(searchQuery); }} className="relative w-full">
        <div className="relative flex items-center">
          <Search className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onFocus={() => setShowSuggestions(true)}
            onChange={(e) => { setSearchQuery(e.target.value); setShowSuggestions(true); }}
            placeholder="Search acts, BNS 103, Art 21, NI 138, FIR, bail..."
            className="w-full pl-10 pr-24 sm:pr-28 py-2 sm:py-2.5 rounded-full bg-slate-900/90 border border-slate-750 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all shadow-inner"
          />
          {isSearching ? (
            <Loader2 className="absolute right-20 w-4 h-4 text-amber-400 animate-spin pointer-events-none" />
          ) : searchQuery ? (
            <button type="button" onClick={() => { setSearchQuery(''); setSuggestions([]); setShowSuggestions(true); }} title="Clear search" className="absolute right-20 p-1 text-slate-400 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          ) : null}
          <button type="submit" className="absolute right-1.5 px-3 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors">
            Search
          </button>
        </div>
      </form>

      {showSuggestions && (searchQuery.trim().length >= 2 || recentSearches.length > 0) && (
        <div className="absolute left-2 right-2 mt-2 rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden z-[60]">
          {searchQuery.trim().length < 2 ? (
            <>
              <div className="px-3.5 py-2 border-b border-slate-800 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-amber-400">
                <span className="flex items-center gap-1.5"><History className="w-3 h-3" /> Recent Searches</span>
                <button type="button" onClick={() => { setRecentSearches([]); localStorage.removeItem(RECENT_SEARCHES_KEY); }} className="text-slate-400 hover:text-white lowercase font-sans">Clear</button>
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-slate-800/70">
                {recentSearches.map((term, idx) => (
                  <button key={`${term}-${idx}`} type="button" onClick={() => { setSearchQuery(term); goSearch(term); }} className="w-full text-left px-4 py-2.5 hover:bg-slate-800/80 transition flex items-center justify-between gap-3">
                    <span className="text-xs sm:text-sm text-slate-200 truncate flex items-center gap-2"><History className="w-3.5 h-3.5 text-slate-500 shrink-0" />{term}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="px-3.5 py-2 border-b border-slate-800 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-amber-400">
                <span>Instant Legal Suggestions</span>
                <span>{isSearching ? 'Searching...' : `${suggestions.length} matches`}</span>
              </div>
              {suggestions.length > 0 ? (
                <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/70">
                  {suggestions.map((item, idx) => (
                    <button key={`${item.type}-${item.id}-${idx}`} type="button" onClick={() => { saveRecentSearch(searchQuery.trim()); setShowSuggestions(false); navigate(item.url); }} className="w-full text-left px-4 py-2.5 hover:bg-slate-800/80 transition flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-white truncate">{item.label}</p>
                        <p className="text-[11px] text-slate-400 truncate">{item.sublabel}</p>
                      </div>
                      <span className="shrink-0 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20">{item.type}</span>
                    </button>
                  ))}
                </div>
              ) : !isSearching ? (
                <div className="px-4 py-4 text-xs text-slate-400 text-center">No instant matches for &ldquo;{searchQuery.trim()}&rdquo;. Press Search for full text &amp; AI lookup.</div>
              ) : null}
              <button type="button" onClick={() => goSearch(searchQuery)} className="w-full px-4 py-2 text-xs font-semibold text-amber-400 hover:bg-slate-800/60 border-t border-slate-800 flex items-center justify-center gap-1.5">
                <span>View all results for &ldquo;{searchQuery.trim()}&rdquo;</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default NavbarSearch;
