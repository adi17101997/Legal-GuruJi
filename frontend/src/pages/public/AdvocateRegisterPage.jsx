import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import { Briefcase, CheckCircle, AlertCircle } from 'lucide-react';
import { registerAdvocateRequest, clearAdvocateState } from '../../store/slices/advocateSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import { useToast } from '../../context/ToastContext';
import axiosInstance from '../../services/axiosInstance';
import Button from '../../components/common/Button';
import { FALLBACK_INDIAN_STATES_UTS } from '../../constants/indiaConstants';
import { advocateRegisterSchema } from '../../components/auth/advocateRegisterValidation';
import AdvocateRegStep1 from '../../components/auth/AdvocateRegStep1';
import AdvocateRegStep2 from '../../components/auth/AdvocateRegStep2';
import AdvocateRegStep3 from '../../components/auth/AdvocateRegStep3';

const AdvocateRegisterPage = () => {
  const [step, setStep] = useState(1);
  const [selectedFile, setSelectedFile] = useState(null);
  const [statesList, setStatesList] = useState(FALLBACK_INDIAN_STATES_UTS);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { categories } = useSelector((state) => state.legalCategories);
  const { loading, error, registerSuccess } = useSelector((state) => state.advocates);
  const { showToast } = useToast();

  useEffect(() => { if (error) showToast(error, 'error'); }, [error, showToast]);
  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
    axiosInstance.get('/pan-india/states').then((res) => {
      if (Array.isArray(res?.data) && res.data.length > 0) setStatesList(res.data);
    }).catch(() => {});
    return () => dispatch(clearAdvocateState());
  }, [dispatch]);

  useEffect(() => {
    if (registerSuccess) {
      showToast('Advocate registration saved successfully!', 'success');
      navigate('/advocate/dashboard', { replace: true });
    }
  }, [registerSuccess, navigate, showToast]);

  const formik = useFormik({
    initialValues: {
      full_name: '', email: '', phone: '', password: '', bar_council_enrollment_number: '',
      state_bar_council: '', experience_years: 3, city: '', state: 'NCT of Delhi',
      office_address: '', bio: '', practice_areas: [], languages: ['English', 'Hindi'], consultation_fee: 500,
    },
    validationSchema: advocateRegisterSchema,
    onSubmit: (values) => {
      const formData = new FormData();
      Object.keys(values).forEach((k) => {
        formData.append(k, k === 'practice_areas' || k === 'languages' ? JSON.stringify(values[k]) : values[k]);
      });
      if (selectedFile) formData.append('verification_document', selectedFile);
      dispatch(registerAdvocateRequest(formData));
    },
  });

  const validateAndAdvance = async (fields, nextStep) => {
    const errors = await formik.validateForm();
    formik.setTouched({ ...formik.touched, ...fields.reduce((a, f) => ({ ...a, [f]: true }), {}) });
    const firstErr = fields.map((f) => errors[f]).find(Boolean);
    if (firstErr) return showToast(firstErr, 'error');
    setStep(nextStep);
  };

  const togglePracticeArea = (areaName) => {
    const current = formik.values.practice_areas;
    formik.setFieldValue('practice_areas', current.includes(areaName) ? current.filter((a) => a !== areaName) : [...current, areaName]);
  };

  if (registerSuccess) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 py-20 flex items-center justify-center px-4">
        <div className="max-w-md w-full p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto"><CheckCircle className="w-8 h-8" /></div>
          <h2 className="text-2xl font-bold text-white font-serif">Advocate Registration Submitted</h2>
          <p className="text-sm text-slate-300 leading-relaxed">Your application and Bar Council credentials have been recorded. Sign in to access your Chamber desk.</p>
          <div className="pt-4 flex flex-col gap-3">
            <Link to="/login"><Button variant="primary" fullWidth size="lg">Sign In to Chamber Desk</Button></Link>
            <Link to="/"><Button variant="ghost" fullWidth size="md">Return to Homepage</Button></Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider"><Briefcase className="w-3.5 h-3.5" /><span>Advocate Portal</span></div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">Advocate Self-Registration</h1>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">Join the LegalGuruji advocate network to assist citizens seeking legal guidance in your jurisdiction.</p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {['1. Credentials', '2. Professional Standing', '3. Areas & Verification'].map((title, i) => (
            <div key={i} className={`p-3 rounded-xl text-center text-xs font-semibold border transition-all ${step === i + 1 ? 'bg-amber-500/10 border-amber-500/40 text-amber-400' : step > i + 1 ? 'bg-slate-900 border-slate-700 text-emerald-400' : 'bg-slate-900/50 border-slate-800 text-slate-500'}`}>{title}</div>
          ))}
        </div>

        {error && <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-3"><AlertCircle className="w-5 h-5 shrink-0" /><span>{error}</span></div>}

        <form onSubmit={async (e) => {
          e.preventDefault();
          const errors = await formik.validateForm();
          if (Object.keys(errors).length > 0) {
            formik.setTouched({ ...formik.touched, ...Object.keys(errors).reduce((a, k) => ({ ...a, [k]: true }), {}) });
            return showToast(Object.values(errors)[0], 'error');
          }
          formik.handleSubmit(e);
        }} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6">
          {step === 1 && <AdvocateRegStep1 formik={formik} showToast={showToast} onNext={() => validateAndAdvance(['full_name', 'email', 'phone', 'password'], 2)} />}
          {step === 2 && <AdvocateRegStep2 formik={formik} statesList={statesList} error={error} onBack={() => setStep(1)} onNext={() => validateAndAdvance(['bar_council_enrollment_number', 'state_bar_council', 'experience_years', 'city', 'state'], 3)} />}
          {step === 3 && <AdvocateRegStep3 formik={formik} categories={categories} selectedFile={selectedFile} setSelectedFile={setSelectedFile} loading={loading} error={error} togglePracticeArea={togglePracticeArea} onBack={() => setStep(2)} />}
        </form>

        <p className="text-center text-xs text-slate-400">
          Already registered? <Link to="/login" className="text-amber-400 hover:underline font-semibold">Advocate Chamber Login</Link>
        </p>
      </div>
    </div>
  );
};

export default AdvocateRegisterPage;
