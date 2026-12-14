import React from 'react';
import FormField from '../common/FormField';

const RegisterBasicFields = ({ formik, selectedRole, statesList, showToast }) => (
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
          if (errs.email && e.target.value.trim()) showToast(errs.email, 'error');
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
        onChange={(e) => formik.setFieldValue('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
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
              <option key={s.code || s.name} value={s.name}>{s.name}</option>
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
);

export default RegisterBasicFields;
