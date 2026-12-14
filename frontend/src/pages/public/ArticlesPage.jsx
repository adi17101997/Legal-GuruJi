import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Search,
  Clock,
  GraduationCap,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Filter,
  Scale,
  Landmark,
  FileText,
  ShieldCheck,
  CheckCircle2,
  Plus
} from 'lucide-react';
import { fetchArticlesRequest, createArticleRequest } from '../../store/slices/articleSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import FormField from '../../components/common/FormField';
import Pagination from '../../components/common/Pagination';

const ArticlesPage = () => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [page, setPage] = useState(0);
  const SIZE = 10;
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategoryId, setNewCategoryId] = useState('');
  const [newExcerpt, setNewExcerpt] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newReadTime, setNewReadTime] = useState(7);

  const { articles, total, meta, loading } = useSelector((state) => state.articles);
  const { categories } = useSelector((state) => state.legalCategories);
  const { isAuthenticated, user } = useSelector((state) => state.auth || {});
  const canManageModules = isAuthenticated && ['ADMIN', 'OWNER', 'ADVOCATE'].includes(user?.role);

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
  }, [dispatch]);

  useEffect(() => {
    const params = {
      search: searchTerm,
      category_id: selectedCategory,
      page,
      size: SIZE,
    };
    dispatch(fetchArticlesRequest(params));
  }, [dispatch, searchTerm, selectedCategory, page]);

  const safeArticles = Array.isArray(articles) ? articles : [];
  const safeCategories = Array.isArray(categories) ? categories : [];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-poppins selection:bg-amber-500 selection:text-slate-950 py-10 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        
        {/* ========================================================================= */}
        {/* 1. HEADER: ACADEMIC LAW CURRICULUM & SYLLABUS */}
        {/* ========================================================================= */}
        <div className="border-b border-slate-850 pb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <GraduationCap className="w-4 h-4 text-amber-400" />
              <span>Indian Law Educational Curriculum & Syllabus</span>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-mono bg-sky-500/10 border border-sky-500/30 text-sky-400 font-semibold flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" /> Law Student & Citizen Study Modules
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-serif tracking-tight leading-tight">
                Legal Education Syllabus & Subject Modules
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed mt-3">
                Pure academic law curriculum, statutory explanations, and procedural guides across Constitutional Law, Criminal Procedure (BNSS 2023), Law of Contracts, CPC 1908, Environmental Jurisprudence, and Evidence Law—structured for rigorous learning.
              </p>
            </div>
            {canManageModules && (
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => {
                  setNewCategoryId(safeCategories[0]?.id || '');
                  setAddModalOpen(true);
                }}
                className="shrink-0 font-bold shadow-lg shadow-amber-500/20"
              >
                <Plus className="w-4 h-4 mr-1.5" /> Add Syllabus Module
              </Button>
            )}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. SEARCH & SUBJECT FILTER BAR */}
        {/* ========================================================================= */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2 relative">
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search curriculum modules (e.g. Writs, Zero FIR, Injunctions, Consideration, Section 138)..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-950 border border-slate-750 text-sm font-medium text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 shadow-inner"
            />
          </div>

          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-750 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 shadow-inner cursor-pointer"
            >
              <option value="" className="bg-slate-900 text-slate-400">
                All {safeCategories.length || ''} Legal Subjects
              </option>
              {safeCategories.map((cat) => (
                <option key={cat.id} value={cat.id} className="bg-slate-900 text-white">
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. SYLLABUS MODULES GRID */}
        {/* ========================================================================= */}
        <div>
          {loading ? (
            <div className="py-24 text-center space-y-4">
              <div className="w-12 h-12 rounded-full border-2 border-amber-500 border-t-transparent animate-spin mx-auto" />
              <p className="text-sm text-slate-400 font-medium">Loading syllabus modules from database...</p>
            </div>
          ) : safeArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {safeArticles.map((art) => (
                <Link
                  key={art.id}
                  to={`/articles/${art.slug}`}
                  className="p-7 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between group shadow-xl backdrop-blur-md"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30 truncate max-w-[70%]">
                        {art.category?.name || 'Law Curriculum'}
                      </span>
                      <span className="text-xs font-mono text-slate-400 flex items-center gap-1 font-semibold whitespace-nowrap shrink-0">
                        <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        {art.read_time_minutes || 7} min study
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors font-serif leading-snug">
                        {art.title}
                      </h3>
                      {art.law && (
                        <p className="text-xs font-mono text-amber-400/90 mt-1">
                          Ref: {art.law.title}
                        </p>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1.5 font-mono text-sky-400">
                      <GraduationCap className="w-4 h-4 text-sky-400" />
                      Academic Module
                    </span>
                    <span className="text-amber-400 group-hover:translate-x-1 transition-transform flex items-center font-bold">
                      Read Full Syllabus <ChevronRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center rounded-3xl bg-slate-900/40 border border-slate-800 space-y-3">
              <Scale className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-xl font-bold text-white font-serif">No syllabus modules match your filter</h3>
              <p className="text-xs text-slate-400">Try searching for other legal topics or resetting your filters.</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('');
                }}
              >
                Reset Filters
              </Button>
            </div>
          )}

          <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />
        </div>

        {/* Add Syllabus Module Modal (Admin / Advocate) */}
        <Modal
          isOpen={addModalOpen}
          onClose={() => setAddModalOpen(false)}
          title="Add New Syllabus Module"
          maxWidth="max-w-2xl"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              dispatch(
                createArticleRequest({
                  title: newTitle,
                  excerpt: newExcerpt,
                  content_markdown: newContent,
                  legal_category_id: Number(newCategoryId) || (safeCategories[0]?.id || 1),
                  read_time_minutes: Number(newReadTime) || 7,
                  status: 'PUBLISHED',
                })
              );
              showToast('New syllabus module added to curriculum', 'success');
              setAddModalOpen(false);
              setNewTitle('');
              setNewExcerpt('');
              setNewContent('');
            }}
            className="space-y-4 text-xs pt-2"
          >
            <FormField
              label="Module Title"
              name="newTitle"
              placeholder="e.g. Constitutional Law Syllabus: Directive Principles & Fundamental Duties"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              required
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FormField
                label="Legal Subject Category"
                name="newCategoryId"
                as="select"
                options={safeCategories.map((c) => ({ label: c.name, value: c.id }))}
                value={newCategoryId}
                onChange={(e) => setNewCategoryId(e.target.value)}
                required
              />
              <FormField
                label="Estimated Study Time (Minutes)"
                name="newReadTime"
                type="number"
                value={newReadTime}
                onChange={(e) => setNewReadTime(e.target.value)}
              />
            </div>
            <FormField
              label="Short Summary / Excerpt"
              name="newExcerpt"
              placeholder="Brief academic overview of this syllabus module..."
              value={newExcerpt}
              onChange={(e) => setNewExcerpt(e.target.value)}
              required
            />
            <FormField
              label="Full Syllabus Content (Markdown Supported)"
              name="newContent"
              as="textarea"
              rows={8}
              placeholder="## Module Overview&#10;Enter statutory sections, doctrines, and study notes..."
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              required
            />
            <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
              <Button type="button" variant="secondary" size="sm" onClick={() => setAddModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" className="font-bold">
                Publish Module
              </Button>
            </div>
          </form>
        </Modal>

      </div>
    </div>
  );
};

export default ArticlesPage;
