import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchLawsRequest } from '../../store/slices/lawSlice';
import { fetchAdvocatesRequest } from '../../store/slices/advocateSlice';
import { fetchArticlesRequest } from '../../store/slices/articleSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import { fetchFounderRequest } from '../../store/slices/founderSlice';
import HeroSection from '../../components/home/HeroSection';
import StatsOverview from '../../components/home/StatsOverview';
import StatutoryExplorer from '../../components/home/StatutoryExplorer';
import AdvocatesSpotlight from '../../components/home/AdvocatesSpotlight';
import LeadershipSpotlight from '../../components/home/LeadershipSpotlight';

const HomePage = () => {
  const dispatch = useDispatch();
  const { laws } = useSelector((state) => state.laws);
  const { advocates } = useSelector((state) => state.advocates);
  const { categories } = useSelector((state) => state.legalCategories);
  const { founder } = useSelector((state) => state.founder);

  useEffect(() => {
    dispatch(fetchLawsRequest({ page: 0, size: 10 }));
    dispatch(fetchAdvocatesRequest({ page: 0, size: 10 }));
    dispatch(fetchArticlesRequest({ page: 0, size: 10 }));
    dispatch(fetchCategoriesRequest({ all: true }));
    dispatch(fetchFounderRequest());
  }, [dispatch]);

  const safeLaws = Array.isArray(laws) ? laws : [];
  const safeAdvocates = Array.isArray(advocates) ? advocates : [];
  const safeCategories = Array.isArray(categories) ? categories : [];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      <HeroSection />
      <StatsOverview
        lawsCount={safeLaws.length}
        advocatesCount={safeAdvocates.length}
        categoriesCount={safeCategories.length}
      />
      <StatutoryExplorer laws={safeLaws} />
      <AdvocatesSpotlight advocates={safeAdvocates} />
      <LeadershipSpotlight founder={founder} />

      <section className="py-8 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
              General Legal Knowledge vs. Formal Representation
            </p>
            <p className="text-xs text-slate-400 max-w-4xl mx-auto leading-relaxed">
              LegalGuruji is an Indian legal knowledge and legal assistance platform created to make legal knowledge easier for ordinary people to understand and access. The statutory information and articles provided do not constitute formal legal advice. For personalized assistance, users may connect with registered independent advocates.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
