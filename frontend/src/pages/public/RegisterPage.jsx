import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Scale,
  GraduationCap,
  Briefcase,
  ShieldCheck,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  User,
  Mail,
  Phone,
  Lock,
  MapPin,
  Building,
  RefreshCw
} from 'lucide-react';
import { registerRequest, clearAuthMessages } from '../../store/slices/authSlice';
import { useToast } from '../../context/ToastContext';
import axiosInstance from '../../services/axiosInstance';
import Button from '../../components/common/Button';
import FormField from '../../components/common/FormField';
import Badge from '../../components/common/Badge';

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

const PRACTICE_AREAS = [
  'Criminal Law', 'Constitutional Law', 'Civil Law', 'Property & Real Estate Law',
  'Environmental Law', 'Consumer Protection Law', 'Banking & Financial Law',
  'Cyber & Technology Law', 'Family & Matrimonial Law', 'Corporate & Company Law',
  'Labour & Employment Law', 'Taxation Law'
];

const PRACTICE_COURTS = [
  'Supreme Court of India',
  'High Court',
  'District & Sessions Court',
  'National Green Tribunal (NGT)',
  'NCLT / NCLAT',
  'Consumer Commission',
];

const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialRoleParam = searchParams.get('role');
  const [selectedRole, setSelectedRole] = useState(
    initialRoleParam === 'lawyer' || initialRoleParam === 'advocate' ? 'LAWYER' : 'CLIENT'
  );

  const { user, isAuthenticated, loading, error } = useSelector((state) => state.auth);
  const { showToast } = useToast();
  const [statesList, setStatesList] = useState(FALLBACK_INDIAN_STATES_UTS);
  const [captcha, setCaptcha] = useState({ captcha_id: '', svg: '' });

  const loadCaptcha = async () => {
    try {
      const res = await axiosInstance.get('/auth/captcha');
      if (res?.data?.captcha_id) {
        setCaptcha(res.data);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (error) {
      showToast(error, 'error');
      loadCaptcha();
    }
  }, [error, showToast]);

  useEffect(() => {
    dispatch(clearAuthMessages());
    loadCaptcha();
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
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'LAWYER' || user.role === 'ADVOCATE') {
        showToast('Advocate registered successfully. Bar Council verification is pending admin approval.', 'success');
        navigate('/advocate/dashboard', { replace: true });
      } else {
        showToast('Account registered successfully!', 'success');
        navigate('/app/dashboard', { replace: true });
      }
    }
  }, [isAuthenticated, user, navigate, showToast]);

  const formik = useFormik({
    initialValues: {
      full_name: '',
      email: '',
      phone: '',
      password: '',
      confirm_password: '',
      city: '',
      state: 'NCT of Delhi',
      // Lawyer specific fields
      bar_council_enrollment_number: '',
      state_bar_council: 'Bar Council of Delhi',
      enrollment_year: 2018,
      experience_years: 5,
      practice_areas: ['Criminal Law'],
      practice_courts: ['High Court'],
      office_address: '',
      bio: '',
      consultation_fee: 500,
      bci_rule_36_accepted: false,
      captcha_text: '',
    },
    validationSchema: Yup.object({
      full_name: Yup.string()
        .trim()
        .min(2, 'Full name must be at least 2 characters')
        .max(100, 'Full name cannot exceed 100 characters')
        .matches(/^[A-Za-z.\s'-]+$/, 'Full name can only contain letters, spaces, dots, and hyphens')
        .required('Full name is required'),
      email: Yup.string()
        .trim()
        .matches(
          /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(com|in|org|net|edu|gov|co\.in|org\.in|ac\.in|gov\.in|nic\.in|io|co|us|uk|info|biz|me|ai|dev|tech|law)$/i,
          'Please enter a valid email address with a recognized domain (e.g. name@gmail.com or name@example.in)'
        )
        .required('Email is required'),
      phone: Yup.string()
        .matches(/^\d{10}$/, 'Mobile number must be exactly 10 digits')
        .required('Mobile number is required'),
      state: Yup.string().required('State / UT is required'),
      city: Yup.string()
        .trim()
        .min(2, 'City must be at least 2 characters')
        .max(80, 'City name is too long')
        .required('City is required'),
      password: Yup.string()
        .min(6, 'Password must be at least 6 characters')
        .max(64, 'Password cannot exceed 64 characters')
        .matches(/^(?=.*[A-Za-z])(?=.*\d)/, 'Password must contain at least one letter and one number')
        .required('Password is required'),
      confirm_password: Yup.string()
        .oneOf([Yup.ref('password'), null], 'Passwords must match')
        .required('Confirm password is required'),
      captcha_text: Yup.string()
        .trim()
        .min(4, 'Enter the CAPTCHA code shown above')
        .required('CAPTCHA verification is mandatory'),
      ...(selectedRole === 'LAWYER' && {
        bar_council_enrollment_number: Yup.string()
          .trim()
          .min(3, 'Enter a valid Bar Council enrollment number')
          .matches(/^[A-Za-z0-9/\- ]{3,30}$/, 'Invalid Bar Council enrollment format (e.g. D/1428/2014)')
          .required('Bar Council enrollment number is required'),
        state_bar_council: Yup.string().required('State Bar Council is required'),
        experience_years: Yup.number()
          .typeError('Experience must be a number')
          .min(0, 'Experience cannot be negative')
          .max(70, 'Experience cannot exceed 70 years')
          .required('Years of experience is required'),
        consultation_fee: Yup.number()
          .typeError('Fee must be a number')
          .min(0, 'Fee cannot be negative')
          .max(500000, 'Consultation fee is too high')
          .required('Consultation fee is required'),
        practice_areas: Yup.array().min(1, 'Select at least one practice area'),
        practice_courts: Yup.array().min(1, 'Select at least one practice court'),
        bci_rule_36_accepted: Yup.boolean().oneOf([true], 'You must accept the Bar Council of India Rule 36 declaration'),
      }),
    }),
    onSubmit: (values) => {
      const apiRole = selectedRole === 'LAWYER' ? 'ADVOCATE' : 'CLIENT';
      const payload = {
        full_name: values.full_name,
        email: values.email,
        phone: values.phone,
        password: values.password,
        role: apiRole,
        city: values.city,
        state: values.state,
        captcha_id: captcha.captcha_id,
        captcha_text: values.captcha_text.trim(),
        ...(apiRole === 'ADVOCATE' && {
          bar_council_enrollment_no: values.bar_council_enrollment_number,
          bar_council_enrollment_number: values.bar_council_enrollment_number,
          state_bar_council: values.state_bar_council,
          enrollment_year: Number(values.enrollment_year) || 2018,
          years_of_experience: Number(values.experience_years),
          experience_years: Number(values.experience_years),
          practice_areas: values.practice_areas,
          practice_courts: values.practice_courts,
          office_address: values.office_address,
          bio: values.bio,
          consultation_fee: Number(values.consultation_fee),
          bci_rule_36_accepted: Boolean(values.bci_rule_36_accepted),
        }),
      };
      dispatch(registerRequest(payload));
    },
  });

  const togglePracticeArea = (area) => {
    const current = formik.values.practice_areas;
    if (current.includes(area)) {
      if (current.length > 1) {
        formik.setFieldValue('practice_areas', current.filter((a) => a !== area));
      }
    } else {
      formik.setFieldValue('practice_areas', [...current, area]);
    }
  };

  const togglePracticeCourt = (court) => {
    const current = formik.values.practice_courts;
    if (current.includes(court)) {
      if (current.length > 1) {
        formik.setFieldValue('practice_courts', current.filter((c) => c !== court));
      }
    } else {
      formik.setFieldValue('practice_courts', [...current, court]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-amber-500 to-amber-300 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Scale className="w-6 h-6 text-slate-950" />
            </div>
            <span className="text-2xl font-black text-white font-serif">
              Legal<span className="text-amber-400">Guruji</span>
            </span>
          </Link>

          <h1 className="text-3xl font-extrabold text-white font-serif">
            Create Your Platform Account
          </h1>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Choose your account role below to join India's legal knowledge and assistance network.
          </p>
        </div>

        {/* 2-Option Role Selector Tabs */}
        <div className="grid grid-cols-2 gap-4 p-1.5 bg-slate-900 border border-slate-800 rounded-2xl">
          {/* Option 1: Student / Citizen */}
          <button
            type="button"
            onClick={() => setSelectedRole('CLIENT')}
            className={`p-4 rounded-xl text-left transition-all flex items-start gap-3 border ${
              selectedRole === 'CLIENT'
                ? 'bg-slate-950 border-amber-500/50 shadow-lg text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                selectedRole === 'CLIENT'
                  ? 'bg-sky-500/20 text-sky-400'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-sm font-bold">Law Student / Citizen</h3>
                {selectedRole === 'CLIENT' && (
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Study decoded Bare Acts, save bookmarks & request assistance.
              </p>
            </div>
          </button>

          {/* Option 2: Lawyer / Advocate */}
          <button
            type="button"
            onClick={() => setSelectedRole('LAWYER')}
            className={`p-4 rounded-xl text-left transition-all flex items-start gap-3 border ${
              selectedRole === 'LAWYER'
                ? 'bg-slate-950 border-amber-500/50 shadow-lg text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                selectedRole === 'LAWYER'
                  ? 'bg-amber-500/20 text-amber-400'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-sm font-bold">Lawyer / Advocate</h3>
                {selectedRole === 'LAWYER' && (
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Appear in Team's Lawyers List (/advocates) & receive client inquiries.
              </p>
            </div>
          </button>
        </div>

        {/* Lawyer Notice Banner */}
        {selectedRole === 'LAWYER' && (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Bar Council of India Verified Directory</p>
              <p className="text-[11px] text-slate-300 mt-0.5">
                As a registered advocate, your profile will be listed in the platform's team lawyers list at{' '}
                <span className="text-amber-400 font-mono">/advocates</span>. Citizens can discover your practice domains and schedule consultations.
              </p>
            </div>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Registration Form */}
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
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 border-b border-slate-800 pb-2">
              1. Basic Credentials
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                label="Full Name"
                name="full_name"
                value={formik.values.full_name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.full_name && formik.errors.full_name}
                placeholder={selectedRole === 'LAWYER' ? 'Adv. Rajesh Verma' : 'Rohan Sharma'}
                required
              />

              <FormField
                label="Email Address"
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
                placeholder="name@example.com"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                label="Mobile Phone"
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

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">State / UT</label>
                <select
                  name="state"
                  value={formik.values.state}
                  onChange={formik.handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  {statesList.length === 0 ? (
                    <option value="">Loading states...</option>
                  ) : (
                    statesList.map((s) => (
                      <option key={s.code || s.name} value={s.name}>
                        {s.name}
                      </option>
                    ))
                  )}
                </select>
              </div>
            </div>

            <FormField
              label="City"
              name="city"
              value={formik.values.city}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.city && formik.errors.city}
              placeholder="e.g. New Delhi, Mumbai, Kolkata"
              required
            />
          </div>

          {/* Lawyer Specific Section */}
          {selectedRole === 'LAWYER' && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 border-b border-slate-800 pb-2 flex items-center justify-between">
                <span>2. Bar Council & Professional Standing</span>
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
                <FormField
                  label="Enrollment Year"
                  name="enrollment_year"
                  type="number"
                  value={formik.values.enrollment_year}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="e.g. 2018"
                />
                <FormField
                  label="Years of Experience"
                  name="experience_years"
                  type="number"
                  value={formik.values.experience_years}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  min="0"
                  required
                />

                <FormField
                  label="Introductory Consultation Fee (₹)"
                  name="consultation_fee"
                  type="number"
                  value={formik.values.consultation_fee}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  min="0"
                />
              </div>

              <FormField
                label="Office / Chamber Address"
                name="office_address"
                value={formik.values.office_address}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="e.g. Chamber 412, Delhi High Court Lawyers Block"
              />

              {/* Practice Areas */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Select Practice Areas
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {PRACTICE_AREAS.map((area) => {
                    const isSelected = formik.values.practice_areas.includes(area);
                    return (
                      <button
                        type="button"
                        key={area}
                        onClick={() => togglePracticeArea(area)}
                        className={`p-2 rounded-lg text-[11px] font-medium text-left border transition-all ${
                          isSelected
                            ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                            : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:border-slate-600'
                        }`}
                      >
                        {area}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Practice Courts */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Practice Courts &amp; Tribunals
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {PRACTICE_COURTS.map((court) => {
                    const isSelected = formik.values.practice_courts.includes(court);
                    return (
                      <button
                        type="button"
                        key={court}
                        onClick={() => togglePracticeCourt(court)}
                        className={`p-2 rounded-lg text-[11px] font-medium text-left border transition-all ${
                          isSelected
                            ? 'bg-sky-500/20 border-sky-400 text-sky-300 font-bold'
                            : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:border-slate-600'
                        }`}
                      >
                        {court}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bio */}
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

              {/* BCI Rule 36 Declaration */}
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
                  <p className="text-[11px] text-rose-400 font-medium pl-6">
                    {formik.errors.bci_rule_36_accepted}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Password Security */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 border-b border-slate-800 pb-2">
              {selectedRole === 'LAWYER' ? '3. Account Security' : '2. Account Security'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                label="Password"
                name="password"
                type="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.password && formik.errors.password}
                placeholder="••••••••"
                required
              />

              <FormField
                label="Confirm Password"
                name="confirm_password"
                type="password"
                value={formik.values.confirm_password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.confirm_password && formik.errors.confirm_password}
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {/* Mandatory Security CAPTCHA */}
          <div className="space-y-3 pt-4 border-t border-slate-800">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 border-b border-slate-800 pb-2">
              {selectedRole === 'LAWYER' ? '4. Security Verification (CAPTCHA)' : '3. Security Verification (CAPTCHA)'}
            </h3>

            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  CAPTCHA Challenge <span className="text-amber-400">*</span>
                </label>
                <div className="flex items-center gap-2">
                  <div
                    className="rounded-xl border border-slate-700 bg-slate-950 overflow-hidden h-[46px] w-[180px] flex items-center justify-center"
                    dangerouslySetInnerHTML={{ __html: captcha.svg }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      formik.setFieldValue('captcha_text', '');
                      loadCaptcha();
                    }}
                    title="Refresh CAPTCHA"
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-400 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1">
                <FormField
                  label="Enter CAPTCHA Code"
                  name="captcha_text"
                  value={formik.values.captcha_text}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.captcha_text && formik.errors.captcha_text}
                  placeholder="Enter characters shown"
                  required
                />
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Button
              type="submit"
              variant="primary"
              fullWidth
              loading={loading}
              className="py-3 text-sm font-bold shadow-xl shadow-amber-500/20"
            >
              {selectedRole === 'LAWYER'
                ? 'Register & Join Team’s Lawyers List'
                : 'Create Student / Citizen Account'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </form>

        {/* Footer Login Redirect */}
        <div className="text-center text-xs text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="text-amber-400 font-bold hover:underline">
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
