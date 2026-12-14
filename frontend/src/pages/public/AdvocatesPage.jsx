import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { Users, ShieldCheck } from 'lucide-react';
import { fetchAdvocatesRequest } from '../../store/slices/advocateSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import Button from '../../components/common/Button';
import Pagination from '../../components/common/Pagination';
import BciDisclaimerModal from '../../components/advocates/BciDisclaimerModal';
import AdvocateFilters from '../../components/advocates/AdvocateFilters';
import AdvocateCard from '../../components/advocates/AdvocateCard';
import AdvocateJoinBanner from '../../components/advocates/AdvocateJoinBanner';

const SIZE = 10;

const AdvocatesPage = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedPracticeArea, setSelectedPracticeArea] = useState(searchParams.get('practice_area') || '');
  const [selectedLocation, setSelectedLocation] = useState(searchParams.get('location') || '');
  const [sortBy, setSortBy] = useState('experience_desc');
  const [page, setPage] = useState(0);
  const [bciAccepted, setBciAccepted] = useState(() => sessionStorage.getItem('lg_bci_disclaimer_accepted') === 'true');

  const { advocates, total, meta, loading } = useSelector((state) => state.advocates);
  const { categories } = useSelector((state) => state.legalCategories);

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
  }, [dispatch]);

  useEffect(() => {
    dispatch(
      fetchAdvocatesRequest({
        search: searchTerm,
        practice_area: selectedPracticeArea,
        location: selectedLocation,
        sort_by: sortBy,
        page,
        size: SIZE,
      })
    );
  }, [dispatch, searchTerm, selectedPracticeArea, selectedLocation, sortBy, page]);

  const safeAdvocates = Array.isArray(advocates) ? advocates : [];
  const safeCategories = Array.isArray(categories) ? categories : [];

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedPracticeArea('');
    setSelectedLocation('');
    setSortBy('experience_desc');
    setPage(0);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-10 lg:py-16 transition-colors duration-200">
      {!bciAccepted && (
        <BciDisclaimerModal
          onAccept={() => {
            sessionStorage.setItem('lg_bci_disclaimer_accepted', 'true');
            setBciAccepted(true);
          }}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="border-b border-slate-200 dark:border-slate-850 pb-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Users className="w-3.5 h-3.5" />
            <span>Advocates Directory &amp; Chambers</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white font-serif tracking-tight">
                Self-Registered &amp; Verified Indian Advocates
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
                Browse practicing legal counsels registered with State Bar Councils across High Courts, District Courts, and Supreme Court of India.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0 bg-white dark:bg-slate-900 px-4 py-2 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>BCI Regulatory Compliance</span>
            </div>
          </div>
        </div>

        <AdvocateFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedPracticeArea={selectedPracticeArea}
          setSelectedPracticeArea={setSelectedPracticeArea}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          sortBy={sortBy}
          setSortBy={setSortBy}
          categories={safeCategories}
          onClear={handleClearFilters}
        />

        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
            <span>Showing <strong className="text-slate-900 dark:text-white font-bold">{safeAdvocates.length}</strong> Verified Advocates</span>
            <span className="hidden sm:inline">Court Jurisdictions: High Courts &amp; Subordinate Courts</span>
          </div>

          {loading ? (
            <div className="py-24 text-center space-y-4">
              <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">Loading advocates directory...</p>
            </div>
          ) : safeAdvocates.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {safeAdvocates.map((adv) => <AdvocateCard key={adv.id} adv={adv} />)}
            </div>
          ) : (
            <div className="py-20 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto"><Users className="w-7 h-7" /></div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif">No Advocates Matched Your Search Filters</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">Try clearing practice area or location filters to browse all verified advocates across Indian High Courts.</p>
              <Button onClick={handleClearFilters} variant="secondary" size="sm">Reset All Filters</Button>
            </div>
          )}
          <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />
        </div>

        <AdvocateJoinBanner />
      </div>
    </div>
  );
};

export default AdvocatesPage;
