import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  GraduationCap,
  Plus,
  Edit,
  Clock,
  BookOpen,
  CheckCircle2,
  Trash2,
  Edit2,
  Layers,
  Sparkles
} from 'lucide-react';
import {
  fetchCoursesRequest,
  createCourseRequest
} from '../../store/slices/courseSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import FormField from '../../components/common/FormField';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';
import api from '../../services/api';

const AdminCourses = () => {
  const dispatch = useDispatch();
  const { courses = [], total = 0, meta, loading } = useSelector((state) => state.courses || {});
  const { categories = [] } = useSelector((state) => state.legalCategory || {});
  const [page, setPage] = useState(0);
  const SIZE = 10;

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionSuccess, setActionSuccess] = useState('');

  // Create Form State
  const [createForm, setCreateForm] = useState({
    title: '',
    description: '',
    categoryId: '',
    difficulty: 'BEGINNER',
    duration: 60,
    thumbnailUrl: '',
    status: 'PUBLISHED',
  });

  // Edit Form State
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    category_id: '',
    difficulty: 'BEGINNER',
    estimated_duration_minutes: 60,
    thumbnail_url: '',
    status: 'PUBLISHED',
  });

  useEffect(() => {
    dispatch(fetchCoursesRequest({ page, size: SIZE }));
  }, [dispatch, page]);

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
  }, [dispatch]);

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
      setTimeout(() => {
        setCreateModalOpen(false);
        setActionSuccess('');
        setCreateForm({
          title: '',
          description: '',
          categoryId: '',
          difficulty: 'BEGINNER',
          duration: 60,
          thumbnailUrl: '',
          status: 'PUBLISHED',
        });
        dispatch(fetchCoursesRequest());
      }, 600);
    } catch (err) {
      alert(err?.response?.data?.message || err.message || 'Failed to create course');
    } finally {
      setActionLoading(false);
    }
  };

  const openEditModal = (course) => {
    setSelectedCourse(course);
    setEditForm({
      title: course.title,
      description: course.description,
      category_id: course.category_id || course.category?.id || 1,
      difficulty: course.difficulty,
      estimated_duration_minutes: course.estimated_duration_minutes,
      thumbnail_url: course.thumbnail_url || '',
      status: course.status || 'PUBLISHED',
    });
    setEditModalOpen(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCourse) return;
    setActionLoading(true);
    try {
      await api.put(`/admin/courses/${selectedCourse.id}`, editForm);
      setActionSuccess('Course updated in real time!');
      setTimeout(() => {
        setEditModalOpen(false);
        setActionSuccess('');
        setSelectedCourse(null);
        dispatch(fetchCoursesRequest());
      }, 600);
    } catch (err) {
      alert(err?.response?.data?.message || err.message || 'Failed to update course');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteCourse = async (courseId, title) => {
    if (window.confirm(`Are you sure you want to permanently delete course "${title}" from the database?`)) {
      try {
        await api.delete(`/admin/courses/${courseId}`);
        dispatch(fetchCoursesRequest());
      } catch (err) {
        alert(err?.response?.data?.message || err.message || 'Failed to delete course');
      }
    }
  };

  const safeCourses = Array.isArray(courses) ? courses : [];

  return (
    <DashboardLayout title="Legal Education Course & Curriculum Studio">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white font-serif">
              Master Course Catalog &amp; Student Syllabi
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Manage courses, lessons, duration, and curriculum stored in the database. Changes reflect in real time.
            </p>
          </div>
          <Button
            onClick={() => setCreateModalOpen(true)}
            variant="primary"
            size="sm"
            className="font-bold shadow-lg shadow-amber-500/20 shrink-0"
          >
            <Plus className="w-4 h-4 mr-1" /> Add New Course
          </Button>
        </div>

        {/* Courses Grid */}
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
            {safeCourses.map((course) => (
              <div
                key={course.id}
                className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl overflow-hidden flex flex-col justify-between transition-all hover:border-amber-500/50"
              >
                <div>
                  <img
                    src={course.thumbnail_url || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600'}
                    alt={course.title}
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="warning" size="xs">
                        {course.difficulty}
                      </Badge>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 font-mono">
                        <Clock className="w-3.5 h-3.5 text-amber-500" /> {course.estimated_duration_minutes} Mins
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-2 font-serif">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                      {course.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> {course.status || 'PUBLISHED'}
                  </span>
                  <div className="flex items-center gap-1">
                    <Button
                      onClick={() => openEditModal(course)}
                      variant="ghost"
                      size="sm"
                      className="text-[11px] px-2.5 py-1 text-slate-700 dark:text-slate-300"
                    >
                      <Edit2 className="w-3.5 h-3.5 mr-1 text-amber-500" /> Edit
                    </Button>
                    <Button
                      onClick={() => handleDeleteCourse(course.id, course.title)}
                      variant="danger"
                      size="sm"
                      className="text-[11px] px-2 py-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />

        {/* Modal: Create Course */}
        <Modal
          isOpen={createModalOpen}
          onClose={() => setCreateModalOpen(false)}
          title="Create New Legal Course"
          maxWidth="max-w-xl"
        >
          {actionSuccess && (
            <div className="p-3 mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> {actionSuccess}
            </div>
          )}
          <form onSubmit={handleCreate} className="space-y-4 text-xs pt-2">
            <FormField
              label="Course Title"
              name="title"
              placeholder="e.g. Constitutional Remedies & Writ Jurisprudence"
              value={createForm.title}
              onChange={(e) => setCreateForm({ ...createForm, title: e.target.value })}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <FormField
                label="Legal Category"
                name="categoryId"
                as="select"
                options={categories.map((c) => ({ label: c.name, value: c.id }))}
                value={createForm.categoryId}
                onChange={(e) => setCreateForm({ ...createForm, categoryId: e.target.value })}
                required
              />

              <FormField
                label="Difficulty"
                name="difficulty"
                as="select"
                options={[
                  { label: 'Beginner', value: 'BEGINNER' },
                  { label: 'Intermediate', value: 'INTERMEDIATE' },
                  { label: 'Advanced', value: 'ADVANCED' },
                ]}
                value={createForm.difficulty}
                onChange={(e) => setCreateForm({ ...createForm, difficulty: e.target.value })}
              />

              <FormField
                label="Duration (Minutes)"
                name="duration"
                type="number"
                value={createForm.duration}
                onChange={(e) => setCreateForm({ ...createForm, duration: e.target.value })}
              />
            </div>

            <FormField
              label="Thumbnail Image URL"
              name="thumbnailUrl"
              placeholder="https://images.unsplash.com/..."
              value={createForm.thumbnailUrl}
              onChange={(e) => setCreateForm({ ...createForm, thumbnailUrl: e.target.value })}
            />

            <FormField
              label="Course Description & Learning Outcomes"
              name="description"
              as="textarea"
              rows={4}
              placeholder="Summary of statutory provisions and learning modules..."
              value={createForm.description}
              onChange={(e) => setCreateForm({ ...createForm, description: e.target.value })}
              required
            />

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
              <Button type="button" onClick={() => setCreateModalOpen(false)} variant="secondary" size="sm">
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" className="font-bold" disabled={actionLoading}>
                {actionLoading ? 'Saving...' : 'Publish Course to Database'}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Modal: Edit Course */}
        <Modal
          isOpen={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          title={`Edit Course: ${selectedCourse?.title}`}
          maxWidth="max-w-xl"
        >
          {actionSuccess && (
            <div className="p-3 mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> {actionSuccess}
            </div>
          )}
          <form onSubmit={handleEditSubmit} className="space-y-4 text-xs pt-2">
            <FormField
              label="Course Title"
              name="title"
              value={editForm.title}
              onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <FormField
                label="Difficulty"
                name="difficulty"
                as="select"
                options={[
                  { label: 'Beginner', value: 'BEGINNER' },
                  { label: 'Intermediate', value: 'INTERMEDIATE' },
                  { label: 'Advanced', value: 'ADVANCED' },
                ]}
                value={editForm.difficulty}
                onChange={(e) => setEditForm({ ...editForm, difficulty: e.target.value })}
              />

              <FormField
                label="Duration (Minutes)"
                name="estimated_duration_minutes"
                type="number"
                value={editForm.estimated_duration_minutes}
                onChange={(e) => setEditForm({ ...editForm, estimated_duration_minutes: e.target.value })}
              />

              <FormField
                label="Status"
                name="status"
                as="select"
                options={[
                  { label: 'PUBLISHED', value: 'PUBLISHED' },
                  { label: 'DRAFT', value: 'DRAFT' },
                ]}
                value={editForm.status}
                onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
              />
            </div>

            <FormField
              label="Thumbnail URL"
              name="thumbnail_url"
              value={editForm.thumbnail_url}
              onChange={(e) => setEditForm({ ...editForm, thumbnail_url: e.target.value })}
            />

            <FormField
              label="Course Description"
              name="description"
              as="textarea"
              rows={4}
              value={editForm.description}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              required
            />

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
              <Button type="button" onClick={() => setEditModalOpen(false)} variant="secondary" size="sm">
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" className="font-bold" disabled={actionLoading}>
                {actionLoading ? 'Updating...' : 'Save Real-Time Changes'}
              </Button>
            </div>
          </form>
        </Modal>

      </div>
    </DashboardLayout>
  );
};

export default AdminCourses;
