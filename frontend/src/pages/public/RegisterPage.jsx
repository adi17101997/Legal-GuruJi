import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import { Scale, AlertCircle, ArrowRight } from 'lucide-react';
import { registerRequest, clearAuthMessages } from '../../store/slices/authSlice';
import { useToast } from '../../context/ToastContext';
import axiosInstance from '../../services/axiosInstance';
import Button from '../../components/common/Button';
import { FALLBACK_INDIAN_STATES_UTS } from '../../constants/indiaConstants';
import { buildRegisterSchema } from '../../components/auth/registerValidation';
import RegisterRoleTabs from '../../components/auth/RegisterRoleTabs';
import RegisterBasicFields from '../../components/auth/RegisterBasicFields';
import RegisterLawyerFields from '../../components/auth/RegisterLawyerFields';
import RegisterSecurityFields from '../../components/auth/RegisterSecurityFields';

const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialRoleParam = searchParams.get('role');
  const [selectedRole, setSelectedRole] = useState(initialRoleParam === 'lawyer' || initialRoleParam === 'advocate' ? 'LAWYER' : 'CLIENT');
  const { user, isAuthenticated, loading, error } = useSelector((state) => state.auth);
  const { showToast } = useToast();
  const [statesList, setStatesList] = useState(FALLBACK_INDIAN_STATES_UTS);
  const [captcha, setCaptcha] = useState({ captcha_id: '', svg: '' });

  const loadCaptcha = async () => {
    try {
      const res = await axiosInstance.get('/auth/captcha');
      if (res?.data?.captcha_id) setCaptcha(res.data);
    } catch { /* ignore */ }
  };

  useEffect(() => {
    if (error) { showToast(error, 'error'); loadCaptcha(); }
  }, [error, showToast]);

  useEffect(() => {
    dispatch(clearAuthMessages());
    loadCaptcha();
    axiosInstance.get('/pan-india/states').then((res) => {
      if (Array.isArray(res?.data) && res.data.length > 0) setStatesList(res.data);
    }).catch(() => {});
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
      full_name: '', email: '', phone: '', password: '', confirm_password: '', city: '', state: 'NCT of Delhi',
      bar_council_enrollment_number: '', state_bar_council: 'Bar Council of Delhi', enrollment_year: 2018,
      experience_years: 5, practice_areas: ['Criminal Law'], practice_courts: ['High Court'],
      office_address: '', bio: '', consultation_fee: 500, bci_rule_36_accepted: false, captcha_text: '',
    },
    validationSchema: buildRegisterSchema(selectedRole),
    onSubmit: (values) => {
      const apiRole = selectedRole === 'LAWYER' ? 'ADVOCATE' : 'CLIENT';
      dispatch(registerRequest({
        full_name: values.full_name, email: values.email, phone: values.phone, password: values.password,
        role: apiRole, city: values.city, state: values.state, captcha_id: captcha.captcha_id, captcha_text: values.captcha_text.trim(),
        ...(apiRole === 'ADVOCATE' && {
          bar_council_enrollment_no: values.bar_council_enrollment_number, bar_council_enrollment_number: values.bar_council_enrollment_number,
          state_bar_council: values.state_bar_council, enrollment_year: Number(values.enrollment_year) || 2018,
          years_of_experience: Number(values.experience_years), experience_years: Number(values.experience_years),
          practice_areas: values.practice_areas, practice_courts: values.practice_courts,
          office_address: values.office_address, bio: values.bio, consultation_fee: Number(values.consultation_fee),
          bci_rule_36_accepted: Boolean(values.bci_rule_36_accepted),
        }),
      }));
    },
  });

  const toggleItem = (field, item) => {
    const current = formik.values[field];
    if (current.includes(item)) {
      if (current.length > 1) formik.setFieldValue(field, current.filter((v) => v !== item));
    } else {
      formik.setFieldValue(field, [...current, item]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = await formik.validateForm();
    if (Object.keys(errors).length > 0) {
      formik.setTouched({ ...formik.touched, ...Object.keys(errors).reduce((acc, k) => ({ ...acc, [k]: true }), {}) });
      showToast(Object.values(errors)[0], 'error');
      return;
    }
    formik.handleSubmit(e);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto w-full space-y-8">
        <div className="text-center space-y-3">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-amber-500 to-amber-300 flex items-center justify-center shadow-lg shadow-amber-500/20"><Scale className="w-6 h-6 text-slate-950" /></div>
            <span className="text-2xl font-black text-white font-serif">Legal<span className="text-amber-400">Guruji</span></span>
          </Link>
          <h1 className="text-3xl font-extrabold text-white font-serif">Create Your Platform Account</h1>
          <p className="text-xs text-slate-400 max-w-md mx-auto">Choose your account role below to join India&apos;s legal knowledge and assistance network.</p>
        </div>

        <RegisterRoleTabs selectedRole={selectedRole} setSelectedRole={setSelectedRole} />

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" /><span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6">
          <RegisterBasicFields formik={formik} selectedRole={selectedRole} statesList={statesList} showToast={showToast} />
          {selectedRole === 'LAWYER' && <RegisterLawyerFields formik={formik} toggleItem={toggleItem} />}
          <RegisterSecurityFields formik={formik} selectedRole={selectedRole} captcha={captcha} onRefreshCaptcha={() => { formik.setFieldValue('captcha_text', ''); loadCaptcha(); }} />
          <div className="pt-4">
            <Button type="submit" variant="primary" fullWidth loading={loading} className="py-3 text-sm font-bold shadow-xl shadow-amber-500/20">
              {selectedRole === 'LAWYER' ? 'Register & Join Team’s Lawyers List' : 'Create Student / Citizen Account'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </form>

        <div className="text-center text-xs text-slate-400">
          Already have an account? <Link to="/login" className="text-amber-400 font-bold hover:underline">Sign In here</Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
