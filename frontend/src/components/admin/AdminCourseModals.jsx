import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import Modal from '../common/Modal';
import FormField from '../common/FormField';
import Button from '../common/Button';

const DIFFICULTY_OPTIONS = [
  { label: 'Beginner', value: 'BEGINNER' },
  { label: 'Intermediate', value: 'INTERMEDIATE' },
  { label: 'Advanced', value: 'ADVANCED' },
];

const SuccessBanner = ({ message }) =>
  message ? (
    <div className="p-3 mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
      <CheckCircle2 className="w-4 h-4" /> {message}
    </div>
  ) : null;

export const CreateCourseModal = ({ isOpen, onClose, form, setForm, categories, onSubmit, loading, success }) => (
  <Modal isOpen={isOpen} onClose={onClose} title="Create New Legal Course" maxWidth="max-w-xl">
    <SuccessBanner message={success} />
    <form onSubmit={onSubmit} className="space-y-4 text-xs pt-2">
      <FormField label="Course Title" name="title" placeholder="e.g. Constitutional Remedies & Writ Jurisprudence" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <FormField label="Legal Category" name="categoryId" as="select" options={categories.map((c) => ({ label: c.name, value: c.id }))} value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} required />
        <FormField label="Difficulty" name="difficulty" as="select" options={DIFFICULTY_OPTIONS} value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })} />
        <FormField label="Duration (Minutes)" name="duration" type="number" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
      </div>
      <FormField label="Thumbnail Image URL" name="thumbnailUrl" placeholder="https://images.unsplash.com/..." value={form.thumbnailUrl} onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })} />
      <FormField label="Course Description & Learning Outcomes" name="description" as="textarea" rows={4} placeholder="Summary of statutory provisions and learning modules..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
        <Button type="button" onClick={onClose} variant="secondary" size="sm">Cancel</Button>
        <Button type="submit" variant="primary" size="sm" className="font-bold" disabled={loading}>
          {loading ? 'Saving...' : 'Publish Course to Database'}
        </Button>
      </div>
    </form>
  </Modal>
);

export const EditCourseModal = ({ isOpen, onClose, course, form, setForm, onSubmit, loading, success }) => (
  <Modal isOpen={isOpen} onClose={onClose} title={`Edit Course: ${course?.title}`} maxWidth="max-w-xl">
    <SuccessBanner message={success} />
    <form onSubmit={onSubmit} className="space-y-4 text-xs pt-2">
      <FormField label="Course Title" name="title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <FormField label="Difficulty" name="difficulty" as="select" options={DIFFICULTY_OPTIONS} value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })} />
        <FormField label="Duration (Minutes)" name="estimated_duration_minutes" type="number" value={form.estimated_duration_minutes} onChange={(e) => setForm({ ...form, estimated_duration_minutes: e.target.value })} />
        <FormField label="Status" name="status" as="select" options={[{ label: 'PUBLISHED', value: 'PUBLISHED' }, { label: 'DRAFT', value: 'DRAFT' }]} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} />
      </div>
      <FormField label="Thumbnail URL" name="thumbnail_url" value={form.thumbnail_url} onChange={(e) => setForm({ ...form, thumbnail_url: e.target.value })} />
      <FormField label="Course Description" name="description" as="textarea" rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
        <Button type="button" onClick={onClose} variant="secondary" size="sm">Cancel</Button>
        <Button type="submit" variant="primary" size="sm" className="font-bold" disabled={loading}>
          {loading ? 'Updating...' : 'Save Real-Time Changes'}
        </Button>
      </div>
    </form>
  </Modal>
);
