import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Scale,
  BookOpen,
  Users,
  Shield,
  Gavel,
  Landmark,
  FileText,
  ChevronDown,
  ChevronRight,
  Sparkles,
  Building,
  HelpCircle,
  Cpu,
  Layers,
  GraduationCap,
  Briefcase,
  AlertCircle,
  BookMarked
} from 'lucide-react';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';

// Helper icon mapping based on category slug or name
const getCategoryIcon = (slug = '', name = '') => {
  const s = slug.toLowerCase();
  const n = name.toLowerCase();
  if (s.includes('const') || n.includes('const')) return <Landmark className="w-4 h-4 text-amber-400" />;
  if (s.includes('crim') || n.includes('crim')) return <Scale className="w-4 h-4 text-rose-400" />;
  if (s.includes('env') || n.includes('env') || n.includes('forest')) return <Building className="w-4 h-4 text-emerald-400" />;
  if (s.includes('civil') || n.includes('civil') || n.includes('litigat')) return <Gavel className="w-4 h-4 text-sky-400" />;
  if (s.includes('corp') || s.includes('contract') || s.includes('bank') || n.includes('corp') || n.includes('contract')) {
    return <Briefcase className="w-4 h-4 text-indigo-400" />;
  }
  if (s.includes('prop') || s.includes('rera') || n.includes('prop') || n.includes('land')) {
    return <Layers className="w-4 h-4 text-purple-400" />;
  }
  if (s.includes('cyber') || s.includes('tech') || s.includes('consum') || n.includes('cyber') || n.includes('consum')) {
    return <Cpu className="w-4 h-4 text-cyan-400" />;
  }
  if (s.includes('women') || s.includes('rti') || s.includes('human') || n.includes('women') || n.includes('rti')) {
    return <Shield className="w-4 h-4 text-fuchsia-400" />;
  }
  return <BookOpen className="w-4 h-4 text-amber-300" />;
};

