import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import NotificationBell from '../common/NotificationBell';
import NavbarBrand from './NavbarBrand';
import NavbarSearch from './NavbarSearch';
import NavbarAuthMenu from './NavbarAuthMenu';

const Navbar = ({ onToggleSidebar = () => {}, sidebarOpen = false }) => {
  const { toggleTheme, isDark } = useTheme();

  return (
    <header className="sticky top-0 z-50 bg-slate-950 border-b border-slate-800 text-slate-100 shadow-xl transition-all h-20">
      <div className="w-full h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <NavbarBrand onToggleSidebar={onToggleSidebar} sidebarOpen={sidebarOpen} />
        <NavbarSearch />
        <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
          <button
            onClick={toggleTheme}
            className="p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-amber-400 border border-slate-750 hover:border-amber-500/40 transition-all flex items-center gap-2 focus:outline-none shadow-md group"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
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
          <NavbarAuthMenu />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
