import React, { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import SidebarCategoryTree from './SidebarCategoryTree';
import { SidebarPlatformLinks, SidebarPatronCard } from './SidebarPlatformLinks';

const PublicSidebar = ({ isOpen = false }) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { categories, loading } = useSelector((state) => state.legalCategories || state.legalCategory);
  const [openSections, setOpenSections] = useState({ 1: true, 2: true });

  useEffect(() => {
    if (!categories || categories.length === 0) {
      dispatch(fetchCategoriesRequest({ all: true }));
    }
  }, [dispatch, categories]);

  const toggleSection = (id, defaultState) => {
    setOpenSections((prev) => {
      const currentState = prev[id] !== undefined ? prev[id] : defaultState;
      return { ...prev, [id]: !currentState };
    });
  };

  const safeCategories = useMemo(
    () => (Array.isArray(categories) ? categories : []),
    [categories]
  );

  return (
    <aside
      className={`
        fixed lg:sticky top-20 left-0 z-40 lg:z-30
        h-[calc(100vh-5rem)]
        bg-slate-950 flex flex-col font-poppins selection:bg-amber-500 selection:text-slate-950
        transition-all duration-300 ease-in-out
        ${
          isOpen
            ? 'w-72 shrink-0 border-r border-slate-850 translate-x-0 opacity-100'
            : 'w-72 lg:w-0 shrink-0 border-r-0 -translate-x-full lg:translate-x-0 lg:overflow-hidden lg:opacity-0 lg:pointer-events-none'
        }
      `}
    >
      <div className="p-4 border-b border-slate-850 bg-slate-900/50 flex items-center justify-between">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            Law Curriculum &amp; Acts
          </h2>
          <p className="text-[11px] text-slate-400">
            {safeCategories.length > 0 ? `${safeCategories.length} Domains of Indian Law` : 'Authoritative Statutory Repositories'}
          </p>
        </div>
        <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 text-nowrap">
          CENTRAL &amp; STATES
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar text-xs">
        <SidebarCategoryTree
          categories={safeCategories}
          loading={loading}
          openSections={openSections}
          toggleSection={toggleSection}
          pathname={location.pathname}
        />
        <SidebarPlatformLinks pathname={location.pathname} />
      </div>

      <SidebarPatronCard />
    </aside>
  );
};

export default PublicSidebar;
