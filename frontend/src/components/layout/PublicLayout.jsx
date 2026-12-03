import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import PublicSidebar from './PublicSidebar';
import Footer from './Footer';

const PublicLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Sticky Top Navbar with Logo, Searchbar, and Login/Register */}
      <Navbar onToggleSidebar={toggleSidebar} sidebarOpen={sidebarOpen} />

      {/* Main Layout Container */}
      <div className="flex-1 flex w-full relative">
        {/* Left Statutory Laws & Learning Sidebar */}
        <PublicSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

        {/* Backdrop overlay for mobile */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-30 lg:hidden"
          />
        )}

        {/* Content Area - No redundant left padding */}
        <main className="flex-1 flex flex-col min-w-0 w-full transition-all">
          <div className="flex-1">
            {children ? children : <Outlet />}
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default PublicLayout;
