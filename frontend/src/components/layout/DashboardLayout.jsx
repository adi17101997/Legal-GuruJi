import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import Sidebar from './Sidebar';
import DashboardHeader from './DashboardHeader';
import { logout } from '../../store/slices/authSlice';
import { useTheme } from '../../context/ThemeContext';
import LegalDisclaimer from '../common/LegalDisclaimer';

const DashboardLayout = ({ children, title = 'Dashboard' }) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const { toggleTheme, isDark } = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden font-sans text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <div className="hidden lg:flex lg:flex-shrink-0">
        <Sidebar role={user?.role || 'CLIENT'} />
      </div>

      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-slate-950 z-10">
            <div className="absolute top-4 right-4">
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <Sidebar role={user?.role || 'CLIENT'} onLinkClick={() => setMobileSidebarOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader
          title={title}
          user={user}
          isDark={isDark}
          toggleTheme={toggleTheme}
          onOpenMobileMenu={() => setMobileSidebarOpen(true)}
          onLogout={handleLogout}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6 custom-scrollbar bg-slate-50 dark:bg-slate-950 transition-colors">
          {children}
          <LegalDisclaimer variant="compact" />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
