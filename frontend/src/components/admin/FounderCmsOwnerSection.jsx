import React from 'react';
import Badge from '../common/Badge';
import FormField from '../common/FormField';

const FounderCmsOwnerSection = ({ formik }) => (
  <div className="space-y-6 border-b border-slate-200 dark:border-slate-800 pb-8">
    <div className="flex items-center gap-2">
      <Badge variant="warning">Institutional Patron &amp; Owner</Badge>
      <span className="text-sm font-bold text-slate-900 dark:text-white font-serif">Vijya Kashyap</span>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormField label="Owner Full Name" name="owner_name" value={formik.values.owner_name} onChange={formik.handleChange} onBlur={formik.handleBlur} error={formik.touched.owner_name && formik.errors.owner_name} required />
      <FormField label="Owner Official Title / Designation" name="owner_title" value={formik.values.owner_title} onChange={formik.handleChange} onBlur={formik.handleBlur} error={formik.touched.owner_title && formik.errors.owner_title} required />
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormField label="Ministry / Background" name="owner_ministry" value={formik.values.owner_ministry} onChange={formik.handleChange} onBlur={formik.handleBlur} />
      <FormField label="Owner Official Email" name="owner_email" type="email" value={formik.values.owner_email} onChange={formik.handleChange} onBlur={formik.handleBlur} />
    </div>

    <div>
      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Owner Biography &amp; Legal Credentials</label>
      <textarea
        name="owner_bio"
        rows={4}
        value={formik.values.owner_bio}
        onChange={formik.handleChange}
        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 font-sans leading-relaxed"
      />
    </div>
  </div>
);

export default FounderCmsOwnerSection;
