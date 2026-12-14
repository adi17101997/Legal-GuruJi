import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { CheckCircle, AlertCircle, Save } from 'lucide-react';
import { fetchFounderRequest, updateFounderRequest, clearFounderStatus } from '../../store/slices/founderSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Button from '../../components/common/Button';
import FounderCmsOwnerSection from '../../components/admin/FounderCmsOwnerSection';
import FounderCmsFounderSection from '../../components/admin/FounderCmsFounderSection';

const AdminFounderCMS = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { founder, loading, error, updateSuccess } = useSelector((state) => state.founder);

  useEffect(() => {
    dispatch(fetchFounderRequest());
    return () => dispatch(clearFounderStatus());
  }, [dispatch]);

  useEffect(() => {
    if (!updateSuccess) return;
    const timer = setTimeout(() => { dispatch(clearFounderStatus()); navigate('/'); }, 1000);
    return () => clearTimeout(timer);
  }, [updateSuccess, navigate, dispatch]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: founder?.name || 'Aditya Kashyap',
      title: founder?.title || 'Founder & Software Engineer',
      bio_short: founder?.bio_short || 'Aditya Kashyap is a software engineer who wishes to serve society by making legal knowledge easier to understand and freely accessible to everyone.',
      story: founder?.story || '',
      vision: founder?.vision || '',
      mission: founder?.mission || '',
      philosophy: founder?.philosophy || '',
      email: founder?.email || 'founder@legalguruji.in',
      owner_name: founder?.owner_name || 'Vijya Kashyap',
      owner_title: founder?.owner_title || 'Ex Law Officer, Ministry of Environment, Forest and Climate Change (MoEFCC)',
      owner_bio: founder?.owner_bio || 'Vijya Kashyap is an esteemed former Law Officer with the Ministry of Environment, Forest and Climate Change (MoEFCC), Government of India.',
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
      dispatch(updateFounderRequest(formData));
    },
  });

  return (
    <DashboardLayout title="Leadership & Patronage CMS">
      <div className="max-w-4xl space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-serif">Leadership &amp; Patronage Governance</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Manage biographical records, vision, and credentials for Owner Vijya Kashyap and Founder Aditya Akash Kashyap.</p>
        </div>

        {updateSuccess && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm flex items-center gap-3">
            <CheckCircle className="w-5 h-5 shrink-0" />
            <span>Leadership profiles updated successfully! Changes are live across `/founder` and platform headers.</span>
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" /><span>{error}</span>
          </div>
        )}

        <form onSubmit={formik.handleSubmit} className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-2xl space-y-8">
          <FounderCmsOwnerSection formik={formik} />
          <FounderCmsFounderSection formik={formik} founder={founder} />
          <div className="pt-4 flex justify-end">
            <Button type="submit" variant="primary" loading={loading} className="px-8 shadow-lg shadow-amber-500/20">
              <Save className="w-4 h-4 mr-2" /> Save &amp; Publish Updates
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default AdminFounderCMS;
