import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BookOpen, Plus, FileText, Clock, Edit2, Trash2 } from 'lucide-react';
import {
  fetchArticlesRequest,
  createArticleRequest,
  updateArticleRequest,
  deleteArticleRequest,
} from '../../store/slices/articleSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import { useToast } from '../../context/ToastContext';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import FormField from '../../components/common/FormField';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';

const AdminArticles = () => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const { articles = [], total = 0, meta, loading } = useSelector((state) => state.articles || {});
  const { categories = [] } = useSelector((state) => state.legalCategory || {});
  const [page, setPage] = useState(0);
  const SIZE = 10;

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [contentMarkdown, setContentMarkdown] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [readTime, setReadTime] = useState(6);
  const [thumbnailUrl, setThumbnailUrl] = useState('');

  useEffect(() => {
    dispatch(fetchArticlesRequest({ page, size: SIZE }));
  }, [dispatch, page]);

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
  }, [dispatch]);

  const openCreateModal = () => {
    setEditingId(null);
    setTitle('');
    setExcerpt('');
    setContentMarkdown('');
    setCategoryId(categories[0]?.id || '');
    setReadTime(6);
    setThumbnailUrl('');
    setModalOpen(true);
  };

  const openEditModal = (art) => {
    setEditingId(art.id);
    setTitle(art.title || '');
    setExcerpt(art.excerpt || '');
    setContentMarkdown(art.content_markdown || '');
    setCategoryId(art.legal_category_id || art.category?.id || '');
    setReadTime(art.read_time_minutes || 6);
    setThumbnailUrl(art.thumbnail_url || '');
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const payload = {
      title,
      excerpt,
      content_markdown: contentMarkdown,
      legal_category_id: Number(categoryId) || (categories[0]?.id || 1),
      read_time_minutes: Number(readTime),
      thumbnail_url: thumbnailUrl,
      status: 'PUBLISHED',
    };

    if (editingId) {
      dispatch(updateArticleRequest({ id: editingId, ...payload }));
      showToast('Syllabus module updated successfully', 'success');
    } else {
      dispatch(createArticleRequest(payload));
      showToast('Syllabus module published successfully', 'success');
    }
    setModalOpen(false);
    setEditingId(null);
  };

  const handleDelete = (art) => {
    if (window.confirm(`Delete syllabus module "${art.title}"?`)) {
      dispatch(deleteArticleRequest(art.id));
      showToast('Syllabus module deleted successfully', 'success');
    }
  };

  const safeArticles = Array.isArray(articles) ? articles : [];

  return (
    <DashboardLayout title="Syllabus Modules & Articles Studio">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Create, edit, and manage academic syllabus modules, statutory guides, and procedural explainers ({safeArticles.length} modules).
          </p>
          <Button onClick={openCreateModal} variant="primary" size="sm" className="font-bold shadow-lg shadow-amber-500/20">
            <Plus className="w-4 h-4 mr-1" /> Add Syllabus Module
          </Button>
        </div>

        {/* Grid */}
        {loading ? (
          <LoadingSpinner text="Loading articles studio..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {safeArticles.map((art) => (
              <div
                key={art.id}
                className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl overflow-hidden flex flex-col justify-between transition-all hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div>
                  <img
                    src={art.thumbnail_url || 'https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?auto=format&fit=crop&q=80&w=600'}
                    alt={art.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 truncate max-w-[74%]">
                        {art.category?.name || 'Legal Guide'}
                      </span>
                      <span className="text-[11px] text-slate-400 flex items-center gap-1 font-mono whitespace-nowrap shrink-0">
                        <Clock className="w-3 h-3 shrink-0" /> {art.read_time_minutes} Mins
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 font-serif">{art.title}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">{art.excerpt}</p>
                  </div>
                </div>

                <div className="p-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Published
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditModal(art)}
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-amber-500 cursor-pointer"
                      title="Edit Module"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(art)}
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                      title="Delete Module"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <a
                      href={`/articles/${art.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-amber-600 dark:text-amber-400 hover:underline ml-1"
                    >
                      View →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />

        {/* Modal */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingId ? 'Edit Syllabus Module' : 'Add New Syllabus Module'}
          maxWidth="max-w-2xl"
        >
          <form onSubmit={handleSave} className="space-y-4 text-xs pt-2">
            <FormField
              label="Article Title"
              name="title"
              placeholder="e.g. Landmark Precedents on Anticipatory Bail in India"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FormField
                label="Legal Category"
                name="categoryId"
                as="select"
                options={categories.map((c) => ({ label: c.name, value: c.id }))}
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                required
              />

              <FormField
                label="Read Time (Minutes)"
                name="readTime"
                type="number"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
              />
            </div>

            <FormField
              label="Thumbnail Image URL"
              name="thumbnailUrl"
              placeholder="https://images.unsplash.com/..."
              value={thumbnailUrl}
              onChange={(e) => setThumbnailUrl(e.target.value)}
            />

            <FormField
              label="Short Summary / Excerpt"
              name="excerpt"
              placeholder="Brief 2-sentence summary for previews..."
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              required
            />

            <FormField
              label="Article Content (Markdown Supported)"
              name="contentMarkdown"
              as="textarea"
              rows={8}
              placeholder="Full article content with headings, statutory sections, and case citations..."
              value={contentMarkdown}
              onChange={(e) => setContentMarkdown(e.target.value)}
              required
            />

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
              <Button type="button" onClick={() => setModalOpen(false)} variant="secondary" size="sm">
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" className="font-bold">
                {editingId ? 'Save Module Changes' : 'Publish Module'}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default AdminArticles;
