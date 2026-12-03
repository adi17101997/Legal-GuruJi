import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  ShieldCheck,
  MapPin,
  Calendar,
  Briefcase,
  CheckCircle,
  FileText,
  ArrowLeft,
  Scale,
} from 'lucide-react';
import { fetchAdvocateDetailRequest } from '../../store/slices/advocateSlice';
import { createLegalRequest } from '../../store/slices/legalRequestSlice';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import FormField from '../../components/common/FormField';

const AdvocateDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const { currentAdvocate, loading } = useSelector((state) => state.advocates);
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (id) {
      dispatch(fetchAdvocateDetailRequest(id));
    }
  }, [dispatch, id]);

  const formik = useFormik({
    initialValues: {
      title: '',
      description: '',
      preferred_contact_method: 'PHONE',
      is_urgent: false,
    },
    validationSchema: Yup.object({
      title: Yup.string().required('Matter subject is required'),
      description: Yup.string().min(20, 'Please provide at least 20 characters describing the issue').required('Matter description is required'),
    }),
    onSubmit: (values) => {
      if (!isAuthenticated) {
        showToast('Please login first to raise a legal request.', 'error');
        navigate('/login?redirect=' + encodeURIComponent(window.location.pathname));
        return;
      }

      dispatch(
        createLegalRequest({
          ...values,
          advocate_id: currentAdvocate.id,
          legal_category_id: 1,
          state: currentAdvocate.state,
          city: currentAdvocate.city,
          contact_name: user?.full_name || '',
          contact_phone: user?.phone || '',
          contact_email: user?.email || '',
        })
      );
      showToast(`Legal request sent to ${currentAdvocate.user?.full_name || 'the advocate'}!`, 'success');
      setSubmitSuccess(true);
    },
  });

  if (loading || !currentAdvocate) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-24 text-center">
        <div className="animate-pulse space-y-4 max-w-sm mx-auto">
          <div className="w-16 h-16 rounded-3xl bg-slate-200 dark:bg-slate-800 mx-auto" />
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Loading advocate chamber profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-10 lg:py-16 transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back Link */}
        <Link to="/advocates" className="inline-flex items-center text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Advocates Directory
        </Link>

        {/* Profile Header Box */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-slate-950 font-serif text-4xl sm:text-5xl font-black shrink-0 shadow-lg">
              {currentAdvocate.user?.full_name?.charAt(0) || 'A'}
            </div>

            <div className="space-y-3 text-center md:text-left flex-1">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <Badge variant="success" className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified Advocate &bull; Bar Council of India</span>
                </Badge>
                <Badge variant="warning">
                  {currentAdvocate.experience_years} Years Standing
                </Badge>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-serif">
                {currentAdvocate.user?.full_name}
              </h1>

              <p className="text-xs sm:text-sm font-mono font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/20 inline-block">
                {currentAdvocate.state_bar_council} &bull; Enrollment: {currentAdvocate.bar_council_enrollment_number}
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-1 text-xs text-slate-600 dark:text-slate-400 font-medium">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-amber-500" />
                  {currentAdvocate.city}, {currentAdvocate.state}
                </span>
                <span>&bull;</span>
                <span className="flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-amber-500" />
                  Languages: {(currentAdvocate.languages || ['English', 'Hindi']).join(', ')}
                </span>
              </div>
            </div>

            {/* Fee & Action Card */}
            <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center space-y-3 min-w-[220px] w-full md:w-auto shadow-xs">
              <p className="text-[10px] uppercase text-slate-500 dark:text-slate-400 font-mono font-bold">Consultation Fee</p>
              <p className="text-3xl font-black text-amber-600 dark:text-amber-400 font-mono">
                ₹{currentAdvocate.consultation_fee}
              </p>
              <Button
                variant="primary"
                fullWidth
                size="md"
                onClick={() => {
                  if (!isAuthenticated) {
                    showToast('Please login first to contact an advocate or raise a request.', 'error');
                    navigate('/login?redirect=' + encodeURIComponent(window.location.pathname));
                    return;
                  }
                  setContactModalOpen(true);
                }}
                className="font-bold shadow-lg shadow-amber-500/20"
              >
                Contact Advocate
              </Button>
            </div>
          </div>
        </div>

        {/* Bio & Practice Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            {/* Bio */}
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 font-serif">
                <FileText className="w-5 h-5 text-amber-500" />
                Professional Background &amp; Standing
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line font-serif">
                {currentAdvocate.bio || 'Advocate practicing before High Courts and District Courts with extensive experience in legal drafting, representation, and advisory.'}
              </p>
              {currentAdvocate.office_address && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <strong>Chamber / Office:</strong> {currentAdvocate.office_address}
                </div>
              )}
            </div>

            {/* Practice Areas */}
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 font-serif">
                <Scale className="w-5 h-5 text-amber-500" />
                Specialized Practice Areas
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(currentAdvocate.practice_areas || []).map((area, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2.5"
                  >
                    <div className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Weekly Consultation Availability */}
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 font-serif">
                <Calendar className="w-4 h-4 text-amber-500" />
                Weekly Availability
              </h3>
              <div className="space-y-2">
                {currentAdvocate.availabilities && currentAdvocate.availabilities.length > 0 ? (
                  currentAdvocate.availabilities.map((slot) => (
                    <div
                      key={slot.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs"
                    >
                      <span className="text-slate-700 dark:text-slate-300 font-medium">
                        {typeof slot.day_of_week === 'string'
                          ? slot.day_of_week
                          : daysOfWeek[slot.day_of_week] || `Day ${slot.day_of_week}`}
                      </span>
                      <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                        {slot.start_time} - {slot.end_time}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-400">Monday - Friday (10:00 - 18:00)</p>
                )}
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-amber-500/10 border border-amber-500/20 text-xs text-slate-700 dark:text-slate-300 space-y-2">
              <h4 className="font-bold text-amber-600 dark:text-amber-400 font-mono uppercase tracking-wider text-[11px]">Fee Agreement Policy</h4>
              <p className="leading-relaxed">
                Initial consultation is scheduled at the advocate's configured fee. Subsequent litigation, drafting, or court appearance fees are mutually agreed upon directly between the client and the advocate.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Modal */}
        <Modal
          isOpen={contactModalOpen}
          onClose={() => {
            setContactModalOpen(false);
            setSubmitSuccess(false);
          }}
          title={`Request Legal Assistance from ${currentAdvocate.user?.full_name}`}
        >
          {submitSuccess ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white font-serif">Assistance Request Sent</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Your matter coordinates have been dispatched to {currentAdvocate.user?.full_name}. You can track progress in your Client Dashboard.
              </p>
              <Link to="/app/dashboard">
                <Button variant="primary" size="md" fullWidth className="font-bold">
                  Go to Client Dashboard
                </Button>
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
                <Button type="button" variant="secondary" onClick={() => setContactModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" className="font-bold">
                  Submit Legal Request
                </Button>
              </div>
            </form>
          )}
        </Modal>
      </div>
    </div>
  );
};

export default AdvocateDetailPage;
