import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Settings, Save, CheckCircle2, Shield, AlertCircle } from 'lucide-react';
import { fetchSettingsRequest, updateSettingRequest, clearAdminMessages } from '../../store/slices/adminSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Button from '../../components/common/Button';
import FormField from '../../components/common/FormField';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const AdminSettings = () => {
  const dispatch = useDispatch();
  const { settings, loading, successMessage } = useSelector((state) => state.admin);

  const [formState, setFormState] = useState({
    site_title: 'LegalGuruji',
    disclaimer_text:
      'Disclaimer: LegalGuruji is a digital platform providing general legal information, structured statutory education, and access to independent verified advocates. As per the Bar Council of India regulations, advocates are prohibited from soliciting or advertising. Consultations on this platform do not guarantee court results.',
    support_email: 'support@legalguruji.in',
    support_phone: '+91 98765 43210',
    maintenance_mode: 'false',
  });

  useEffect(() => {
    dispatch(fetchSettingsRequest());
    return () => {
      dispatch(clearAdminMessages());
    };
  }, [dispatch]);

  useEffect(() => {
    if (settings && Object.keys(settings).length > 0) {
      setFormState((prev) => ({
        ...prev,
        ...settings,
      }));
    }
  }, [settings]);

  const handleChange = (key, val) => {
    setFormState((prev) => ({
      ...prev,
      [key]: val,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    Object.keys(formState).forEach((key) => {
      dispatch(updateSettingRequest({ key, value: formState[key] }));
    });
  };

  return (
    <DashboardLayout title="Platform Governance & CMS Settings">
      <div className="max-w-3xl space-y-6">
        {successMessage && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 font-serif">
              Platform General Settings
            </h3>

            <FormField
              label="Application Platform Name"
              name="site_title"
              value={formState.site_title}
              onChange={(e) => handleChange('site_title', e.target.value)}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                label="Official Support Email"
                name="support_email"
                type="email"
                value={formState.support_email}
                onChange={(e) => handleChange('support_email', e.target.value)}
                required
              />

              <FormField
                label="Support Contact Phone"
                name="support_phone"
                value={formState.support_phone}
                onChange={(e) => handleChange('support_phone', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 font-serif">
              Statutory Disclaimer & Compliance Text
            </h3>

            <FormField
              label="Mandatory Bar Council & Legal Disclaimer (Displayed across all footers & consultation pages)"
              name="disclaimer_text"
              as="textarea"
              rows={4}
              value={formState.disclaimer_text}
              onChange={(e) => handleChange('disclaimer_text', e.target.value)}
              required
            />
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 font-serif">
              System Maintenance
            </h3>

            <FormField
              label="Maintenance Mode Status"
              name="maintenance_mode"
              as="select"
              options={[
                { label: 'Disabled (Platform Active)', value: 'false' },
                { label: 'Enabled (Platform in Maintenance)', value: 'true' },
              ]}
              value={String(formState.maintenance_mode)}
              onChange={(e) => handleChange('maintenance_mode', e.target.value)}
            />
          </div>

          <div className="pt-2">
            <Button type="submit" variant="primary" size="md" isLoading={loading} className="font-bold shadow-lg shadow-amber-500/20">
              <Save className="w-4 h-4 mr-1.5" /> Save Configuration
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default AdminSettings;
