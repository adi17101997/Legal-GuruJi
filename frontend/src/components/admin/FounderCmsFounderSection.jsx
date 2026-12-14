import React from 'react';
import Badge from '../common/Badge';
import FormField from '../common/FormField';

const textareaCls =
  'w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 leading-relaxed';

const FounderCmsFounderSection = ({ formik, founder }) => (
  <div className="space-y-6">
    <div className="flex items-center gap-2">
      <Badge variant="default">Founder &amp; Software Architect</Badge>
      <span className="text-sm font-bold text-slate-900 dark:text-white font-serif">Aditya Akash Kashyap</span>
    </div>

    <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center gap-4">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-sky-600 to-amber-400 flex items-center justify-center text-slate-950 text-xl font-black shrink-0 overflow-hidden shadow-md">
        {founder?.image_url ? <img src={founder.image_url} alt={founder.name} className="w-full h-full object-cover" /> : <span>AK</span>}
      </div>
      <div className="space-y-0.5">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white">Profile Avatar &amp; Bio Sync</h4>
        <p className="text-xs text-slate-500 dark:text-slate-400">Dynamic credentials served via `/api/v1/founder` to `/founder` and Homepage leadership spotlight.</p>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormField label="Founder Full Name" name="name" value={formik.values.name} onChange={formik.handleChange} onBlur={formik.handleBlur} error={formik.touched.name && formik.errors.name} required />
      <FormField label="Founder Title" name="title" value={formik.values.title} onChange={formik.handleChange} onBlur={formik.handleBlur} error={formik.touched.title && formik.errors.title} required />
    </div>

    <div>
      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Short Biographical Description (Required)</label>
      <textarea name="bio_short" rows={2} value={formik.values.bio_short} onChange={formik.handleChange} className={`${textareaCls} text-sm`} />
    </div>

    <div>
      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Full Origin Story</label>
      <textarea name="story" rows={4} value={formik.values.story} onChange={formik.handleChange} className={`${textareaCls} text-sm`} />
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[
        { name: 'vision', label: 'The Vision' },
        { name: 'mission', label: 'The Mission' },
        { name: 'philosophy', label: 'The Philosophy' },
      ].map(({ name, label }) => (
        <div key={name}>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{label}</label>
          <textarea name={name} rows={3} value={formik.values[name]} onChange={formik.handleChange} className={`${textareaCls} text-xs`} />
        </div>
      ))}
    </div>
  </div>
);

export default FounderCmsFounderSection;
