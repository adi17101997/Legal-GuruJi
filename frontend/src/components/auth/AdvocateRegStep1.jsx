import React from 'react';
import { User, ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import FormField from '../common/FormField';

const AdvocateRegStep1 = ({ formik, showToast, onNext }) => (
  <div className="space-y-4">
    <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
      <User className="w-5 h-5 text-amber-400" /> Personal Details &amp; Access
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
          if (errs.email && e.target.value.trim()) showToast(errs.email, 'error');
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
        onChange={(e) => formik.setFieldValue('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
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
      <Button type="button" variant="primary" onClick={onNext}>
        Continue <ArrowRight className="w-4 h-4 ml-1.5" />
      </Button>
    </div>
  </div>
);

export default AdvocateRegStep1;
