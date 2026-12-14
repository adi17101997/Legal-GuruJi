import React from 'react';
import FormField from '../common/FormField';
import { PRACTICE_AREAS, PRACTICE_COURTS } from '../../constants/indiaConstants';

const RegisterLawyerFields = ({ formik, toggleItem }) => (
  <div className="space-y-4 pt-4 border-t border-slate-800">
    <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 border-b border-slate-800 pb-2 flex items-center justify-between">
      <span>2. Bar Council &amp; Professional Standing</span>
      <span className="text-[10px] text-slate-400 font-normal">Required for Lawyers List</span>
    </h3>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <FormField
        label="Bar Council Enrollment Number"
        name="bar_council_enrollment_number"
        value={formik.values.bar_council_enrollment_number}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.bar_council_enrollment_number && formik.errors.bar_council_enrollment_number}
        placeholder="e.g. D/1428/2014"
        required
      />
      <FormField
        label="State Bar Council"
        name="state_bar_council"
        value={formik.values.state_bar_council}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        placeholder="e.g. Bar Council of Delhi"
        required
      />
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <FormField label="Enrollment Year" name="enrollment_year" type="number" value={formik.values.enrollment_year} onChange={formik.handleChange} onBlur={formik.handleBlur} placeholder="e.g. 2018" />
      <FormField label="Years of Experience" name="experience_years" type="number" value={formik.values.experience_years} onChange={formik.handleChange} onBlur={formik.handleBlur} min="0" required />
      <FormField label="Introductory Consultation Fee (₹)" name="consultation_fee" type="number" value={formik.values.consultation_fee} onChange={formik.handleChange} onBlur={formik.handleBlur} min="0" />
    </div>

    <FormField
      label="Office / Chamber Address"
      name="office_address"
      value={formik.values.office_address}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      placeholder="e.g. Chamber 412, Delhi High Court Lawyers Block"
    />

    <div>
      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Select Practice Areas</label>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {PRACTICE_AREAS.map((area) => (
          <button
            type="button"
            key={area}
            onClick={() => toggleItem('practice_areas', area)}
            className={`p-2 rounded-lg text-[11px] font-medium text-left border transition-all ${
              formik.values.practice_areas.includes(area)
                ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:border-slate-600'
            }`}
          >
            {area}
          </button>
        ))}
      </div>
    </div>

    <div>
      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Practice Courts &amp; Tribunals</label>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {PRACTICE_COURTS.map((court) => (
          <button
            type="button"
            key={court}
            onClick={() => toggleItem('practice_courts', court)}
            className={`p-2 rounded-lg text-[11px] font-medium text-left border transition-all ${
              formik.values.practice_courts.includes(court)
                ? 'bg-sky-500/20 border-sky-400 text-sky-300 font-bold'
                : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:border-slate-600'
            }`}
          >
            {court}
          </button>
        ))}
      </div>
    </div>

    <FormField
      label="Professional Bio (Optional)"
      name="bio"
      as="textarea"
      rows={2}
      value={formik.values.bio}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      placeholder="Brief overview of your legal practice and core focus areas..."
    />

    <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5">
      <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-300 leading-relaxed">
        <input
          type="checkbox"
          name="bci_rule_36_accepted"
          checked={Boolean(formik.values.bci_rule_36_accepted)}
          onChange={formik.handleChange}
          className="mt-0.5 rounded border-slate-600 text-amber-500 focus:ring-amber-500"
        />
        <span>
          I confirm under <strong>Bar Council of India Rule 36</strong> that this registration is for informational directory and chamber management purposes only, and not for solicitation or advertisement.
        </span>
      </label>
      {formik.touched.bci_rule_36_accepted && formik.errors.bci_rule_36_accepted && (
        <p className="text-[11px] text-rose-400 font-medium pl-6">{formik.errors.bci_rule_36_accepted}</p>
      )}
    </div>
  </div>
);

export default RegisterLawyerFields;
