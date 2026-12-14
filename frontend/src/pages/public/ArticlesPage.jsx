import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BookOpen, Search, GraduationCap, Scale, Plus } from 'lucide-react';
import { fetchArticlesRequest, createArticleRequest } from '../../store/slices/articleSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';
import Pagination from '../../components/common/Pagination';
import ArticleCard from '../../components/articles/ArticleCard';
import AddArticleModal from '../../components/articles/AddArticleModal';

const SIZE = 10;

const ArticlesPage = () => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [page, setPage] = useState(0);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const { articles, total, meta, loading } = useSelector((state) => state.articles);
  const { categories } = useSelector((state) => state.legalCategories);
  const { isAuthenticated, user } = useSelector((state) => state.auth || {});
  const canManageModules = isAuthenticated && ['ADMIN', 'OWNER', 'ADVOCATE'].includes(user?.role);

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchArticlesRequest({ search: searchTerm, category_id: selectedCategory, page, size: SIZE }));
  }, [dispatch, searchTerm, selectedCategory, page]);

  const safeArticles = Array.isArray(articles) ? articles : [];
  const safeCategories = Array.isArray(categories) ? categories : [];

  const handlePublish = (payload) => {
    dispatch(createArticleRequest(payload));
    showToast('New syllabus module added to curriculum', 'success');
    setAddModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-poppins selection:bg-amber-500 selection:text-slate-950 py-10 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="border-b border-slate-850 pb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <GraduationCap className="w-4 h-4 text-amber-400" />
              <span>Indian Law Educational Curriculum &amp; Syllabus</span>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-mono bg-sky-500/10 border border-sky-500/30 text-sky-400 font-semibold flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" /> Law Student &amp; Citizen Study Modules
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-serif tracking-tight leading-tight">
                Legal Education Syllabus &amp; Subject Modules
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed mt-3">
                Pure academic law curriculum, statutory explanations, and procedural guides across Constitutional Law, Criminal Procedure (BNSS 2023), Law of Contracts, CPC 1908, Environmental Jurisprudence, and Evidence Law.
              </p>
            </div>
            {canManageModules && (
              <Button type="button" variant="primary" size="sm" onClick={() => setAddModalOpen(true)} className="shrink-0 font-bold shadow-lg shadow-amber-500/20">
                <Plus className="w-4 h-4 mr-1.5" /> Add Syllabus Module
              </Button>
            )}
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2 relative">
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setPage(0); }}
              placeholder="Search curriculum modules (e.g. Writs, Zero FIR, Injunctions, Consideration, Section 138)..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-950 border border-slate-750 text-sm font-medium text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 shadow-inner"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => { setSelectedCategory(e.target.value); setPage(0); }}
            className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-750 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 shadow-inner cursor-pointer"
          >
            <option value="" className="bg-slate-900 text-slate-400">All {safeCategories.length || ''} Legal Subjects</option>
            {safeCategories.map((cat) => (
              <option key={cat.id} value={cat.id} className="bg-slate-900 text-white">{cat.name}</option>
            ))}
          </select>
        </div>

        <div>
          {loading ? (
            <div className="py-24 text-center space-y-4">
              <div className="w-12 h-12 rounded-full border-2 border-amber-500 border-t-transparent animate-spin mx-auto" />
              <p className="text-sm text-slate-400 font-medium">Loading syllabus modules from database...</p>
            </div>
          ) : safeArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {safeArticles.map((art) => <ArticleCard key={art.id} art={art} />)}
            </div>
          ) : (
            <div className="py-20 text-center rounded-3xl bg-slate-900/40 border border-slate-800 space-y-3">
              <Scale className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-xl font-bold text-white font-serif">No syllabus modules match your filter</h3>
              <p className="text-xs text-slate-400">Try searching for other legal topics or resetting your filters.</p>
              <Button variant="outline" size="sm" onClick={() => { setSearchTerm(''); setSelectedCategory(''); setPage(0); }}>
                Reset Filters
              </Button>
            </div>
          )}
          <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />
        </div>

        <AddArticleModal isOpen={addModalOpen} onClose={() => setAddModalOpen(false)} categories={safeCategories} onSubmit={handlePublish} />
      </div>
    </div>
  );
};

export default ArticlesPage;
