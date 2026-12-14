import React from 'react';
import { FileText, Upload, AlertCircle, ArrowLeft } from 'lucide-react';
import Button from '../common/Button';
import FormField from '../common/FormField';

const AdvocateRegStep3 = ({ formik, categories, selectedFile, setSelectedFile, loading, error, togglePracticeArea, onBack }) => (
  <div className="space-y-6">
    <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
      <FileText className="w-5 h-5 text-amber-400" /> Practice Areas &amp; Verification Upload
    </h3>
    <div>
      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
        Select Practice Areas (Choose all that apply) <span className="text-amber-400">*</span>
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto p-2 bg-slate-950 rounded-xl border border-slate-800">
        {categories.map((cat) => (
          <button
            type="button"
            key={cat.id}
            onClick={() => togglePracticeArea(cat.name)}
            className={`p-2.5 rounded-lg text-xs font-medium text-left border transition-all ${
              formik.values.practice_areas.includes(cat.name)
                ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>
      {formik.touched.practice_areas && formik.errors.practice_areas && (
        <p className="mt-1 text-xs text-red-400">{formik.errors.practice_areas}</p>
      )}
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <FormField label="Initial Consultation Fee (₹ INR)" name="consultation_fee" type="number" value={formik.values.consultation_fee} onChange={formik.handleChange} error={formik.touched.consultation_fee && formik.errors.consultation_fee} required />
      <div>
        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
          Upload Bar ID / Enrollment Certificate (PDF/JPG)
        </label>
        <label className="flex items-center justify-center p-3 rounded-xl bg-slate-800 border-2 border-dashed border-slate-700 hover:border-amber-500/50 cursor-pointer text-xs text-slate-300">
          <Upload className="w-4 h-4 mr-2 text-amber-400" />
          <span>{selectedFile ? selectedFile.name : 'Select ID document...'}</span>
          <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={(e) => setSelectedFile(e.target.files[0])} />
        </label>
      </div>
    </div>

    <FormField label="Chamber Bio & Practice Highlights" name="bio" value={formik.values.bio} onChange={formik.handleChange} placeholder="Brief summary of your litigation standing, courts of practice, and areas of expertise..." />

    {error && (
      <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2.5">
        <AlertCircle className="w-4 h-4 shrink-0" /><span>{error}</span>
      </div>
    )}

    <div className="pt-4 flex justify-between">
      <Button type="button" variant="secondary" onClick={onBack}><ArrowLeft className="w-4 h-4 mr-1.5" /> Back</Button>
      <Button type="submit" variant="primary" size="lg" loading={loading}>Submit Advocate Registration</Button>
    </div>
  </div>
);

export default AdvocateRegStep3;
