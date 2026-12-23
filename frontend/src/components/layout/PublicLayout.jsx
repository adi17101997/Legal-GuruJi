import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import PublicSidebar from './PublicSidebar';
import Footer from './Footer';

const PublicLayout = ({ children }) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  }, [location.pathname, location.search]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950 overflow-x-clip">
      <Navbar onToggleSidebar={() => setSidebarOpen((prev) => !prev)} sidebarOpen={sidebarOpen} />

      <div className="flex-1 flex w-full relative min-w-0">
        <PublicSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-30 lg:hidden"
          />
        )}

        <main className={`flex-1 flex flex-col min-w-0 w-full transition-all duration-300 ${sidebarOpen ? 'lg:pl-72' : ''}`}>
          <div className="flex-1 min-w-0">
            {children ? children : <Outlet />}
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default PublicLayout;
