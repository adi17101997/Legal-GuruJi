import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  Scale,
  Search,
  User,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  Briefcase,
  ChevronDown,
  Sparkles,
  ArrowRight,
  GraduationCap,
  SlidersHorizontal,
  Sun,
  Moon,
  History,
  Loader2
} from 'lucide-react';
import { logout } from '../../store/slices/authSlice';
import { useTheme } from '../../context/ThemeContext';
import axiosInstance from '../../services/axiosInstance';
import NotificationBell from '../common/NotificationBell';
import Button from '../common/Button';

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

const Navbar = ({ onToggleSidebar = () => { }, sidebarOpen = false }) => {
  const { theme, toggleTheme, isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState(loadRecentSearches);
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [registerModalOpen, setRegisterModalOpen] = useState(false);

  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const profileDropdownRef = useRef(null);
  const searchBoxRef = useRef(null);

  const saveRecentSearch = (term) => {
    const clean = String(term || '').trim();
    if (!clean) return;
    setRecentSearches((prev) => {
      const next = [clean, ...prev.filter((item) => item.toLowerCase() !== clean.toLowerCase())].slice(0, 8);
      try {
        localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  // Always keep the search bar synced with what has been searched in URL (?q= or ?search=)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlQuery = params.get('q') || params.get('search') || '';
    if (urlQuery) {
      setSearchQuery(urlQuery);
      saveRecentSearch(urlQuery);
    }
  }, [location.search]);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced live search suggestions for acts, articles & sections (350ms + AbortController)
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
        const res = await axiosInstance.get('/search/suggestions', {
          params: { q },
          signal: controller.signal,
        });
        setSuggestions(Array.isArray(res?.data) ? res.data : []);
        setShowSuggestions(true);
      } catch (err) {
        if (err?.name !== 'CanceledError' && err?.code !== 'ERR_CANCELED') {
          setSuggestions([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsSearching(false);
        }
      }
    }, 350);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
    setProfileDropdownOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      saveRecentSearch(q);
      navigate(`/search?q=${encodeURIComponent(q)}`);
    } else {
      navigate('/search');
    }
  };

  const getDashboardPath = () => {
    if (!user) return '/login';
    if (user.role === 'ADMIN' || user.role === 'OWNER') return '/admin/dashboard';
    if (user.role === 'ADVOCATE' || user.role === 'LAWYER') return '/advocate/dashboard';
    return '/app/dashboard';
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950 border-b border-slate-800 text-slate-100 shadow-xl transition-all h-20">
      <div className="w-full h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Sidebar Toggle + Brand Logo */}
        <div className="flex items-center space-x-3.5 shrink-0">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-expanded={sidebarOpen}
            className="p-2 rounded-xl text-slate-400 hover:text-amber-400 hover:bg-slate-900 border border-slate-800 transition-all focus:outline-none cursor-pointer"
            title="Toggle Law Curriculum & Acts Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-amber-500 to-amber-300 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-all duration-300 border border-amber-300/40">
                <Scale className="w-5 h-5 text-slate-950 stroke-[2.2]" />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-slate-900 border-2 border-slate-950 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              </div>
            </div>

            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-tight text-white font-serif">
                  Legal<span className="text-amber-400">Guruji</span>
                </span>
                {/* <span className="px-1.5 py-0.2 rounded text-[8px] font-mono font-bold uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/20">
                  INDIA
                </span> */}
              </div>
              <span className="block text-[9px] tracking-wider uppercase font-semibold text-slate-400">
                Indian Legal Knowledge & Platform
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Global Law & Knowledge Searchbar */}
        <div ref={searchBoxRef} className="flex-1 max-w-2xl mx-auto px-2 relative">
          <form
            onSubmit={(e) => {
              setShowSuggestions(false);
              handleSearchSubmit(e);
            }}
            className="relative w-full"
          >
            <div className="relative flex items-center">
              <Search className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                placeholder="Search acts, BNS 103, Art 21, NI 138, FIR, bail, consumer..."
                className="w-full pl-10 pr-28 py-2.5 rounded-full bg-slate-900/90 border border-slate-750 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all shadow-inner"
              />
              {isSearching ? (
                <Loader2 className="absolute right-20 w-4 h-4 text-amber-400 animate-spin pointer-events-none" />
              ) : searchQuery ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSuggestions([]);
                    setShowSuggestions(true);
                  }}
                  title="Clear search"
                  className="absolute right-20 p-1 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : null}
              <button
                type="submit"
                className="absolute right-1.5 px-3 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors flex items-center gap-1"
              >
                <span>Search</span>
              </button>
            </div>
          </form>

          {/* Live Autocomplete Suggestions & Recent Search History Dropdown */}
          {showSuggestions && (searchQuery.trim().length >= 2 || recentSearches.length > 0) && (
            <div className="absolute left-2 right-2 mt-2 rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden z-[60]">
              {searchQuery.trim().length < 2 ? (
                <>
                  <div className="px-3.5 py-2 border-b border-slate-800 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-amber-400">
                    <span className="flex items-center gap-1.5">
                      <History className="w-3 h-3" />
                      Recent Searches
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setRecentSearches([]);
                        localStorage.removeItem(RECENT_SEARCHES_KEY);
                      }}
                      className="text-slate-400 hover:text-white lowercase font-sans"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-slate-800/70">
                    {recentSearches.map((term, idx) => (
                      <button
                        key={`${term}-${idx}`}
                        type="button"
                        onClick={() => {
                          setSearchQuery(term);
                          setShowSuggestions(false);
                          saveRecentSearch(term);
                          navigate(`/search?q=${encodeURIComponent(term)}`);
                        }}
                        className="w-full text-left px-4 py-2.5 hover:bg-slate-800/80 transition flex items-center justify-between gap-3"
                      >
                        <span className="text-xs sm:text-sm text-slate-200 truncate flex items-center gap-2">
                          <History className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                          {term}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <div className="px-3.5 py-2 border-b border-slate-800 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-amber-400">
                    <span>Instant Legal Suggestions</span>
                    <span>
                      {isSearching ? 'Searching...' : `${suggestions.length} matches`}
                    </span>
                  </div>
                  {suggestions.length > 0 ? (
                    <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/70">
                      {suggestions.map((item, idx) => (
                        <button
                          key={`${item.type}-${item.id}-${idx}`}
                          type="button"
                          onClick={() => {
                            saveRecentSearch(searchQuery.trim());
                            setShowSuggestions(false);
                            navigate(item.url);
                          }}
                          className="w-full text-left px-4 py-2.5 hover:bg-slate-800/80 transition flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-white truncate">{item.label}</p>
                            <p className="text-[11px] text-slate-400 truncate">{item.sublabel}</p>
                          </div>
                          <span className="shrink-0 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                            {item.type}
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : !isSearching ? (
                    <div className="px-4 py-4 text-xs text-slate-400 text-center">
                      No instant matches for &ldquo;{searchQuery.trim()}&rdquo;. Press Search for full text &amp; AI lookup.
                    </div>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => {
                      const q = searchQuery.trim();
                      saveRecentSearch(q);
                      setShowSuggestions(false);
                      navigate(`/search?q=${encodeURIComponent(q)}`);
                    }}
                    className="w-full px-4 py-2 text-xs font-semibold text-amber-400 hover:bg-slate-800/60 border-t border-slate-800 flex items-center justify-center gap-1.5"
                  >
                    <span>View all results for &ldquo;{searchQuery.trim()}&rdquo;</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Right: Theme Toggle + Auth / Logged-in User Profile */}
        <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
          {/* Light / Dark Mode Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-amber-400 border border-slate-750 hover:border-amber-500/40 transition-all flex items-center gap-2 focus:outline-none shadow-md group"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Theme"
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
                <span className="hidden md:inline text-xs font-semibold text-slate-200 group-hover:text-amber-300">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-amber-400 group-hover:-rotate-12 transition-transform duration-300" />
                <span className="hidden md:inline text-xs font-semibold text-yellow-200 group-hover:text-amber-300">Dark</span>
              </>
            )}
          </button>

          <NotificationBell />

          {!isAuthenticated ? (
            <div className="flex items-center space-x-2">
              <Link
                to="/login"
                className="text-xs sm:text-sm font-semibold text-slate-300 hover:text-white px-3 py-2 rounded-xl hover:bg-slate-900 transition-colors"
              >
                Sign In
              </Link>

              {/* 2-Option Register Button */}
              <div className="relative">
                <button
                  onClick={() => setRegisterModalOpen(!registerModalOpen)}
                  className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 transition-all shadow-lg shadow-amber-500/20 flex items-center gap-1.5"
                >
                  <span>Register</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {/* 2-Option Registration Dropdown Modal */}
                {registerModalOpen && (
                  <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-3 z-[60] animate-in fade-in slide-in-from-top-2">
                    <div className="px-2 py-1.5 border-b border-slate-800 mb-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                        Select Account Type
                      </p>
                      <p className="text-[10px] text-slate-400">Join Legal Guruji </p>
                    </div>

                    <div className="space-y-1.5">
                      {/* Option 1: Student / Citizen */}
                      <Link
                        to="/register?role=student"
                        onClick={() => setRegisterModalOpen(false)}
                        className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/40 transition-all block group"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center">
                            <GraduationCap className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white group-hover:text-amber-400">
                              As Law Student / Citizen
                            </h4>
                            <p className="text-[10px] text-slate-400">
                              Learn statutes, save bookmarks & get assistance
                            </p>
                          </div>
                        </div>
                      </Link>

                      <Link
                        to="/advocate/register"
                        onClick={() => setRegisterModalOpen(false)}
                        className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/40 transition-all block group"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
                            <Briefcase className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white group-hover:text-amber-400">
                              As Lawyer / Advocate
                            </h4>
                            <p className="text-[10px] text-slate-400">
                              Listed in Team's Lawyers List & manage chambers
                            </p>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="relative" ref={profileDropdownRef}>
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center space-x-3 p-1.5 pr-3.5 rounded-full bg-slate-900 border border-slate-750 hover:border-amber-500/50 transition-all text-left shadow-md"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 font-bold flex items-center justify-center text-xs shadow">
                  {user?.full_name?.charAt(0) || 'U'}
                </div>
                <div className="hidden md:block">
                  <p className="text-xs font-bold text-white leading-tight max-w-[120px] truncate">
                    {user?.full_name}
                  </p>
                  <p className="text-[9px] text-amber-400 uppercase tracking-wider font-mono font-semibold">
                    {user?.role}
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {/* Profile Dropdown */}
              {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-700/80 shadow-2xl py-2 z-[70] animate-in fade-in slide-in-from-top-2">
                  <div className="px-4 py-2.5 border-b border-slate-800">
                    <p className="text-[11px] text-slate-400 font-medium">Signed in as</p>
                    <p className="text-xs font-bold text-white truncate">{user?.email}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                      Role: {user?.role}
                    </span>
                  </div>

                  <Link
                    to={getDashboardPath()}
                    onClick={() => setProfileDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-800 hover:text-amber-400 transition-colors"
                  >
                    <Scale className="w-4 h-4 text-amber-400" />
                    <span>Workspace Dashboard</span>
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-red-400 hover:bg-red-500/10 transition-colors text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
