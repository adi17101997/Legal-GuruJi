import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Search, Filter, MapPin, Scale, Award, ArrowRight, ShieldCheck } from 'lucide-react';
import { fetchLawyersRequest } from '../../store/slices/lawyerSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Pagination from '../../components/common/Pagination';

const LawyersPage = () => {
  const dispatch = useDispatch();
  const { lawyers, total, meta, loading } = useSelector((state) => state.lawyer);
  const { categories } = useSelector((state) => state.legalCategory);

  const [search, setSearch] = useState('');
  const [practiceArea, setPracticeArea] = useState('');
  const [location, setLocation] = useState('');
  const [sortBy, setSortBy] = useState('experience_desc');
  const [page, setPage] = useState(0);
  const SIZE = 10;

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
  }, [dispatch]);

  useEffect(() => {
    dispatch(
      fetchLawyersRequest({
        search,
        practice_area: practiceArea,
        location,
        sort_by: sortBy,
        page,
        size: SIZE,
      })
    );
  }, [dispatch, search, practiceArea, location, sortBy, page]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-navy-950 text-white py-12 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <Badge variant="gold" size="sm">
            Bar Council Verified Advocates
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Associated Advocates Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Browse and connect with verified legal practitioners practicing across Supreme Court of India, State High Courts, and District Tribunals.
          </p>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 z-10 w-full">
        <Card className="p-4 sm:p-6 shadow-xl border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search Input */}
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

            {/* Practice Area Filter */}
            <div>
              <select
                value={practiceArea}
                onChange={(e) => setPracticeArea(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600 bg-white"
              >
                <option value="">All Practice Areas (22 Disciplines)</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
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

            {/* Sort Order */}
            <div>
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
          </div>
        </Card>
      </div>

      {/* Lawyers List */}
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
            onAction={() => {
              setSearch('');
              setPracticeArea('');
              setLocation('');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lawyers.map((lawyer) => (
              <Card key={lawyer.id} className="flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={lawyer.user?.avatar_url || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200'}
                      alt={lawyer.user?.full_name}
                      className="w-16 h-16 rounded-xl object-cover border border-slate-200 shadow-xs flex-shrink-0"
                    />
                    <div>
                      <h3 className="text-base font-bold text-navy-900 leading-tight">
                        {lawyer.user?.full_name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {lawyer.city}, {lawyer.state}
                      </p>
                      <Badge variant="success" size="xs" className="mt-1.5">
                        {lawyer.state_bar_council}
                      </Badge>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                    {lawyer.bio || 'Experienced advocate with practice before Indian High Courts and District Benches.'}
                  </p>

                  <div className="space-y-2 py-3 border-y border-slate-100 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Enrollment No:</span>
                      <span className="font-mono font-semibold text-slate-800">
                        {lawyer.bar_council_enrollment_number}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Experience:</span>
                      <span className="font-semibold text-navy-900">{lawyer.experience_years} Years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Languages:</span>
                      <span className="text-slate-700">{(lawyer.languages || []).join(', ')}</span>
                    </div>
                  </div>

                  <div className="mt-3">
                    <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Practice Areas:</p>
                    <div className="flex flex-wrap gap-1">
                      {(lawyer.practice_areas || []).map((area, idx) => (
                        <span key={idx} className="px-2 py-0.5 text-[10px] bg-slate-100 text-slate-700 rounded-md font-medium">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Consultation Fee</span>
                    <span className="text-base font-extrabold text-navy-900">
                      ₹{Number(lawyer.consultation_fee).toFixed(0)}
                    </span>
                  </div>
                  <Link to={`/lawyers/${lawyer.id}`}>
                    <Button variant="primary" size="sm">
                      View Profile <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />
      </main>

      <Footer />
    </div>
  );
};

export default LawyersPage;
