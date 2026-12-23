import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, Menu } from 'lucide-react';

const NavbarBrand = ({ onToggleSidebar, sidebarOpen }) => (
  <div className="flex items-center gap-2 sm:gap-3.5 shrink-0 min-w-0">
    <button
      type="button"
      onClick={onToggleSidebar}
      aria-expanded={sidebarOpen}
      className="p-2 rounded-xl text-slate-400 hover:text-amber-400 hover:bg-slate-900 border border-slate-800 transition-all focus:outline-none cursor-pointer shrink-0"
      title="Toggle Law Curriculum & Acts Sidebar"
    >
      <Menu className="w-5 h-5" />
    </button>

    <Link to="/" className="flex items-center gap-2 sm:gap-3 group min-w-0">
      <div className="relative shrink-0">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-amber-500 to-amber-300 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-all duration-300 border border-amber-300/40">
          <Scale className="w-4 h-4 sm:w-5 sm:h-5 text-slate-950 stroke-[2.2]" />
        </div>
        <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-slate-900 border-2 border-slate-950 flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
        </div>
      </div>

      <div className="min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="text-base sm:text-xl font-black tracking-tight text-white font-serif truncate">
            Legal<span className="text-amber-400">Guruji</span>
          </span>
        </div>
        <span className="hidden sm:block text-[9px] tracking-wider uppercase font-semibold text-slate-400 truncate">
          Indian Legal Knowledge &amp; Platform
        </span>
      </div>
    </Link>
  </div>
);

export default NavbarBrand;
