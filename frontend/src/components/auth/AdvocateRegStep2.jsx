import React from 'react';
import { ShieldCheck, AlertCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import FormField from '../common/FormField';
import { STATE_BAR_COUNCILS } from './advocateRegisterValidation';

const AdvocateRegStep2 = ({ formik, statesList, error, onBack, onNext }) => (
  <div className="space-y-4">
    <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
      <ShieldCheck className="w-5 h-5 text-amber-400" /> Bar Council Enrollment &amp; Standing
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
        as="select"
        label="State Bar Council"
        name="state_bar_council"
        value={formik.values.state_bar_council}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.state_bar_council && formik.errors.state_bar_council}
        required
      >
        <option value="" className="bg-slate-900 text-slate-400">Select State Bar Council</option>
        {STATE_BAR_COUNCILS.map((bc) => (
          <option key={bc} value={bc} className="bg-slate-900 text-white">{bc}</option>
        ))}
      </FormField>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <FormField label="Years of Experience" name="experience_years" type="number" value={formik.values.experience_years} onChange={formik.handleChange} error={formik.touched.experience_years && formik.errors.experience_years} required />
      <FormField label="Chamber/Office City" name="city" value={formik.values.city} onChange={formik.handleChange} error={formik.touched.city && formik.errors.city} placeholder="e.g. New Delhi" required />
      <FormField as="select" label="State / UT" name="state" value={formik.values.state} onChange={formik.handleChange} error={formik.touched.state && formik.errors.state} required>
        <option value="" className="bg-slate-900 text-slate-400">Select State / UT</option>
        {statesList.map((s) => (
          <option key={s.code || s.name} value={s.name} className="bg-slate-900 text-white">{s.name}</option>
        ))}
      </FormField>
    </div>

    <FormField label="Office / Chamber Address" name="office_address" value={formik.values.office_address} onChange={formik.handleChange} placeholder="Chamber No., Court Complex / Law Chambers..." />

    {error && (
      <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2.5">
        <AlertCircle className="w-4 h-4 shrink-0" /><span>{error}</span>
      </div>
    )}

    <div className="pt-4 flex justify-between">
      <Button type="button" variant="secondary" onClick={onBack}><ArrowLeft className="w-4 h-4 mr-1.5" /> Back</Button>
      <Button type="button" variant="primary" onClick={onNext}>Continue <ArrowRight className="w-4 h-4 ml-1.5" /></Button>
    </div>
  </div>
);

export default AdvocateRegStep2;
