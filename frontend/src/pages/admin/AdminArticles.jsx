import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus } from 'lucide-react';
import {
  fetchArticlesRequest,
  createArticleRequest,
  updateArticleRequest,
  deleteArticleRequest,
} from '../../store/slices/articleSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import { useToast } from '../../context/ToastContext';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';
import AdminArticleCard from '../../components/admin/AdminArticleCard';
import AdminArticleModal from '../../components/admin/AdminArticleModal';

const SIZE = 10;
const EMPTY_FORM = {
  title: '',
  excerpt: '',
  contentMarkdown: '',
  categoryId: '',
  readTime: 6,
  thumbnailUrl: '',
};

const AdminArticles = () => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const { articles = [], total = 0, meta, loading } = useSelector((state) => state.articles || {});
  const { categories = [] } = useSelector((state) => state.legalCategory || {});
  const [page, setPage] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    dispatch(fetchArticlesRequest({ page, size: SIZE }));
  }, [dispatch, page]);

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
  }, [dispatch]);

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const openCreateModal = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, categoryId: categories[0]?.id || '' });
    setModalOpen(true);
  };

  const openEditModal = (art) => {
    setEditingId(art.id);
    setForm({
      title: art.title || '',
      excerpt: art.excerpt || '',
      contentMarkdown: art.content_markdown || '',
      categoryId: art.legal_category_id || art.category?.id || '',
      readTime: art.read_time_minutes || 6,
      thumbnailUrl: art.thumbnail_url || '',
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      excerpt: form.excerpt,
      content_markdown: form.contentMarkdown,
      legal_category_id: Number(form.categoryId) || categories[0]?.id || 1,
      read_time_minutes: Number(form.readTime),
      thumbnail_url: form.thumbnailUrl,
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

        {loading ? (
          <LoadingSpinner text="Loading articles studio..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {safeArticles.map((art) => (
              <AdminArticleCard key={art.id} article={art} onEdit={openEditModal} onDelete={handleDelete} />
            ))}
          </div>
        )}

        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />

        <AdminArticleModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
          editingId={editingId}
          categories={categories}
          form={form}
          setField={setField}
        />
      </div>
    </DashboardLayout>
  );
};

export default AdminArticles;
