import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Users,
  Search,
  Filter,
  ShieldCheck,
  MapPin,
  Briefcase,
  Star,
  Award,
  ChevronRight,
  Sparkles,
  Phone,
  Mail,
  Calendar,
  Scale,
  CheckCircle2,
  SlidersHorizontal
} from 'lucide-react';
import { fetchAdvocatesRequest } from '../../store/slices/advocateSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Pagination from '../../components/common/Pagination';

const AdvocatesPage = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedPracticeArea, setSelectedPracticeArea] = useState(searchParams.get('practice_area') || '');
  const [selectedLocation, setSelectedLocation] = useState(searchParams.get('location') || '');
  const [sortBy, setSortBy] = useState('experience_desc');
  const [page, setPage] = useState(0);
  const SIZE = 10;
  const [bciAccepted, setBciAccepted] = useState(() => sessionStorage.getItem('lg_bci_disclaimer_accepted') === 'true');

  const handleAcceptBciDisclaimer = () => {
    sessionStorage.setItem('lg_bci_disclaimer_accepted', 'true');
    setBciAccepted(true);
  };

  const { advocates, total, meta, loading } = useSelector((state) => state.advocates);
  const { categories } = useSelector((state) => state.legalCategories);

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
  }, [dispatch]);

  useEffect(() => {
    const params = {
      search: searchTerm,
      practice_area: selectedPracticeArea,
      location: selectedLocation,
      sort_by: sortBy,
      page,
      size: SIZE,
    };
    dispatch(fetchAdvocatesRequest(params));
  }, [dispatch, searchTerm, selectedPracticeArea, selectedLocation, sortBy, page]);

  const safeAdvocates = Array.isArray(advocates) ? advocates : [];
  const safeCategories = Array.isArray(categories) ? categories : [];

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedPracticeArea('');
    setSelectedLocation('');
    setSortBy('experience_desc');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-10 lg:py-16 transition-colors duration-200">
      {/* BCI Rule 36 Non-Solicitation Disclaimer Modal */}
      {!bciAccepted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-4">
          <div className="max-w-lg w-full rounded-3xl bg-slate-900 border border-amber-500/40 p-8 shadow-2xl space-y-5 text-slate-100">
            <div className="flex items-center gap-3 text-amber-400">
              <ShieldCheck className="w-7 h-7 shrink-0" />
              <h2 className="text-xl font-bold font-serif">Bar Council of India (Rule 36) Disclaimer</h2>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Under the rules of the Bar Council of India, advocates are prohibited from soliciting work or advertising. By proceeding to this directory, you acknowledge that:
            </p>
            <ul className="text-xs text-slate-400 space-y-2 list-disc pl-5">
              <li>You are voluntarily seeking informational profiles of independent registered advocates.</li>
              <li>There has been no advertisement, personal communication, solicitation, or inducement by LegalGuruji or any advocate.</li>
              <li>Statutory information on this platform is for legal awareness and does not create an advocate-client relationship.</li>
            </ul>
            <div className="flex justify-end gap-3 pt-2">
              <Link to="/laws">
                <Button variant="secondary" size="sm">Back to Laws</Button>
              </Link>
              <Button variant="primary" size="sm" onClick={handleAcceptBciDisclaimer}>
                I Understand &amp; Proceed
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* ========================================================================= */}
        {/* HEADER SECTION */}
        {/* ========================================================================= */}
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

        {/* ========================================================================= */}
        {/* ADVANCED FILTER & SEARCH BAR */}
        {/* ========================================================================= */}
        <div className="p-5 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 font-mono">
              <SlidersHorizontal className="w-4 h-4 text-amber-500" />
              <span>Filter &amp; Search Advocates</span>
            </div>
            {(searchTerm || selectedPracticeArea || selectedLocation || sortBy !== 'experience_desc') && (
              <button
                onClick={handleClearFilters}
                className="text-xs text-amber-600 dark:text-amber-400 hover:underline font-semibold"
              >
                Reset All Filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by advocate name..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-xs"
              />
            </div>

            {/* Practice Area Selector */}
            <div>
              <select
                value={selectedPracticeArea}
                onChange={(e) => setSelectedPracticeArea(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-xs cursor-pointer"
              >
                <option value="">All Practice Areas (26 Domains)</option>
                {safeCategories.map((c) => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Location Input */}
            <div>
              <input
                type="text"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                placeholder="Filter by city/state (e.g. Delhi, Mumbai)..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-xs"
              />
            </div>

            {/* Sort Order */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-xs cursor-pointer"
              >
                <option value="experience_desc">Experience: High to Low</option>
                <option value="fee_asc">Consultation Fee: Low to High</option>
                <option value="fee_desc">Consultation Fee: High to Low</option>
                <option value="rating_desc">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* ADVOCATES DIRECTORY GRID */}
        {/* ========================================================================= */}
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
            <span>
              Showing <strong className="text-slate-900 dark:text-white font-bold">{safeAdvocates.length}</strong> Verified Advocates
            </span>
            <span className="hidden sm:inline">Court Jurisdictions: High Courts &amp; Subordinate Courts</span>
          </div>

          {loading ? (
            <div className="py-24 text-center space-y-4">
              <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">Loading advocates directory...</p>
            </div>
          ) : safeAdvocates.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {safeAdvocates.map((adv) => (
                <div
                  key={adv.id}
                  className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500/60 dark:hover:border-amber-500/50 shadow-sm dark:shadow-xl hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    {/* Top Badges */}
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="success" className="flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Verified Bar Advocate</span>
                      </Badge>
                      <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-lg border border-amber-500/20">
                        {adv.experience_years} Yrs Exp
                      </span>
                    </div>

                    {/* Advocate Profile Name & Avatar */}
                    <div className="flex items-center gap-3.5 pt-1">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 font-bold flex items-center justify-center text-lg shadow-md shrink-0 font-serif">
                        {adv.user?.full_name?.charAt(0) || 'A'}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors font-serif leading-snug">
                          {adv.user?.full_name || 'Advocate'}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5 font-medium">
                          <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>{adv.city}, {adv.state}</span>
                        </p>
                      </div>
                    </div>

                    {/* Bar Council Credentials */}
                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-mono">
                      <p className="text-slate-700 dark:text-slate-300 font-semibold truncate">
                        {adv.state_bar_council}
                      </p>
                      <p className="text-[11px] text-amber-600 dark:text-amber-400 mt-0.5">
                        Enrollment: {adv.bar_council_enrollment_number}
                      </p>
                    </div>

                    {/* Bio */}
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed font-serif">
                      {adv.bio}
                    </p>

                    {/* Practice Area Tags */}
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold font-mono mb-2">
                        Core Practice Domains
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {(adv.practice_areas || []).map((area, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/90 text-[11px] font-medium text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: Fee & Action */}
                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-slate-400 font-mono font-bold">
                        Consultation Fee
                      </p>
                      <p className="text-xl font-black text-amber-600 dark:text-amber-400 font-mono">
                        ₹{adv.consultation_fee}
                      </p>
                    </div>

                    <Link to={`/advocates/${adv.id}`}>
                      <Button
                        variant="primary"
                        size="sm"
                        className="shadow-md shadow-amber-500/20 font-bold px-4"
                      >
                        View Chamber <ChevronRight className="w-3.5 h-3.5 ml-1" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif">
                No Advocates Matched Your Search Filters
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                Try clearing practice area or location filters to browse all verified advocates across Indian High Courts.
              </p>
              <Button onClick={handleClearFilters} variant="secondary" size="sm">
                Reset All Filters
              </Button>
            </div>
          )}
          <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />
        </div>

        {/* ========================================================================= */}
        {/* JOIN AS ADVOCATE BANNER */}
        {/* ========================================================================= */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-amber-500/15 via-white to-amber-500/10 dark:from-amber-500/10 dark:via-slate-900 dark:to-slate-900 border border-amber-500/30 dark:border-amber-500/20 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm dark:shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-bold font-mono">
              <Scale className="w-3.5 h-3.5" />
              <span>Bar Council of India Enrolled Counsels</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-serif">
              Are you an enrolled Advocate in India?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              Register your chamber profile to provide legal advice, statutory documentation, and legal representation to citizens seeking counsel across all 26 domains.
            </p>
          </div>
          <Link to="/advocate/register">
            <Button variant="primary" size="lg" className="shrink-0 font-bold shadow-xl shadow-amber-500/25">
              <ShieldCheck className="w-5 h-5 mr-2" /> Self-Register as Advocate
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default AdvocatesPage;
