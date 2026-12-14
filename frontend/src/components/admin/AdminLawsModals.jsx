import React from 'react';
import Modal from '../common/Modal';
import FormField from '../common/FormField';
import Button from '../common/Button';

export const AddActModal = ({ isOpen, onClose, formik, categories }) => (
  <Modal isOpen={isOpen} onClose={onClose} title="Author New Statutory Act">
    <form onSubmit={formik.handleSubmit} className="space-y-4 pt-2">
      <FormField label="Full Statutory Act Title" name="title" value={formik.values.title} onChange={formik.handleChange} error={formik.touched.title && formik.errors.title} placeholder="e.g. The Bharatiya Nyaya Sanhita, 2023" required />
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Short Name / Acronym" name="short_name" value={formik.values.short_name} onChange={formik.handleChange} placeholder="e.g. BNS 2023" />
        <FormField label="Enactment Year" name="year" type="number" value={formik.values.year} onChange={formik.handleChange} required />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Act Number / Gazette Ref" name="act_number" value={formik.values.act_number} onChange={formik.handleChange} placeholder="e.g. Act No. 45 of 2023" />
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Legal Category</label>
          <select name="legal_category_id" value={formik.values.legal_category_id} onChange={formik.handleChange} className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm">
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Statutory Description</label>
        <textarea name="description" rows={3} value={formik.values.description} onChange={formik.handleChange} className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm" placeholder="Summary of this code..." />
      </div>
      <div className="pt-4 flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
        <Button type="submit" variant="primary">Save &amp; Publish Act</Button>
      </div>
    </form>
  </Modal>
);

export const AddSectionModal = ({ isOpen, onClose, formik }) => (
  <Modal isOpen={isOpen} onClose={onClose} title="Author Statutory Section with Layman Explanation">
    <form onSubmit={formik.handleSubmit} className="space-y-4 pt-2">
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Section / Article No." name="section_number" value={formik.values.section_number} onChange={formik.handleChange} placeholder="e.g. Section 103 / Article 21" required />
        <FormField label="Section Title" name="title" value={formik.values.title} onChange={formik.handleChange} placeholder="e.g. Punishment for Murder" required />
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Official Bare Act Statutory Text <span className="text-amber-500">*</span></label>
        <textarea name="statutory_text" rows={4} value={formik.values.statutory_text} onChange={formik.handleChange} className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-xs" placeholder="Paste exact bare act wording..." />
      </div>
      <div>
        <label className="block text-xs font-semibold text-amber-600 dark:text-amber-300 uppercase tracking-wider mb-2">Plain English Layman Explanation (Crucial) <span className="text-amber-500">*</span></label>
        <textarea name="layman_explanation" rows={3} value={formik.values.layman_explanation} onChange={formik.handleChange} className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-amber-500/50 text-slate-900 dark:text-white text-sm" placeholder="Explain in simple words what this section means for an ordinary citizen..." />
      </div>
      <FormField label="Practical Real-World Example" name="practical_examples" value={formik.values.practical_examples} onChange={formik.handleChange} placeholder="e.g. A shoots B with intention to kill..." />
      <div className="pt-4 flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
        <Button type="submit" variant="primary">Save Section</Button>
      </div>
    </form>
  </Modal>
);

export const BulkIngestModal = ({ isOpen, onClose, ingestJson, setIngestJson, ingestStatus, onSubmit }) => (
  <Modal isOpen={isOpen} onClose={onClose} title="Bulk Statutory JSON / India Code Ingestion" size="lg">
    <form onSubmit={onSubmit} className="space-y-4">
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Paste a validated LegalGuruji statutory JSON package (or <code>{`{ "format": "INDIA_CODE", "data": { ... } }`}</code>) to idempotently upsert acts, sections, crosswalks, and judgments.
      </p>
      <textarea
        rows={10}
        value={ingestJson}
        onChange={(e) => setIngestJson(e.target.value)}
        className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-xs"
        placeholder='{"laws": [{"title": "...", "slug": "...", "year": 2024, "sections": [...]}]}'
      />
      {ingestStatus && <div className="p-3 rounded-xl bg-slate-900 text-amber-300 font-mono text-xs break-all">{ingestStatus}</div>}
      <div className="flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={onClose}>Close</Button>
        <Button type="submit" variant="primary">Run Upsert Ingestion</Button>
      </div>
    </form>
  </Modal>
);
