import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import FormField from '../common/FormField';
import Button from '../common/Button';

const AddArticleModal = ({ isOpen, onClose, categories, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [readTime, setReadTime] = useState(7);

  useEffect(() => {
    if (isOpen && !categoryId && categories.length > 0) {
      setCategoryId(categories[0].id);
    }
  }, [isOpen, categoryId, categories]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title,
      excerpt,
      content_markdown: content,
      legal_category_id: Number(categoryId) || (categories[0]?.id || 1),
      read_time_minutes: Number(readTime) || 7,
      status: 'PUBLISHED',
    });
    setTitle('');
    setExcerpt('');
    setContent('');
    setReadTime(7);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Syllabus Module" maxWidth="max-w-2xl">
      <form onSubmit={handleSubmit} className="space-y-4 text-xs pt-2">
        <FormField
          label="Module Title"
          name="newTitle"
          placeholder="e.g. Constitutional Law Syllabus: Directive Principles & Fundamental Duties"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FormField
            label="Legal Subject Category"
            name="newCategoryId"
            as="select"
            options={categories.map((c) => ({ label: c.name, value: c.id }))}
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            required
          />
          <FormField
            label="Estimated Study Time (Minutes)"
            name="newReadTime"
            type="number"
            value={readTime}
            onChange={(e) => setReadTime(e.target.value)}
          />
        </div>
        <FormField
          label="Short Summary / Excerpt"
          name="newExcerpt"
          placeholder="Brief academic overview of this syllabus module..."
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          required
        />
        <FormField
          label="Full Syllabus Content (Markdown Supported)"
          name="newContent"
          as="textarea"
          rows={8}
          placeholder="## Module Overview&#10;Enter statutory sections, doctrines, and study notes..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
          <Button type="button" variant="secondary" size="sm" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary" size="sm" className="font-bold">Publish Module</Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddArticleModal;