const PublicSidebar = ({ isOpen = false, setIsOpen = () => { } }) => {
  const location = useLocation();
  const dispatch = useDispatch();

  const { categories, loading } = useSelector((state) => state.legalCategories || state.legalCategory);
  
  // Track open state for categories by category ID
  const [openSections, setOpenSections] = useState({
    1: true,
    2: true
  });

  useEffect(() => {
    if (!categories || categories.length === 0) {
      dispatch(fetchCategoriesRequest());
    }
  }, [dispatch, categories]);

  const toggleSection = (id, defaultState) => {
    setOpenSections((prev) => {
      const currentState = prev[id] !== undefined ? prev[id] : defaultState;
      return {
        ...prev,
        [id]: !currentState
      };
    });
  };

  const isActive = (path) => location.pathname === path;

  // Safe category list
  const safeCategories = useMemo(() => {
    if (!categories || !Array.isArray(categories)) return [];
    return categories;
  }, [categories]);

  return (
    <aside
      className={`
        fixed lg:sticky top-20 left-0 z-40 lg:z-30
        w-72 shrink-0 h-[calc(100vh-5rem)]
        bg-slate-950 border-r border-slate-850 flex flex-col font-poppins selection:bg-amber-500 selection:text-slate-950
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}
    >
      {/* Top Header */}
      <div className="p-4 border-b border-slate-850 bg-slate-900/50 flex items-center justify-between">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            Law Curriculum & Acts
          </h2>
          <p className="text-[11px] text-slate-400">
            {safeCategories.length > 0 ? `${safeCategories.length} Domains of Indian Law` : 'Authoritative Statutory Repositories'}
          </p>
        </div>
        <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 text-nowrap">
          CENTRAL & STATES
        </span>
      </div>

      {/* Scrollable Dynamic Curriculum Tree */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar text-xs">
        {loading && safeCategories.length === 0 ? (
          <div className="p-4 space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse space-y-2">
                <div className="h-8 bg-slate-900 rounded-xl w-full" />
              </div>
            ))}
          </div>
        ) : safeCategories.length > 0 ? (
          safeCategories.map((cat, index) => {
            const isConst = cat.slug === 'constitutional-law' || cat.id === 1 || cat.name?.toLowerCase().includes('constitution');
            const defaultOpen = index < 2;
            const isOpened = openSections[cat.id] !== undefined ? Boolean(openSections[cat.id]) : defaultOpen;
            const hasLaws = cat.laws && cat.laws.length > 0;

            return (
              <div key={cat.id || index} className="space-y-1">
                <button
                  type="button"
                  onClick={() => toggleSection(cat.id, defaultOpen)}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-slate-900 font-bold transition-colors text-left ${
                    isOpened ? 'bg-slate-900/40 text-slate-200' : 'text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0 pr-2">
                    {getCategoryIcon(cat.slug, cat.name)}
                    <span className="text-white text-xs truncate">
                      {index + 1}. {cat.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {hasLaws && (
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 font-mono">
                        {cat.laws.length}
                      </span>
                    )}
                    {isOpened ? (
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    )}
                  </div>
                </button>

                {isOpened && (
                  <div className="pl-3 space-y-1 border-l border-slate-800 ml-3 text-[11px]">
                    {/* If Constitutional Law: Render Supreme Lex, 395+ Articles, and Core Parts */}
                    {isConst && (
                      <>
                        <Link
                          to="/laws/1"
                          className="block px-2 py-1 rounded text-amber-300 font-semibold hover:bg-amber-500/10 transition-colors"
                        >
                          🏛️ Constitution Master (Preamble & 395+ Articles)
                        </Link>
                        <Link
                          to="/laws/1?search=Fundamental%20Rights"
                          className="block px-2 py-1 rounded text-slate-300 hover:text-white hover:bg-slate-900 transition-colors"
                        >
                          Part III — Fundamental Rights (Art 12–35)
                        </Link>
                        <Link
                          to="/laws/1?search=Directive%20Principles"
                          className="block px-2 py-1 rounded text-slate-300 hover:text-white hover:bg-slate-900 transition-colors"
                        >
                          Part IV — Directive Principles (Art 36–51)
                        </Link>
                        <Link
                          to="/laws/1?search=Fundamental%20Duties"
                          className="block px-2 py-1 rounded text-slate-300 hover:text-white hover:bg-slate-900 transition-colors"
                        >
                          Part IVA — Fundamental Duties (Art 51A)
                        </Link>
                        <Link
                          to="/laws/1?search=Union"
                          className="block px-2 py-1 rounded text-slate-300 hover:text-white hover:bg-slate-900 transition-colors"
                        >
                          Part V & VI — The Union & States (Art 52–237)
                        </Link>
                        <Link
                          to="/laws/1?search=Writs"
                          className="block px-2 py-1 rounded text-slate-300 hover:text-white hover:bg-slate-900 transition-colors"
                        >
                          Writs Jurisprudence (Art 32 & 226)
                        </Link>
                        <Link
                          to="/laws/1?search=Emergency"
                          className="block px-2 py-1 rounded text-slate-300 hover:text-white hover:bg-slate-900 transition-colors"
                        >
                          Emergency Provisions & Amendments
                        </Link>
                      </>
                    )}

                    {/* Associated Laws from API Payload */}
                    {hasLaws &&
                      cat.laws
                        .filter((law) => !isConst || law.id !== 1)
                        .map((law) => {
                          const isLawActive = location.pathname === `/laws/${law.id}` || location.pathname === `/laws/${law.slug}`;
                          return (
                            <Link
                              key={law.id}
                              to={`/laws/${law.id}`}
                              className={`block px-2 py-1 rounded transition-colors ${
                                isLawActive
                                  ? 'text-amber-300 font-bold bg-amber-500/10'
                                  : 'text-slate-300 hover:text-white hover:bg-slate-900'
                              }`}
                            >
                              {law.short_name || law.title}
                            </Link>
                          );
                        })}

                    {/* Category Overview Link */}
                    <Link
                      to={`/categories/${cat.slug}`}
                      className="block px-2 py-1 text-[10px] font-semibold text-amber-400/90 hover:text-amber-300 hover:underline pt-0.5"
                    >
                      Explore {cat.name} Guide &rarr;
                    </Link>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="p-3 text-slate-500 text-center">No categories loaded.</div>
        )}

        {/* ========================================================================= */}
        {/* PLATFORM QUICK ACCESS */}
        {/* ========================================================================= */}
        <div className="pt-3 border-t border-slate-850 space-y-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400/90 font-mono px-2 block">
            Platform & Desk
          </span>

          <Link
            to="/categories"
            className={`flex items-center gap-2 px-2.5 py-2 rounded-xl transition-all ${
              isActive('/categories')
                ? 'text-amber-400 bg-amber-500/10 font-bold border border-amber-500/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
            <span>26 Legal Practice Areas</span>
          </Link>

          <Link
            to="/laws"
            className={`flex items-center gap-2 px-2.5 py-2 rounded-xl transition-all ${
              isActive('/laws')
                ? 'text-amber-400 bg-amber-500/10 font-bold border border-amber-500/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Scale className="w-3.5 h-3.5 text-amber-400" />
            <span>Master Bare Acts Library</span>
          </Link>

          <Link
            to="/articles"
            className={`flex items-center gap-2 px-2.5 py-2 rounded-xl transition-all ${
              isActive('/articles')
                ? 'text-amber-400 bg-amber-500/10 font-bold border border-amber-500/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <BookMarked className="w-3.5 h-3.5 text-amber-400" />
            <span>Law Articles & Decoded Guides</span>
          </Link>

          <Link
            to="/advocates"
            className={`flex items-center gap-2 px-2.5 py-2 rounded-xl transition-all ${
              isActive('/advocates')
                ? 'text-amber-400 bg-amber-500/10 font-bold border border-amber-500/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-amber-400" />
            <span>Team's Lawyers List</span>
          </Link>

          <Link
            to="/legal-help"
            className={`flex items-center gap-2 px-2.5 py-2 rounded-xl transition-all ${
              isActive('/legal-help')
                ? 'text-amber-400 bg-amber-500/10 font-bold border border-amber-500/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Get Legal Help Wizard</span>
          </Link>

          <Link
            to="/founder"
            className={`flex items-center gap-2 px-2.5 py-2 rounded-xl transition-all ${
              isActive('/founder')
                ? 'text-amber-400 bg-amber-500/10 font-bold border border-amber-500/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Owner & Founder</span>
          </Link>
        </div>
      </div>

      {/* Bottom Patron Card */}
      <div className="p-3 border-t border-slate-850 bg-slate-900/60">
        <Link
          to="/founder"
          className="block p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-amber-500/40 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400 font-mono">
              Institutional Patron
            </span>
            <span className="text-[9px] font-mono text-slate-400">Ex MoEFCC</span>
          </div>
          <p className="text-xs font-bold text-white mt-1 group-hover:text-amber-400 transition-colors">
            Vijya Kashyap &bull; Govt. of India
          </p>
        </Link>
      </div>
    </aside>
  );
};

export default PublicSidebar;
