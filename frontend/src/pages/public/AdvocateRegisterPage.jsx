import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Briefcase,
  ShieldCheck,
  FileText,
  User,
  MapPin,
  Upload,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { registerAdvocateRequest, clearAdvocateState } from '../../store/slices/advocateSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import { useToast } from '../../context/ToastContext';
import axiosInstance from '../../services/axiosInstance';
import Button from '../../components/common/Button';
import FormField from '../../components/common/FormField';
import Card from '../../components/common/Card';

const FALLBACK_INDIAN_STATES_UTS = [
  'Andaman and Nicobar Islands',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'NCT of Delhi',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
].map((name) => ({ code: name, name }));

const AdvocateRegisterPage = () => {
  const [step, setStep] = useState(1);
  const [selectedFile, setSelectedFile] = useState(null);
  const [statesList, setStatesList] = useState(FALLBACK_INDIAN_STATES_UTS);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { categories } = useSelector((state) => state.legalCategories);
  const { loading, error, registerSuccess } = useSelector((state) => state.advocates);
  const { showToast } = useToast();

  useEffect(() => {
    if (error) {
      showToast(error, 'error');
    }
  }, [error, showToast]);

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
    axiosInstance
      .get('/pan-india/states')
      .then((stRes) => {
        if (Array.isArray(stRes?.data) && stRes.data.length > 0) {
          setStatesList(stRes.data);
        }
      })
      .catch(() => {
        // Keep complete 28 States + 8 UTs fallback if backend route is unavailable
      });
    return () => {
      dispatch(clearAdvocateState());
    };
  }, [dispatch]);

  useEffect(() => {
    if (registerSuccess) {
      showToast('Advocate registration saved successfully!', 'success');
      navigate('/advocate/dashboard', { replace: true });
    }
  }, [registerSuccess, navigate, showToast]);

  const stateBarCouncils = [
    'Bar Council of Delhi',
    'Bar Council of Maharashtra & Goa',
    'Bar Council of Karnataka',
    'Bar Council of West Bengal',
    'Bar Council of Tamil Nadu & Puducherry',
    'Bar Council of Uttar Pradesh',
    'Bar Council of Punjab & Haryana',
    'Bar Council of Gujarat',
    'Bar Council of Rajasthan',
    'Bar Council of Kerala',
    'Bar Council of Bihar',
    'Bar Council of Madhya Pradesh',
    'Bar Council of Andhra Pradesh',
    'Bar Council of Telangana',
  ];

  const validationSchema = Yup.object({
    full_name: Yup.string()
      .trim()
      .min(2, 'Full name must be at least 2 characters')
      .max(100, 'Full name cannot exceed 100 characters')
      .matches(/^[A-Za-z.\s'-]+$/, 'Full name can only contain letters, spaces, dots, and hyphens')
      .required('Full name is required as per Bar records'),
    email: Yup.string()
      .trim()
      .matches(
        /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(com|in|org|net|edu|gov|co\.in|org\.in|ac\.in|gov\.in|nic\.in|io|co|us|uk|info|biz|me|ai|dev|tech|law)$/i,
        'Please enter a valid email address with a recognized domain (e.g. advocate@gmail.com or name@example.in)'
      )
      .required('Email is required'),
    phone: Yup.string()
      .matches(/^\d{10}$/, 'Mobile number must be exactly 10 digits')
      .required('Contact mobile number is required'),
    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .max(64, 'Password cannot exceed 64 characters')
      .matches(/^(?=.*[A-Za-z])(?=.*\d)/, 'Password must contain at least one letter and one number')
      .required('Password is required'),
    bar_council_enrollment_number: Yup.string()
      .trim()
      .min(3, 'Enter a valid Bar Council enrollment number')
      .matches(/^[A-Za-z0-9/\- ]{3,30}$/, 'Invalid format (e.g. D/1428/2014)')
      .required('Bar Council Enrollment Number is mandatory (e.g. D/1428/2014)'),
    state_bar_council: Yup.string().required('State Bar Council is required'),
    experience_years: Yup.number()
      .typeError('Experience must be a number')
      .min(0, 'Experience cannot be negative')
      .max(70, 'Experience cannot exceed 70 years')
      .required('Years of experience is required'),
    city: Yup.string()
      .trim()
      .min(2, 'City must be at least 2 characters')
      .max(80, 'City name is too long')
      .required('Chamber/Office City is required'),
    state: Yup.string().required('State / UT is required'),
    consultation_fee: Yup.number()
      .typeError('Fee must be a number')
      .min(0, 'Fee cannot be negative')
      .max(500000, 'Consultation fee is too high')
      .required('Consultation fee is required'),
    practice_areas: Yup.array().min(1, 'Select at least one practice area'),
  });

  const formik = useFormik({
    initialValues: {
      full_name: '',
      email: '',
      phone: '',
      password: '',
      bar_council_enrollment_number: '',
      state_bar_council: '',
      experience_years: 3,
      city: '',
      state: 'NCT of Delhi',
      office_address: '',
      bio: '',
      practice_areas: [],
      languages: ['English', 'Hindi'],
      consultation_fee: 500,
    },
    validationSchema,
    onSubmit: (values) => {
      const formData = new FormData();
      Object.keys(values).forEach((k) => {
        if (k === 'practice_areas' || k === 'languages') {
          formData.append(k, JSON.stringify(values[k]));
        } else {
          formData.append(k, values[k]);
        }
      });

      if (selectedFile) {
        formData.append('verification_document', selectedFile);
      }

      dispatch(registerAdvocateRequest(formData));
    },
  });

  const togglePracticeArea = (areaName) => {
    const current = formik.values.practice_areas;
    if (current.includes(areaName)) {
      formik.setFieldValue('practice_areas', current.filter((a) => a !== areaName));
    } else {
      formik.setFieldValue('practice_areas', [...current, areaName]);
    }
  };

  if (registerSuccess) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 py-20 flex items-center justify-center px-4">
        <div className="max-w-md w-full p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white font-serif">
            Advocate Registration Submitted
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Your application and Bar Council credentials have been recorded. Our verification desk will review your Bar Council enrollment. You may sign in to access your Chamber desk.
          </p>
          <div className="pt-4 flex flex-col gap-3">
            <Link to="/login">
              <Button variant="primary" fullWidth size="lg">
                Sign In to Chamber Desk
              </Button>
            </Link>
            <Link to="/">
              <Button variant="ghost" fullWidth size="md">
                Return to Homepage
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Advocate Portal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
            Advocate Self-Registration
          </h1>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            Join the LegalGuruji advocate network to assist citizens seeking legal guidance in your jurisdiction.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-3 gap-2">
          {['1. Credentials', '2. Professional Standing', '3. Areas & Verification'].map((title, i) => (
            <div
              key={i}
              className={`p-3 rounded-xl text-center text-xs font-semibold border transition-all ${step === i + 1
                ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                : step > i + 1
                  ? 'bg-slate-900 border-slate-700 text-emerald-400'
                  : 'bg-slate-900/50 border-slate-800 text-slate-500'
                }`}
            >
              {title}
            </div>
          ))}
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form Container */}
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const errors = await formik.validateForm();
            if (Object.keys(errors).length > 0) {
              const touchedAll = {};
              Object.keys(errors).forEach((k) => {
                touchedAll[k] = true;
              });
              formik.setTouched({ ...formik.touched, ...touchedAll });
              showToast(Object.values(errors)[0], 'error');
              return;
            }
            formik.handleSubmit(e);
          }}
          className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6"
        >
          {/* STEP 1: Basic Identity & Login */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
                <User className="w-5 h-5 text-amber-400" />
                Personal Details & Access
              </h3>

              <FormField
                label="Full Name (as per Bar Council records)"
                name="full_name"
                value={formik.values.full_name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.full_name && formik.errors.full_name}
                placeholder="Enter Your Name"
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label="Official Email Address"
                  name="email"
                  type="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={async (e) => {
                    formik.handleBlur(e);
                    const errs = await formik.validateForm();
                    if (errs.email && e.target.value.trim()) {
                      showToast(errs.email, 'error');
                    }
                  }}
                  error={formik.touched.email && formik.errors.email}
                  placeholder="advocate@example.com"
                  required
                />
                <FormField
                  label="Mobile Number"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={formik.values.phone}
                  onChange={(e) => {
                    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
                    formik.setFieldValue('phone', digitsOnly);
                  }}
                  onBlur={formik.handleBlur}
                  error={formik.touched.phone && formik.errors.phone}
                  placeholder="9876543210"
                  required
                />
              </div>

              <FormField
                label="Create Password"
                name="password"
                type="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.password && formik.errors.password}
                placeholder="••••••••"
                required
              />

              <div className="pt-4 flex justify-end">
                <Button
                  type="button"
                  variant="primary"
                  onClick={async () => {
                    const errors = await formik.validateForm();
                    formik.setTouched({
                      ...formik.touched,
                      full_name: true,
                      email: true,
                      phone: true,
                      password: true,
                    });
                    if (errors.full_name || errors.email || errors.phone || errors.password) {
                      const firstErr =
                        errors.full_name || errors.email || errors.phone || errors.password;
                      showToast(firstErr, 'error');
                      return;
                    }
                    setStep(2);
                  }}
                >
                  Continue <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: Professional Standing */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                Bar Council Enrollment & Standing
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
                  {stateBarCouncils.map((bc) => (
                    <option key={bc} value={bc} className="bg-slate-900 text-white">{bc}</option>
                  ))}
                </FormField>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <FormField
                  label="Years of Experience"
                  name="experience_years"
                  type="number"
                  value={formik.values.experience_years}
                  onChange={formik.handleChange}
                  error={formik.touched.experience_years && formik.errors.experience_years}
                  required
                />
                <FormField
                  label="Chamber/Office City"
                  name="city"
                  value={formik.values.city}
                  onChange={formik.handleChange}
                  error={formik.touched.city && formik.errors.city}
                  placeholder="e.g. New Delhi"
                  required
                />
                <FormField
                  as="select"
                  label="State / UT"
                  name="state"
                  value={formik.values.state}
                  onChange={formik.handleChange}
                  error={formik.touched.state && formik.errors.state}
                  required
                >
                  <option value="" className="bg-slate-900 text-slate-400">Select State / UT</option>
                  {statesList.map((s) => (
                    <option key={s.code || s.name} value={s.name} className="bg-slate-900 text-white">
                      {s.name}
                    </option>
                  ))}
                </FormField>
              </div>

              <FormField
                label="Office / Chamber Address"
                name="office_address"
                value={formik.values.office_address}
                onChange={formik.handleChange}
                placeholder="Chamber No., Court Complex / Law Chambers..."
              />

              {error && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="pt-4 flex justify-between">
                <Button type="button" variant="secondary" onClick={() => setStep(1)}>
                  <ArrowLeft className="w-4 h-4 mr-1.5" /> Back
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  onClick={async () => {
                    const errors = await formik.validateForm();
                    formik.setTouched({
                      ...formik.touched,
                      bar_council_enrollment_number: true,
                      state_bar_council: true,
                      experience_years: true,
                      city: true,
                      state: true,
                    });
                    if (
                      errors.bar_council_enrollment_number ||
                      errors.state_bar_council ||
                      errors.experience_years ||
                      errors.city ||
                      errors.state
                    ) {
                      const firstErr =
                        errors.bar_council_enrollment_number ||
                        errors.state_bar_council ||
                        errors.experience_years ||
                        errors.city ||
                        errors.state;
                      showToast(firstErr, 'error');
                      return;
                    }
                    setStep(3);
                  }}
                >
                  Continue <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: Practice Areas & Verification Document */}
          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" />
                Practice Areas & Verification Upload
              </h3>

              {/* Practice Areas Checklist */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Select Practice Areas (Choose all that apply) <span className="text-amber-400">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto p-2 bg-slate-950 rounded-xl border border-slate-800">
                  {categories.map((cat) => {
                    const isSelected = formik.values.practice_areas.includes(cat.name);
                    return (
                      <button
                        type="button"
                        key={cat.id}
                        onClick={() => togglePracticeArea(cat.name)}
                        className={`p-2.5 rounded-lg text-xs font-medium text-left border transition-all ${isSelected
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                      >
                        {cat.name}
                      </button>
                    );
                  })}
                </div>
                {formik.touched.practice_areas && formik.errors.practice_areas && (
                  <p className="mt-1 text-xs text-red-400">{formik.errors.practice_areas}</p>
                )}
              </div>

              {/* Consultation Fee */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label="Initial Consultation Fee (₹ INR)"
                  name="consultation_fee"
                  type="number"
                  value={formik.values.consultation_fee}
                  onChange={formik.handleChange}
                  error={formik.touched.consultation_fee && formik.errors.consultation_fee}
                  required
                />

                {/* Verification Document Upload */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Upload Bar ID / Enrollment Certificate (PDF/JPG)
                  </label>
                  <label className="flex items-center justify-center p-3 rounded-xl bg-slate-800 border-2 border-dashed border-slate-700 hover:border-amber-500/50 cursor-pointer text-xs text-slate-300">
                    <Upload className="w-4 h-4 mr-2 text-amber-400" />
                    <span>{selectedFile ? selectedFile.name : 'Select ID document...'}</span>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={(e) => setSelectedFile(e.target.files[0])}
                    />
                  </label>
                </div>
              </div>

              <FormField
                label="Chamber Bio & Practice Highlights"
                name="bio"
                value={formik.values.bio}
                onChange={formik.handleChange}
                placeholder="Brief summary of your litigation standing, courts of practice, and areas of expertise..."
              />

              {error && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="pt-4 flex justify-between">
                <Button type="button" variant="secondary" onClick={() => setStep(2)}>
                  <ArrowLeft className="w-4 h-4 mr-1.5" /> Back
                </Button>
                <Button type="submit" variant="primary" size="lg" loading={loading}>
                  Submit Advocate Registration
                </Button>
              </div>
            </div>
          )}
        </form>

        <p className="text-center text-xs text-slate-400">
          Already registered?{' '}
          <Link to="/login" className="text-amber-400 hover:underline font-semibold">
            Advocate Chamber Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AdvocateRegisterPage;
