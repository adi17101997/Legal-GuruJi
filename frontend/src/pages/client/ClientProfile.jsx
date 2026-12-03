import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { User, Mail, Phone, MapPin, CheckCircle2, Save } from 'lucide-react';
import { updateProfileRequest, clearAuthMessages } from '../../store/slices/authSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import FormField from '../../components/common/FormField';

const profileSchema = Yup.object().shape({
  full_name: Yup.string().min(2, 'Name too short').required('Full name is required'),
  phone: Yup.string().matches(/^[0-9+ -]{8,20}$/, 'Valid phone required'),
  city: Yup.string(),
  state: Yup.string(),
  pincode: Yup.string(),
  address: Yup.string(),
  emergency_contact: Yup.string(),
});

const ClientProfile = () => {
  const dispatch = useDispatch();
  const { user, loading, successMessage, error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearAuthMessages());
  }, [dispatch]);

  const handleUpdate = (values) => {
    dispatch(updateProfileRequest(values));
  };

  return (
    <DashboardLayout title="My Client Profile">
      <div className="max-w-3xl space-y-6">
        {successMessage && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            {successMessage}
          </div>
        )}

        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 font-semibold">
            {error}
          </div>
        )}

        <Card className="p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
            <img
              src={user?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'}
              alt={user?.full_name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-gold-400 shadow-sm"
            />
            <div>
              <h2 className="text-lg font-bold text-navy-900 dark:text-white">{user?.full_name}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
              <span className="inline-block mt-1 px-2.5 py-0.5 text-[10px] font-bold bg-navy-100 dark:bg-amber-500/15 text-navy-900 dark:text-amber-300 border border-transparent dark:border-amber-500/30 rounded-md">
                Role: {user?.role}
              </span>
            </div>
          </div>

          <Formik
            initialValues={{
              full_name: user?.full_name || '',
              phone: user?.phone || '',
              city: user?.clientProfile?.city || '',
              state: user?.clientProfile?.state || '',
              pincode: user?.clientProfile?.pincode || '',
              address: user?.clientProfile?.address || '',
              emergency_contact: user?.clientProfile?.emergency_contact || '',
            }}
            enableReinitialize
            validationSchema={profileSchema}
            onSubmit={handleUpdate}
          >
            {({ errors, touched, getFieldProps }) => (
              <Form className="space-y-4">
                <FormField
                  label="Full Name"
                  name="full_name"
                  {...getFieldProps('full_name')}
                  error={errors.full_name}
                  touched={touched.full_name}
                  required
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email Address (Permanent):
                    </label>
                    <input
                      type="text"
                      disabled
                      value={user?.email || ''}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-100 text-xs text-slate-500 cursor-not-allowed"
                    />
                  </div>

                  <FormField
                    label="Phone Number"
                    name="phone"
                    {...getFieldProps('phone')}
                    error={errors.phone}
                    touched={touched.phone}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <FormField
                    label="City"
                    name="city"
                    {...getFieldProps('city')}
                    error={errors.city}
                    touched={touched.city}
                  />

                  <FormField
                    label="State"
                    name="state"
                    {...getFieldProps('state')}
                    error={errors.state}
                    touched={touched.state}
                  />

                  <FormField
                    label="Pincode"
                    name="pincode"
                    {...getFieldProps('pincode')}
                    error={errors.pincode}
                    touched={touched.pincode}
                  />
                </div>

                <FormField
                  label="Residential / Office Address"
                  name="address"
                  as="textarea"
                  rows={2}
                  {...getFieldProps('address')}
                  error={errors.address}
                  touched={touched.address}
                />

                <FormField
                  label="Emergency Contact Number"
                  name="emergency_contact"
                  placeholder="+91 9876543210"
                  {...getFieldProps('emergency_contact')}
                  error={errors.emergency_contact}
                  touched={touched.emergency_contact}
                />

                <div className="pt-4 border-t border-slate-100">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    isLoading={loading}
                    className="font-bold"
                  >
                    <Save className="w-4 h-4 mr-1.5" /> Save Profile Changes
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ClientProfile;
