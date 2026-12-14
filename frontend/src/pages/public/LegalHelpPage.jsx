import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  HelpCircle,
  Scale,
  ShieldCheck,
  CheckCircle,
  FileText,
  MapPin,
  Clock,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Users,
  Briefcase
} from 'lucide-react';
import { createLegalRequest, clearRequestStatus } from '../../store/slices/legalRequestSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import { fetchFeePolicyRequest } from '../../store/slices/settingsSlice';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';
import FormField from '../../components/common/FormField';
import Badge from '../../components/common/Badge';

const LegalHelpPage = () => {
  const [step, setStep] = useState(1);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { categories } = useSelector((state) => state.legalCategories);
  const { currentRequest, loading, error, successMessage } = useSelector((state) => state.legalRequests);
  const { feePolicy } = useSelector((state) => state.settings);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { showToast } = useToast();

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
    dispatch(fetchFeePolicyRequest());
    return () => {
      dispatch(clearRequestStatus());
    };
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      showToast(error, 'error');
    }
  }, [error, showToast]);

  useEffect(() => {
    if (currentRequest) {
      showToast('Your issue has been successfully saved and sent to our admin. The team will contact you soon.', 'success');
    }
  }, [currentRequest, showToast]);

  const validationSchema = Yup.object({
    legal_category_id: Yup.number().required('Please select a legal problem category'),
    title: Yup.string()
      .trim()
      .min(5, 'Matter title must be at least 5 characters')
      .required('Brief title / summary of the legal issue is required'),
    description: Yup.string()
      .trim()
      .min(20, 'Please describe your situation in at least 20 characters')
      .required('Detailed description is required'),
    state: Yup.string().trim().required('State is required for jurisdiction'),
    city: Yup.string().trim().required('City / District is required'),
    contact_name: Yup.string().trim().required('Contact name is required'),
    contact_phone: Yup.string()
      .trim()
      .matches(/^\d{10}$/, 'Mobile number must be exactly 10 digits')
      .required('Contact phone number is required'),
    contact_email: Yup.string()
      .trim()
      .email('Please enter a valid email address')
      .required('Email address is required for confirmation'),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      legal_category_id: 1,
      title: '',
      description: '',
      state: 'Delhi',
      city: 'New Delhi',
      has_fir: false,
      has_court_case: false,
      has_legal_notice: false,
      is_urgent: false,
      preferred_contact_method: 'PHONE',
      contact_name: user?.full_name || '',
      contact_phone: user?.phone || '',
      contact_email: user?.email || '',
    },
    validationSchema,
    onSubmit: (values) => {
      dispatch(createLegalRequest(values));
    },
  });

  const handleStep2Continue = async () => {
    await formik.setTouched({
      ...formik.touched,
      title: true,
      description: true,
      city: true,
      state: true,
    });
    const errors = await formik.validateForm();
    const step2Err = errors.title || errors.description || errors.city || errors.state;
    if (step2Err) {
      showToast(step2Err, 'error');
      return;
    }
    setStep(3);
  };

  const handleGuardedSubmit = async (e) => {
    e.preventDefault();
    const errors = await formik.validateForm();
    const allFields = Object.keys(formik.values);
    const touchedMap = allFields.reduce((acc, k) => ({ ...acc, [k]: true }), {});
    await formik.setTouched(touchedMap);

    if (Object.keys(errors).length > 0) {
      const firstErr = Object.values(errors)[0];
      showToast(firstErr, 'error');
      if (errors.title || errors.description || errors.city || errors.state) {
        setStep(2);
      }
      return;
    }

    dispatch(createLegalRequest(formik.values));
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 py-20 flex items-center justify-center px-4">
        <div className="max-w-lg w-full p-8 sm:p-10 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-5 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-white font-serif">
            Sign In Required to Raise a Legal Request
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Please log in to your LegalGuruji account first so your verified contact details are linked with your legal request for our admin and advocates.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link to="/login?redirect=/legal-help">
              <Button variant="primary" size="md" className="font-bold">
                Sign In to Continue <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="secondary" size="md">
                Create Account
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (currentRequest) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 py-20 flex items-center justify-center px-4">
        <div className="max-w-xl w-full p-8 sm:p-12 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif">
              Legal Assistance Request Sent to Admin
            </h2>
            <p className="text-sm text-slate-300">
              Your issue has been successfully saved and sent to our admin. A confirmation mail has been sent to{' '}
              <span className="text-amber-400 font-semibold">{currentRequest.contact_email || user?.email}</span>{' '}
              and our team will contact you soon.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Tracking Reference:</span>
              <span className="font-mono font-bold text-amber-400">{currentRequest.request_number}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Matter Category:</span>
              <span className="text-white">{currentRequest.category?.name || 'Legal Assistance'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Jurisdiction:</span>
              <span className="text-white">{currentRequest.city}, {currentRequest.state}</span>
            </div>
          </div>

          {/* Dynamic Fee Policy Notice */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-slate-300 text-left space-y-1">
            <p className="font-bold text-amber-300">Legal Assistance Fee Guidance</p>
            <p className="leading-relaxed">
              {feePolicy?.fee_policy_text ||
                'Legal assistance on LegalGuruji is provided by independent registered advocates. While the platform recommends a nominal minimum introductory consultation fee, the applicable legal assistance fee is mutually determined and agreed upon between the citizen and the advocate depending on complexity, jurisdiction, and proceedings.'}
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/app/dashboard">
              <Button variant="primary" size="md">
                Track in Client Dashboard
              </Button>
            </Link>
            <Link to="/advocates">
              <Button variant="secondary" size="md">
                Browse Advocates Directory
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Guided Legal Intake</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
            Request Legal Assistance
          </h1>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            Describe your situation in simple words. We will connect you with a verified independent advocate in your jurisdiction.
          </p>
        </div>

        {/* Dynamic Minimum Fee Policy Banner */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-400 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-slate-200">Legal Assistance Fee Guidance</span>
            <p className="leading-relaxed">
              {feePolicy?.fee_policy_text ||
                'Legal assistance on LegalGuruji is provided by independent registered advocates. While the platform recommends a nominal minimum introductory consultation fee, the applicable legal assistance fee is mutually determined and agreed upon between the citizen and the advocate depending on complexity, jurisdiction, and proceedings.'}
            </p>
          </div>
        </div>

        {/* Multi-step Form */}
        <form onSubmit={handleGuardedSubmit} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6">
          {/* STEP 1: Category Selection */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
                1. Select the Legal Problem Area
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-60 overflow-y-auto p-2 bg-slate-950 rounded-2xl border border-slate-800">
                {categories.map((cat) => {
                  const isSelected = formik.values.legal_category_id === cat.id;
                  return (
                    <button
                      type="button"
                      key={cat.id}
                      onClick={() => formik.setFieldValue('legal_category_id', cat.id)}
                      className={`p-3 rounded-xl text-xs font-medium text-left border transition-all ${
                        isSelected
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {cat.name}
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 flex justify-end">
                <Button type="button" variant="primary" onClick={() => setStep(2)}>
                  Continue <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: Description & Location */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
                2. Describe Your Matter & Jurisdiction
              </h3>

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
                <FormField
                  label="City / District"
                  name="city"
                  value={formik.values.city}
                  onChange={formik.handleChange}
                  error={formik.touched.city && formik.errors.city}
                  required
                />
                <FormField
                  label="State"
                  name="state"
                  value={formik.values.state}
                  onChange={formik.handleChange}
                  error={formik.touched.state && formik.errors.state}
                  required
                />
              </div>

              <div className="pt-4 flex justify-between">
                <Button type="button" variant="secondary" onClick={() => setStep(1)}>
                  <ArrowLeft className="w-4 h-4 mr-1.5" /> Back
                </Button>
                <Button type="button" variant="primary" onClick={handleStep2Continue}>
                  Continue <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: Checklist & Contact Info */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
                3. Existing Proceedings & Contact Info
              </h3>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Status Checklist</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-xs text-slate-300">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formik.values.has_fir}
                      onChange={(e) => formik.setFieldValue('has_fir', e.target.checked)}
                      className="rounded text-amber-500 focus:ring-amber-500 bg-slate-800"
                    />
                    <span>FIR Filed</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formik.values.has_court_case}
                      onChange={(e) => formik.setFieldValue('has_court_case', e.target.checked)}
                      className="rounded text-amber-500 focus:ring-amber-500 bg-slate-800"
                    />
                    <span>Court Case Active</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formik.values.has_legal_notice}
                      onChange={(e) => formik.setFieldValue('has_legal_notice', e.target.checked)}
                      className="rounded text-amber-500 focus:ring-amber-500 bg-slate-800"
                    />
                    <span>Legal Notice Received</span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <FormField
                  label="Contact Full Name"
                  name="contact_name"
                  value={formik.values.contact_name}
                  onChange={formik.handleChange}
                  error={formik.touched.contact_name && formik.errors.contact_name}
                  required
                />
                <FormField
                  label="Mobile Number"
                  name="contact_phone"
                  value={formik.values.contact_phone}
                  onChange={formik.handleChange}
                  error={formik.touched.contact_phone && formik.errors.contact_phone}
                  placeholder="10-digit mobile"
                  required
                />
                <FormField
                  label="Email Address"
                  name="contact_email"
                  type="email"
                  value={formik.values.contact_email}
                  onChange={formik.handleChange}
                  error={formik.touched.contact_email && formik.errors.contact_email}
                  placeholder="name@example.com"
                  required
                />
              </div>

              <div className="pt-4 flex justify-between">
                <Button type="button" variant="secondary" onClick={() => setStep(2)}>
                  <ArrowLeft className="w-4 h-4 mr-1.5" /> Back
                </Button>
                <Button type="submit" variant="primary" size="lg" loading={loading}>
                  Submit Assistance Request
                </Button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default LegalHelpPage;
