import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search, MapPin, Scale, ShieldCheck } from 'lucide-react';
import { fetchLawyersRequest } from '../../store/slices/lawyerSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Pagination from '../../components/common/Pagination';
import LawyerDirectoryCard from '../../components/lawyers/LawyerDirectoryCard';

const SIZE = 10;

const LawyersPage = () => {
  const dispatch = useDispatch();
  const { lawyers, total, meta, loading } = useSelector((state) => state.lawyer);
  const { categories } = useSelector((state) => state.legalCategory);

  const [search, setSearch] = useState('');
  const [practiceArea, setPracticeArea] = useState('');
  const [location, setLocation] = useState('');
  const [sortBy, setSortBy] = useState('experience_desc');
  const [page, setPage] = useState(0);

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchLawyersRequest({ search, practice_area: practiceArea, location, sort_by: sortBy, page, size: SIZE }));
  }, [dispatch, search, practiceArea, location, sortBy, page]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      <section className="bg-navy-950 text-white py-12 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <Badge variant="gold" size="sm">Bar Council Verified Advocates</Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Associated Advocates Directory</h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Browse and connect with verified legal practitioners practicing across Supreme Court of India, State High Courts, and District Tribunals.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 z-10 w-full">
        <Card className="p-4 sm:p-6 shadow-xl border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search advocate name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600 bg-white"
              />
            </div>

            <select
              value={practiceArea}
              onChange={(e) => setPracticeArea(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600 bg-white"
            >
              <option value="">All Practice Areas (22 Disciplines)</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>

            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="City or State (e.g. Delhi, Mumbai)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600 bg-white"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600 bg-white"
            >
              <option value="experience_desc">Highest Experience</option>
              <option value="rating_desc">Highest Rating</option>
              <option value="fee_asc">Fee: Low to High</option>
              <option value="fee_desc">Fee: High to Low</option>
            </select>
          </div>
        </Card>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        <div className="flex items-center justify-between mb-6 text-xs text-slate-500 font-medium">
          <span>Showing {lawyers.length} of {total} verified advocates</span>
          <span className="flex items-center gap-1 text-emerald-700">
            <ShieldCheck className="w-4 h-4" /> Bar Council of India Enrolled
          </span>
        </div>

        {loading ? (
          <LoadingSpinner text="Searching advocates..." />
        ) : lawyers.length === 0 ? (
          <EmptyState
            icon={Scale}
            title="No advocates found matching your filter"
            description="Try clearing search filters or selecting a different practice area."
            actionLabel="Clear Filters"
            onAction={() => { setSearch(''); setPracticeArea(''); setLocation(''); }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lawyers.map((lawyer) => <LawyerDirectoryCard key={lawyer.id} lawyer={lawyer} />)}
          </div>
        )}
        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />
      </main>

      <Footer />
    </div>
  );
};

export default LawyersPage;
