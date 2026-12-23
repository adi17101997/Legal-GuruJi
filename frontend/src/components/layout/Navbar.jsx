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
    <header className="sticky top-0 z-50 bg-slate-950 border-b border-slate-800 text-slate-100 shadow-xl transition-all">
      <div className="w-full min-h-[4rem] sm:min-h-[5rem] px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        <NavbarBrand onToggleSidebar={onToggleSidebar} sidebarOpen={sidebarOpen} />

        <div className="hidden md:block flex-1 max-w-2xl min-w-0">
          <NavbarSearch />
        </div>

        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            onClick={toggleTheme}
            className="p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-amber-400 border border-slate-750 hover:border-amber-500/40 transition-all flex items-center gap-2 focus:outline-none shadow-md group"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
                <span className="hidden lg:inline text-xs font-semibold text-slate-200 group-hover:text-amber-300">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-amber-400 group-hover:-rotate-12 transition-transform duration-300" />
                <span className="hidden lg:inline text-xs font-semibold text-yellow-200 group-hover:text-amber-300">Dark</span>
              </>
            )}
          </button>

          <NotificationBell />
          <NavbarAuthMenu />
        </div>
      </div>

      <div className="md:hidden px-3 pb-2.5 pt-1 border-t border-slate-800/70">
        <NavbarSearch />
      </div>
    </header>
  );
};

export default Navbar;
