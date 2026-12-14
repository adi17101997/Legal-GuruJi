import React from 'react';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { CheckCircle } from 'lucide-react';
import Modal from '../common/Modal';
import FormField from '../common/FormField';
import Button from '../common/Button';

const AdvocateContactModal = ({ isOpen, onClose, advocate, submitSuccess, onSubmitRequest }) => {
  const formik = useFormik({
    initialValues: { title: '', description: '', preferred_contact_method: 'PHONE', is_urgent: false },
    validationSchema: Yup.object({
      title: Yup.string().required('Matter subject is required'),
      description: Yup.string().min(20, 'Please provide at least 20 characters describing the issue').required('Matter description is required'),
    }),
    onSubmit: onSubmitRequest,
  });

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Request Legal Assistance from ${advocate.user?.full_name}`}>
      {submitSuccess ? (
        <div className="text-center py-6 space-y-4">
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
            <CheckCircle className="w-6 h-6" />
          </div>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white font-serif">Assistance Request Sent</h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Your matter coordinates have been dispatched to {advocate.user?.full_name}. You can track progress in your Client Dashboard.
          </p>
          <Link to="/app/dashboard">
            <Button variant="primary" size="md" fullWidth className="font-bold">Go to Client Dashboard</Button>
          </Link>
        </div>
      ) : (
        <form onSubmit={formik.handleSubmit} className="space-y-4 pt-2">
          <FormField
            label="Matter Title / Subject"
            name="title"
            value={formik.values.title}
            onChange={formik.handleChange}
            error={formik.touched.title && formik.errors.title}
            placeholder="e.g. Legal Notice Response regarding Property Dispute"
            required
          />
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
              Describe Your Legal Situation <span className="text-amber-500">*</span>
            </label>
            <textarea
              name="description"
              rows={4}
              value={formik.values.description}
              onChange={formik.handleChange}
              placeholder="Provide background context, jurisdiction, relevant dates, or existing notices/FIRs..."
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm leading-relaxed"
            />
            {formik.touched.description && formik.errors.description && (
              <p className="mt-1 text-xs text-red-500">{formik.errors.description}</p>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
              Preferred Contact Mode
            </label>
            <select
              name="preferred_contact_method"
              value={formik.values.preferred_contact_method}
              onChange={formik.handleChange}
              className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
            >
              <option value="PHONE">Phone Call</option>
              <option value="VIDEO">Video Consultation</option>
              <option value="EMAIL">Email Briefing</option>
            </select>
          </div>
          <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 dark:border-slate-800">
            <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="primary" className="font-bold">Submit Legal Request</Button>
          </div>
        </form>
      )}
    </Modal>
  );
};

export default AdvocateContactModal;
