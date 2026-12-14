import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { HelpCircle, ShieldCheck } from 'lucide-react';
import { createLegalRequest, clearRequestStatus } from '../../store/slices/legalRequestSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import { fetchFeePolicyRequest } from '../../store/slices/settingsSlice';
import { useToast } from '../../context/ToastContext';
import { SignInRequiredView, RequestSuccessView } from '../../components/legalHelp/LegalHelpAuthViews';
import { LegalHelpStep1, LegalHelpStep2, LegalHelpStep3 } from '../../components/legalHelp/LegalHelpStepFields';

const validationSchema = Yup.object({
  legal_category_id: Yup.number().required('Please select a legal problem category'),
  title: Yup.string().trim().min(5, 'Matter title must be at least 5 characters').required('Brief title / summary of the legal issue is required'),
  description: Yup.string().trim().min(20, 'Please describe your situation in at least 20 characters').required('Detailed description is required'),
  state: Yup.string().trim().required('State is required for jurisdiction'),
  city: Yup.string().trim().required('City / District is required'),
  contact_name: Yup.string().trim().required('Contact name is required'),
  contact_phone: Yup.string().trim().matches(/^\d{10}$/, 'Mobile number must be exactly 10 digits').required('Contact phone number is required'),
  contact_email: Yup.string().trim().email('Please enter a valid email address').required('Email address is required for confirmation'),
});

const LegalHelpPage = () => {
  const [step, setStep] = useState(1);
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.legalCategories);
  const { currentRequest, loading, error } = useSelector((state) => state.legalRequests);
  const { feePolicy } = useSelector((state) => state.settings);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { showToast } = useToast();

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
    dispatch(fetchFeePolicyRequest());
    return () => dispatch(clearRequestStatus());
  }, [dispatch]);

  useEffect(() => {
    if (error) showToast(error, 'error');
  }, [error, showToast]);

  useEffect(() => {
    if (currentRequest) showToast('Your issue has been successfully saved and sent to our admin. The team will contact you soon.', 'success');
  }, [currentRequest, showToast]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      legal_category_id: 1, title: '', description: '', state: 'Delhi', city: 'New Delhi',
      has_fir: false, has_court_case: false, has_legal_notice: false, is_urgent: false,
      preferred_contact_method: 'PHONE',
      contact_name: user?.full_name || '', contact_phone: user?.phone || '', contact_email: user?.email || '',
    },
    validationSchema,
    onSubmit: (values) => dispatch(createLegalRequest(values)),
  });

  const handleStep2Continue = async () => {
    await formik.setTouched({ ...formik.touched, title: true, description: true, city: true, state: true });
    const errors = await formik.validateForm();
    const step2Err = errors.title || errors.description || errors.city || errors.state;
    if (step2Err) return showToast(step2Err, 'error');
    setStep(3);
  };

  const handleGuardedSubmit = async (e) => {
    e.preventDefault();
    const errors = await formik.validateForm();
    const touchedMap = Object.keys(formik.values).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    await formik.setTouched(touchedMap);
    if (Object.keys(errors).length > 0) {
      showToast(Object.values(errors)[0], 'error');
      if (errors.title || errors.description || errors.city || errors.state) setStep(2);
      return;
    }
    dispatch(createLegalRequest(formik.values));
  };

  if (!isAuthenticated) return <SignInRequiredView />;
  if (currentRequest) return <RequestSuccessView currentRequest={currentRequest} user={user} feePolicy={feePolicy} />;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" /><span>Guided Legal Intake</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">Request Legal Assistance</h1>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">Describe your situation in simple words. We will connect you with a verified independent advocate in your jurisdiction.</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-400 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-slate-200">Legal Assistance Fee Guidance</span>
            <p className="leading-relaxed">
              {feePolicy?.fee_policy_text ||
                'Legal assistance on LegalGuruji is provided by independent registered advocates. The applicable fee is mutually determined between the citizen and the advocate.'}
            </p>
          </div>
        </div>

        <form onSubmit={handleGuardedSubmit} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6">
          {step === 1 && (
            <LegalHelpStep1 categories={categories} selectedId={formik.values.legal_category_id} onSelect={(id) => formik.setFieldValue('legal_category_id', id)} onNext={() => setStep(2)} />
          )}
          {step === 2 && <LegalHelpStep2 formik={formik} onBack={() => setStep(1)} onNext={handleStep2Continue} />}
          {step === 3 && <LegalHelpStep3 formik={formik} loading={loading} onBack={() => setStep(2)} />}
        </form>
      </div>
    </div>
  );
};

export default LegalHelpPage;
