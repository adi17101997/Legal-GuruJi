import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, CheckCircle, ArrowRight } from 'lucide-react';
import Button from '../common/Button';

export const SignInRequiredView = () => (
  <div className="min-h-screen bg-slate-950 text-slate-100 py-20 flex items-center justify-center px-4">
    <div className="max-w-lg w-full p-8 sm:p-10 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-5 shadow-2xl">
      <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto">
        <ShieldCheck className="w-7 h-7" />
      </div>
      <h2 className="text-2xl font-extrabold text-white font-serif">Sign In Required to Raise a Legal Request</h2>
      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
        Please log in to your LegalGuruji account first so your verified contact details are linked with your legal request for our admin and advocates.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
        <Link to="/login?redirect=/legal-help">
          <Button variant="primary" size="md" className="font-bold">Sign In to Continue <ArrowRight className="w-4 h-4 ml-1.5" /></Button>
        </Link>
        <Link to="/register">
          <Button variant="secondary" size="md">Create Account</Button>
        </Link>
      </div>
    </div>
  </div>
);

export const RequestSuccessView = ({ currentRequest, user, feePolicy }) => (
  <div className="min-h-screen bg-slate-950 text-slate-100 py-20 flex items-center justify-center px-4">
    <div className="max-w-xl w-full p-8 sm:p-12 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-6 shadow-2xl">
      <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
        <CheckCircle className="w-8 h-8" />
      </div>
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif">Legal Assistance Request Sent to Admin</h2>
        <p className="text-sm text-slate-300">
          Your issue has been successfully saved and sent to our admin. A confirmation mail has been sent to{' '}
          <span className="text-amber-400 font-semibold">{currentRequest.contact_email || user?.email}</span> and our team will contact you soon.
        </p>
      </div>
      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left space-y-2 text-xs">
        <div className="flex justify-between">
          <span className="text-slate-400">Tracking Reference:</span>
          <span className="font-mono font-bold text-amber-400">{currentRequest.request_number}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Matter Category:</span>
          <span className="text-white">{currentRequest.category?.name || 'Legal Assistance'}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Jurisdiction:</span>
          <span className="text-white">{currentRequest.city}, {currentRequest.state}</span>
        </div>
      </div>
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-slate-300 text-left space-y-1">
        <p className="font-bold text-amber-300">Legal Assistance Fee Guidance</p>
        <p className="leading-relaxed">
          {feePolicy?.fee_policy_text ||
            'Legal assistance on LegalGuruji is provided by independent registered advocates. The applicable fee is mutually agreed between the citizen and the advocate depending on complexity, jurisdiction, and proceedings.'}
        </p>
      </div>
      <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
        <Link to="/app/dashboard"><Button variant="primary" size="md">Track in Client Dashboard</Button></Link>
        <Link to="/advocates"><Button variant="secondary" size="md">Browse Advocates Directory</Button></Link>
      </div>
    </div>
  </div>
);
