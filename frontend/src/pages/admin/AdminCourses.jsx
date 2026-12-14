import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { GraduationCap, Plus } from 'lucide-react';
import { fetchCoursesRequest } from '../../store/slices/courseSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';
import AdminCourseCard from '../../components/admin/AdminCourseCard';
import { CreateCourseModal, EditCourseModal } from '../../components/admin/AdminCourseModals';
import api from '../../services/api';

const EMPTY_CREATE = { title: '', description: '', categoryId: '', difficulty: 'BEGINNER', duration: 60, thumbnailUrl: '', status: 'PUBLISHED' };
const SIZE = 10;

const AdminCourses = () => {
  const dispatch = useDispatch();
  const { courses = [], total = 0, meta, loading } = useSelector((state) => state.courses || {});
  const { categories = [] } = useSelector((state) => state.legalCategory || {});
  const [page, setPage] = useState(0);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionSuccess, setActionSuccess] = useState('');
  const [createForm, setCreateForm] = useState(EMPTY_CREATE);
  const [editForm, setEditForm] = useState({ title: '', description: '', category_id: '', difficulty: 'BEGINNER', estimated_duration_minutes: 60, thumbnail_url: '', status: 'PUBLISHED' });

  const refresh = () => dispatch(fetchCoursesRequest({ page, size: SIZE }));

  useEffect(() => { refresh(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [dispatch, page]);
  useEffect(() => { dispatch(fetchCategoriesRequest({ all: true })); }, [dispatch]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      await api.post('/courses', {
        title: createForm.title,
        description: createForm.description,
        legal_category_id: Number(createForm.categoryId) || (categories[0]?.id || 1),
        difficulty: createForm.difficulty,
        estimated_duration_minutes: Number(createForm.duration),
        thumbnail_url: createForm.thumbnailUrl || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600',
        status: createForm.status,
      });
      setActionSuccess('Course created and published in database!');
      setTimeout(() => { setCreateModalOpen(false); setActionSuccess(''); setCreateForm(EMPTY_CREATE); refresh(); }, 600);
    } catch (err) {
      alert(err?.response?.data?.message || err.message || 'Failed to create course');
    } finally {
      setActionLoading(false);
    }
  };

  const openEdit = (course) => {
    setSelectedCourse(course);
    setEditForm({
      title: course.title, description: course.description, category_id: course.category_id || course.category?.id || 1,
      difficulty: course.difficulty, estimated_duration_minutes: course.estimated_duration_minutes,
      thumbnail_url: course.thumbnail_url || '', status: course.status || 'PUBLISHED',
    });
    setEditModalOpen(true);
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    if (!selectedCourse) return;
    setActionLoading(true);
    try {
      await api.put(`/admin/courses/${selectedCourse.id}`, editForm);
      setActionSuccess('Course updated in real time!');
      setTimeout(() => { setEditModalOpen(false); setActionSuccess(''); setSelectedCourse(null); refresh(); }, 600);
    } catch (err) {
      alert(err?.response?.data?.message || err.message || 'Failed to update course');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to permanently delete course "${title}" from the database?`)) return;
    try {
      await api.delete(`/admin/courses/${id}`);
      refresh();
    } catch (err) {
      alert(err?.response?.data?.message || err.message || 'Failed to delete course');
    }
  };

  const safeCourses = Array.isArray(courses) ? courses : [];

  return (
    <DashboardLayout title="Legal Education Course & Curriculum Studio">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white font-serif">Master Course Catalog &amp; Student Syllabi</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Manage courses, lessons, duration, and curriculum stored in the database. Changes reflect in real time.</p>
          </div>
          <Button onClick={() => setCreateModalOpen(true)} variant="primary" size="sm" className="font-bold shadow-lg shadow-amber-500/20 shrink-0">
            <Plus className="w-4 h-4 mr-1" /> Add New Course
          </Button>
        </div>

        {loading ? (
          <LoadingSpinner text="Loading courses studio..." />
        ) : safeCourses.length === 0 ? (
          <div className="py-16 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <GraduationCap className="w-10 h-10 text-amber-500 mx-auto" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">No courses in database</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Create your first statutory course using the button above.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {safeCourses.map((course) => <AdminCourseCard key={course.id} course={course} onEdit={openEdit} onDelete={handleDelete} />)}
          </div>
        )}

        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />
        <CreateCourseModal isOpen={createModalOpen} onClose={() => setCreateModalOpen(false)} form={createForm} setForm={setCreateForm} categories={categories} onSubmit={handleCreate} loading={actionLoading} success={actionSuccess} />
        <EditCourseModal isOpen={editModalOpen} onClose={() => setEditModalOpen(false)} course={selectedCourse} form={editForm} setForm={setEditForm} onSubmit={handleEdit} loading={actionLoading} success={actionSuccess} />
      </div>
    </DashboardLayout>
  );
};

export default AdminCourses;
