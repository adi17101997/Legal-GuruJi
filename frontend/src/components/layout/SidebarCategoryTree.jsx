import React from 'react';
import { Link } from 'react-router-dom';
import {
  Scale, BookOpen, Shield, Gavel, Landmark, ChevronDown, ChevronRight, Building, Cpu, Layers, Briefcase
} from 'lucide-react';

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
  if (s.includes('prop') || s.includes('rera') || n.includes('prop') || n.includes('land')) return <Layers className="w-4 h-4 text-purple-400" />;
  if (s.includes('cyber') || s.includes('tech') || s.includes('consum') || n.includes('cyber') || n.includes('consum')) {
    return <Cpu className="w-4 h-4 text-cyan-400" />;
  }
  if (s.includes('women') || s.includes('rti') || s.includes('human') || n.includes('women') || n.includes('rti')) {
    return <Shield className="w-4 h-4 text-fuchsia-400" />;
  }
  return <BookOpen className="w-4 h-4 text-amber-300" />;
};

const CONSTITUTION_LINKS = [
  { to: '/laws/1', label: '🏛️ Constitution Master (Preamble & 395+ Articles)', highlight: true },
  { to: '/laws/1?search=Fundamental%20Rights', label: 'Part III — Fundamental Rights (Art 12–35)' },
  { to: '/laws/1?search=Directive%20Principles', label: 'Part IV — Directive Principles (Art 36–51)' },
  { to: '/laws/1?search=Fundamental%20Duties', label: 'Part IVA — Fundamental Duties (Art 51A)' },
  { to: '/laws/1?search=Union', label: 'Part V & VI — The Union & States (Art 52–237)' },
  { to: '/laws/1?search=Writs', label: 'Writs Jurisprudence (Art 32 & 226)' },
  { to: '/laws/1?search=Emergency', label: 'Emergency Provisions & Amendments' },
];

const SidebarCategoryTree = ({ categories, loading, openSections, toggleSection, pathname, search = '' }) => {
  if (loading && categories.length === 0) {
    return (
      <div className="p-4 space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="animate-pulse space-y-2">
            <div className="h-8 bg-slate-900 rounded-xl w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (categories.length === 0) {
    return <div className="p-3 text-slate-500 text-center">No categories loaded</div>;
  }

  return categories.map((cat, index) => {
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
            <span className="text-white text-xs truncate">{index + 1}. {cat.name}</span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {hasLaws && (
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 font-mono">
                {cat.laws.length}
              </span>
            )}
            {isOpened ? <ChevronDown className="w-3.5 h-3.5 text-slate-400" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
          </div>
        </button>

        {isOpened && (
          <div className="pl-3 space-y-1 border-l border-slate-800 ml-3 text-[11px]">
            {isConst &&
              CONSTITUTION_LINKS.map((item) => {
                const isItemActive =
                  item.to === '/laws/1'
                    ? (pathname === '/laws/1' || pathname === '/laws/constitution-of-india') && !search
                    : `${pathname}${search}` === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`block px-2 py-1.5 rounded-lg transition-colors ${
                      isItemActive
                        ? 'text-amber-800 dark:text-amber-300 font-bold bg-amber-500/15 border border-amber-500/30'
                        : item.highlight
                        ? 'text-amber-700 dark:text-amber-400/90 font-semibold hover:bg-amber-500/10'
                        : 'text-slate-300 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

            {hasLaws &&
              cat.laws
                .filter((law) => !isConst || law.id !== 1)
                .map((law) => {
                  const isLawActive = pathname === `/laws/${law.id}` || pathname === `/laws/${law.slug}`;
                  return (
                    <Link
                      key={law.id}
                      to={`/laws/${law.id}`}
                      className={`block px-2 py-1 rounded transition-colors ${
                        isLawActive ? 'text-amber-300 font-bold bg-amber-500/10' : 'text-slate-300 hover:text-white hover:bg-slate-900'
                      }`}
                    >
                      {law.short_name || law.title}
                    </Link>
                  );
                })}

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
  });
};

export default SidebarCategoryTree;
