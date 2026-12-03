import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  User,
  Upload,
  CheckCircle,
  AlertCircle,
  Save,
  Building,
  Sparkles,
  Image as ImageIcon,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { fetchFounderRequest, updateFounderRequest, clearFounderStatus } from '../../store/slices/founderSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Button from '../../components/common/Button';
import FormField from '../../components/common/FormField';
import Badge from '../../components/common/Badge';

const AdminFounderCMS = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [photoFile, setPhotoFile] = useState(null);

  const { founder, loading, error, updateSuccess } = useSelector((state) => state.founder);

  useEffect(() => {
    dispatch(fetchFounderRequest());
    return () => {
      dispatch(clearFounderStatus());
    };
  }, [dispatch]);

  // Real-time save reaction: redirect to homepage upon successful update
  useEffect(() => {
    if (updateSuccess) {
      const timer = setTimeout(() => {
        dispatch(clearFounderStatus());
        navigate('/');
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [updateSuccess, navigate, dispatch]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      // Founder Values
      name: founder?.name || 'Aditya Kashyap',
      title: founder?.title || 'Founder & Software Engineer',
      bio_short:
        founder?.bio_short ||
        'Aditya Kashyap is a software engineer who wishes to serve society by making legal knowledge easier to understand and freely accessible to everyone.',
      story: founder?.story || '',
      vision: founder?.vision || '',
      mission: founder?.mission || '',
      philosophy: founder?.philosophy || '',
      email: founder?.email || 'founder@legalguruji.in',

      // Owner (Vijya Kashyap) Values
      owner_name: founder?.owner_name || 'Vijya Kashyap',
      owner_title: founder?.owner_title || 'Ex Law Officer, Ministry of Environment, Forest and Climate Change (MoEFCC)',
      owner_bio:
        founder?.owner_bio ||
        'Vijya Kashyap is an esteemed former Law Officer with the Ministry of Environment, Forest and Climate Change (MoEFCC), Government of India. With decades of distinguished legal service in statutory drafting, administrative jurisprudence, and environmental regulation, she serves as the institutional patron and owner of LegalGuruji.',
      owner_ministry: founder?.owner_ministry || 'Ministry of Environment, Forest and Climate Change, Govt. of India',
      owner_email: founder?.owner_email || 'owner@legalguruji.in',
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Founder name is required'),
      title: Yup.string().required('Founder title is required'),
      bio_short: Yup.string().required('Short summary bio is required'),
      owner_name: Yup.string().required('Owner name is required'),
      owner_title: Yup.string().required('Owner title is required'),
    }),
    onSubmit: (values) => {
      const formData = new FormData();
      Object.keys(values).forEach((k) => formData.append(k, values[k]));
      if (photoFile) {
        formData.append('photo', photoFile);
      }
      dispatch(updateFounderRequest(formData));
    },
  });

  return (
    <DashboardLayout title="Leadership & Patronage CMS">
      <div className="max-w-4xl space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-serif">
            Leadership & Patronage Governance
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage biographical records, vision, and credentials for Institutional Patron & Owner Vijya Kashyap (Ex MoEFCC) and Founder Aditya Akash Kashyap.
          </p>
        </div>

        {updateSuccess && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm flex items-center gap-3">
            <CheckCircle className="w-5 h-5 shrink-0" />
            <span>Leadership profiles updated successfully! Changes are live across `/founder` and platform headers.</span>
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form
          onSubmit={formik.handleSubmit}
          className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-2xl space-y-8"
        >
          {/* SECTION 1: OWNER & INSTITUTIONAL PATRON (VIJYA KASHYAP) */}
          <div className="space-y-6 border-b border-slate-200 dark:border-slate-800 pb-8">
            <div className="flex items-center gap-2">
              <Badge variant="warning">Institutional Patron & Owner</Badge>
              <span className="text-sm font-bold text-slate-900 dark:text-white font-serif">Vijya Kashyap</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                label="Owner Full Name"
                name="owner_name"
                value={formik.values.owner_name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.owner_name && formik.errors.owner_name}
                required
              />

              <FormField
                label="Owner Official Title / Designation"
                name="owner_title"
                value={formik.values.owner_title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.owner_title && formik.errors.owner_title}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                label="Ministry / Background"
                name="owner_ministry"
                value={formik.values.owner_ministry}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />

              <FormField
                label="Owner Official Email"
                name="owner_email"
                type="email"
                value={formik.values.owner_email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Owner Biography & Legal Credentials
              </label>
              <textarea
                name="owner_bio"
                rows={4}
                value={formik.values.owner_bio}
                onChange={formik.handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 font-sans leading-relaxed"
              />
            </div>
          </div>

          {/* SECTION 2: FOUNDER & SOFTWARE ARCHITECT (ADITYA AKASH KASHYAP) */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Badge variant="default">Founder & Software Architect</Badge>
              <span className="text-sm font-bold text-slate-900 dark:text-white font-serif">Aditya Akash Kashyap</span>
            </div>

            {/* Photo Avatar Preview */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-sky-600 to-amber-400 flex items-center justify-center text-slate-950 text-xl font-black shrink-0 overflow-hidden shadow-md">
                {founder?.image_url ? (
                  <img src={founder.image_url} alt={founder.name} className="w-full h-full object-cover" />
                ) : (
                  <span>AK</span>
                )}
              </div>
              <div className="space-y-0.5">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Profile Avatar & Bio Sync</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Dynamic credentials served via `/api/v1/founder` to `/founder` and Homepage leadership spotlight.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                label="Founder Full Name"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.name && formik.errors.name}
                required
              />

              <FormField
                label="Founder Title"
                name="title"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.title && formik.errors.title}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Short Biographical Description (Required)
              </label>
              <textarea
                name="bio_short"
                rows={2}
                value={formik.values.bio_short}
                onChange={formik.handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Full Origin Story
              </label>
              <textarea
                name="story"
                rows={4}
                value={formik.values.story}
                onChange={formik.handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">The Vision</label>
                <textarea
                  name="vision"
                  rows={3}
                  value={formik.values.vision}
                  onChange={formik.handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">The Mission</label>
                <textarea
                  name="mission"
                  rows={3}
                  value={formik.values.mission}
                  onChange={formik.handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">The Philosophy</label>
                <textarea
                  name="philosophy"
                  rows={3}
                  value={formik.values.philosophy}
                  onChange={formik.handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-750 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 leading-relaxed"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <Button type="submit" variant="primary" loading={loading} className="px-8 shadow-lg shadow-amber-500/20">
              <Save className="w-4 h-4 mr-2" /> Save & Publish Updates
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default AdminFounderCMS;
