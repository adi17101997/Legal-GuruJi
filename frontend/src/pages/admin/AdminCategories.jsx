import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Layers, Plus, Edit, Scale, CheckCircle2 } from 'lucide-react';
import {
  fetchCategoriesRequest,
  createCategoryRequest,
  updateCategoryRequest
} from '../../store/slices/legalCategorySlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import FormField from '../../components/common/FormField';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';

const AdminCategories = () => {
  const dispatch = useDispatch();
  const { categories = [], total = 0, meta, loading } = useSelector((state) => state.legalCategory || {});
  const [page, setPage] = useState(0);
  const SIZE = 10;

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ page, size: SIZE, include_inactive: 'true' }));
  }, [dispatch, page]);

  const handleOpenCreate = () => {
    setEditingCat(null);
    setName('');
    setDescription('');
    setModalOpen(true);
  };

  const handleOpenEdit = (cat) => {
    setEditingCat(cat);
    setName(cat.name);
    setDescription(cat.description);
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingCat) {
      dispatch(updateCategoryRequest({ id: editingCat.id, name, description }));
    } else {
      dispatch(createCategoryRequest({ name, description }));
    }
    setModalOpen(false);
    setTimeout(() => {
      dispatch(fetchCategoriesRequest());
    }, 600);
  };

  const safeCategories = Array.isArray(categories) ? categories : [];

  return (
    <DashboardLayout title="Indian Legal Jurisprudence Categories (26 Disciplines)">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Configure substantive law categories, statutory scopes, and legal practice domains across India.
          </p>
          <Button onClick={handleOpenCreate} variant="primary" size="sm" className="font-bold shadow-lg shadow-amber-500/20">
            <Plus className="w-4 h-4 mr-1" /> Add Legal Category
          </Button>
        </div>

        {/* Grid */}
        {loading ? (
          <LoadingSpinner text="Loading categories..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {safeCategories.map((cat) => (
              <div
                key={cat.id}
                className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl flex flex-col justify-between space-y-3 transition-all hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-lg border border-amber-500/20 font-mono">
                      ID #{cat.id}
                    </span>
                    <Badge variant={cat.is_active ? 'success' : 'default'} size="xs">
                      {cat.is_active ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white font-serif">{cat.name}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed mt-1">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-mono text-[11px] text-slate-400">/{cat.slug}</span>
                  <button
                    onClick={() => handleOpenEdit(cat)}
                    className="p-1.5 px-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 font-semibold transition-colors"
                  >
                    <Edit className="w-3.5 h-3.5 text-amber-500" /> Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />

        {/* Modal: Create/Edit Category */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingCat ? `Edit Category: ${editingCat.name}` : 'Create New Legal Category'}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSave} className="space-y-4 text-xs pt-2">
            <FormField
              label="Legal Category Name"
              name="name"
              placeholder="e.g. Environmental & Forest Laws"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <FormField
              label="Statutory Scope & Description"
              name="description"
              as="textarea"
              rows={4}
              placeholder="Describe scope, relevant acts, and court jurisdiction..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
              <Button type="button" onClick={() => setModalOpen(false)} variant="secondary" size="sm">
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" className="font-bold">
                {editingCat ? 'Save Changes' : 'Create Category'}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default AdminCategories;
