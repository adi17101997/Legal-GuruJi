import React from 'react';
import Modal from '../common/Modal';
import FormField from '../common/FormField';
import Button from '../common/Button';

const AdminArticleModal = ({
  isOpen,
  onClose,
  onSave,
  editingId,
  categories,
  form,
  setField,
}) => (
  <Modal
    isOpen={isOpen}
    onClose={onClose}
    title={editingId ? 'Edit Syllabus Module' : 'Add New Syllabus Module'}
    maxWidth="max-w-2xl"
  >
    <form onSubmit={onSave} className="space-y-4 text-xs pt-2">
      <FormField
        label="Article Title"
        name="title"
        placeholder="e.g. Landmark Precedents on Anticipatory Bail in India"
        value={form.title}
        onChange={(e) => setField('title', e.target.value)}
        required
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormField
          label="Legal Category"
          name="categoryId"
          as="select"
          options={categories.map((c) => ({ label: c.name, value: c.id }))}
          value={form.categoryId}
          onChange={(e) => setField('categoryId', e.target.value)}
          required
        />

        <FormField
          label="Read Time (Minutes)"
          name="readTime"
          type="number"
          value={form.readTime}
          onChange={(e) => setField('readTime', e.target.value)}
        />
      </div>

      <FormField
        label="Thumbnail Image URL"
        name="thumbnailUrl"
        placeholder="https://images.unsplash.com/..."
        value={form.thumbnailUrl}
        onChange={(e) => setField('thumbnailUrl', e.target.value)}
      />

      <FormField
        label="Short Summary / Excerpt"
        name="excerpt"
        placeholder="Brief 2-sentence summary for previews..."
        value={form.excerpt}
        onChange={(e) => setField('excerpt', e.target.value)}
        required
      />

      <FormField
        label="Article Content (Markdown Supported)"
        name="contentMarkdown"
        as="textarea"
        rows={8}
        placeholder="Full article content with headings, statutory sections, and case citations..."
        value={form.contentMarkdown}
        onChange={(e) => setField('contentMarkdown', e.target.value)}
        required
      />

      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
        <Button type="button" onClick={onClose} variant="secondary" size="sm">
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="sm" className="font-bold">
          {editingId ? 'Save Module Changes' : 'Publish Module'}
        </Button>
      </div>
    </form>
  </Modal>
);

export default AdminArticleModal;
