import React, { useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form } from 'formik';
import { Scale, Lock, Mail, ArrowRight, ShieldCheck, UserCheck } from 'lucide-react';
import { loginRequest, clearAuthMessages } from '../../store/slices/authSlice';
import { loginSchema } from '../../validations/authValidation';
import { useToast } from '../../context/ToastContext';
import FormField from '../../components/common/FormField';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { user, isAuthenticated, loading, error } = useSelector((state) => state.auth);
  const { showToast } = useToast();

  useEffect(() => {
    dispatch(clearAuthMessages());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      showToast(error, 'error');
    }
  }, [error, showToast]);

  useEffect(() => {
    if (isAuthenticated && user) {
      showToast('Login successful!', 'success');
      const redirectUrl = new URLSearchParams(location.search).get('redirect');
      if (redirectUrl) {
        navigate(redirectUrl, { replace: true });
      } else if (user.role === 'OWNER' || user.role === 'ADMIN') {
        navigate('/admin/dashboard', { replace: true });
      } else if (user.role === 'ADVOCATE' || user.role === 'LAWYER') {
        navigate('/advocate/dashboard', { replace: true });
      } else {
        navigate('/app/dashboard', { replace: true });
      }
    }
  }, [isAuthenticated, user, navigate, location, showToast]);

  const handleLogin = (values) => {
    dispatch(loginRequest(values));
  };

  // Quick fill demo credentials helper
  const fillDemo = (role, setValues) => {
    if (role === 'CLIENT') {
      setValues({ email: 'client@legalguruji.in', password: 'Client@123' });
    } else if (role === 'ADVOCATE') {
      setValues({ email: 'advocate.vikram@legalguruji.in', password: 'Advocate@123' });
    } else if (role === 'ADMIN') {
      setValues({ email: 'admin@legalguruji.in', password: 'Admin@123' });
    } else if (role === 'OWNER') {
      setValues({ email: 'owner@legalguruji.in', password: 'Owner@123' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center mx-auto shadow-md">
              <Scale className="w-7 h-7" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-serif">
              Sign In to LegalGuruji
            </h1>
            <p className="text-xs text-slate-400">
              Access your client dashboard, advocate chamber desk, or admin operations.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6">
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-400 font-medium">
                {error}
              </div>
            )}

            <Formik
              initialValues={{ email: '', password: '' }}
              validationSchema={loginSchema}
              onSubmit={handleLogin}
            >
              {({ errors, touched, getFieldProps, setValues }) => (
                <Form className="space-y-4">
                  <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    {...getFieldProps('email')}
                    error={errors.email}
                    touched={touched.email}
                    required
                  />

                  <FormField
                    label="Password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    {...getFieldProps('password')}
                    error={errors.password}
                    touched={touched.password}
                    required
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    isLoading={loading}
                    className="w-full font-bold shadow-lg shadow-amber-500/20"
                  >
                    Authenticate & Sign In <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>

                  {/* Demo Quick Logins */}
                  <div className="pt-4 border-t border-slate-800">
                    <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold text-center mb-2">
                      Quick Demo Logins:
                    </p>
                    <div className="grid grid-cols-2 gap-1.5 text-xs">
                      <button
                        type="button"
                        onClick={() => fillDemo('CLIENT', setValues)}
                        className="py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-medium text-[11px]"
                      >
                        Demo Client
                      </button>
                      <button
                        type="button"
                        onClick={() => fillDemo('ADVOCATE', setValues)}
                        className="py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-medium text-[11px]"
                      >
                        Demo Advocate
                      </button>
                      <button
                        type="button"
                        onClick={() => fillDemo('ADMIN', setValues)}
                        className="py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-medium text-[11px]"
                      >
                        Demo Admin
                      </button>
                      <button
                        type="button"
                        onClick={() => fillDemo('OWNER', setValues)}
                        className="py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-medium text-[11px]"
                      >
                        Demo Owner
                      </button>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>

            <div className="text-center pt-2 text-xs text-slate-400">
              Are you a practicing Advocate?{' '}
              <Link to="/advocate/register" className="font-bold text-amber-400 hover:underline">
                Self-Register here
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LoginPage;
