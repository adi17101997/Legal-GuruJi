import React from 'react';
import { RefreshCw } from 'lucide-react';
import FormField from '../common/FormField';

const RegisterSecurityFields = ({ formik, selectedRole, captcha, onRefreshCaptcha }) => (
  <>
    <div className="space-y-4 pt-4 border-t border-slate-800">
      <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 border-b border-slate-800 pb-2">
        {selectedRole === 'LAWYER' ? '3. Account Security' : '2. Account Security'}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Password" name="password" type="password" value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur} error={formik.touched.password && formik.errors.password} placeholder="••••••••" required />
        <FormField label="Confirm Password" name="confirm_password" type="password" value={formik.values.confirm_password} onChange={formik.handleChange} onBlur={formik.handleBlur} error={formik.touched.confirm_password && formik.errors.confirm_password} placeholder="••••••••" required />
      </div>
    </div>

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
            <div className="rounded-xl border border-slate-700 bg-slate-950 overflow-hidden h-[46px] w-[180px] flex items-center justify-center" dangerouslySetInnerHTML={{ __html: captcha.svg }} />
            <button type="button" onClick={onRefreshCaptcha} title="Refresh CAPTCHA" className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-400 transition-colors cursor-pointer">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex-1">
          <FormField label="Enter CAPTCHA Code" name="captcha_text" value={formik.values.captcha_text} onChange={formik.handleChange} onBlur={formik.handleBlur} error={formik.touched.captcha_text && formik.errors.captcha_text} placeholder="Enter characters shown" required />
        </div>
      </div>
    </div>
  </>
);

export default RegisterSecurityFields;
