import React from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import Button from '../common/Button';
import FormField from '../common/FormField';

export const LegalHelpStep1 = ({ categories, selectedId, onSelect, onNext }) => (
  <div className="space-y-4">
    <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">1. Select the Legal Problem Area</h3>
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-60 overflow-y-auto p-2 bg-slate-950 rounded-2xl border border-slate-800">
      {categories.map((cat) => (
        <button
          type="button"
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`p-3 rounded-xl text-xs font-medium text-left border transition-all ${
            selectedId === cat.id
              ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
    <div className="pt-4 flex justify-end">
      <Button type="button" variant="primary" onClick={onNext}>Continue <ArrowRight className="w-4 h-4 ml-1.5" /></Button>
    </div>
  </div>
);

export const LegalHelpStep2 = ({ formik, onBack, onNext }) => (
  <div className="space-y-4">
    <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">2. Describe Your Matter &amp; Jurisdiction</h3>
    <FormField
      label="Matter Title / Subject"
      name="title"
      value={formik.values.title}
      onChange={formik.handleChange}
      error={formik.touched.title && formik.errors.title}
      placeholder="e.g. Received eviction notice without statutory grounds"
      required
    />
    <div>
      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
        What happened? Explain in simple layman words <span className="text-amber-400">*</span>
      </label>
      <textarea
        name="description"
        rows={4}
        value={formik.values.description}
        onChange={formik.handleChange}
        placeholder="Describe the timeline, names of parties involved, any police notices or court dates..."
        className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
      />
      {formik.touched.description && formik.errors.description && (
        <p className="mt-1 text-xs text-red-400">{formik.errors.description}</p>
      )}
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <FormField label="City / District" name="city" value={formik.values.city} onChange={formik.handleChange} error={formik.touched.city && formik.errors.city} required />
      <FormField label="State" name="state" value={formik.values.state} onChange={formik.handleChange} error={formik.touched.state && formik.errors.state} required />
    </div>
    <div className="pt-4 flex justify-between">
      <Button type="button" variant="secondary" onClick={onBack}><ArrowLeft className="w-4 h-4 mr-1.5" /> Back</Button>
      <Button type="button" variant="primary" onClick={onNext}>Continue <ArrowRight className="w-4 h-4 ml-1.5" /></Button>
    </div>
  </div>
);

export const LegalHelpStep3 = ({ formik, loading, onBack }) => (
  <div className="space-y-4">
    <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">3. Existing Proceedings &amp; Contact Info</h3>
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
      <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Status Checklist</span>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-xs text-slate-300">
        {[
          { key: 'has_fir', label: 'FIR Filed' },
          { key: 'has_court_case', label: 'Court Case Active' },
          { key: 'has_legal_notice', label: 'Legal Notice Received' },
        ].map(({ key, label }) => (
          <label key={key} className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formik.values[key]}
              onChange={(e) => formik.setFieldValue(key, e.target.checked)}
              className="rounded text-amber-500 focus:ring-amber-500 bg-slate-800"
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <FormField label="Contact Full Name" name="contact_name" value={formik.values.contact_name} onChange={formik.handleChange} error={formik.touched.contact_name && formik.errors.contact_name} required />
      <FormField label="Mobile Number" name="contact_phone" value={formik.values.contact_phone} onChange={formik.handleChange} error={formik.touched.contact_phone && formik.errors.contact_phone} placeholder="10-digit mobile" required />
      <FormField label="Email Address" name="contact_email" type="email" value={formik.values.contact_email} onChange={formik.handleChange} error={formik.touched.contact_email && formik.errors.contact_email} placeholder="name@example.com" required />
    </div>
    <div className="pt-4 flex justify-between">
      <Button type="button" variant="secondary" onClick={onBack}><ArrowLeft className="w-4 h-4 mr-1.5" /> Back</Button>
      <Button type="submit" variant="primary" size="lg" loading={loading}>Submit Assistance Request</Button>
    </div>
  </div>
);
