import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, ShieldCheck } from 'lucide-react';
import Button from '../common/Button';

const AdvocateJoinBanner = () => (
  <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-amber-500/15 via-white to-amber-500/10 dark:from-amber-500/10 dark:via-slate-900 dark:to-slate-900 border border-amber-500/30 dark:border-amber-500/20 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm dark:shadow-2xl">
    <div className="space-y-2 text-center md:text-left">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-bold font-mono">
        <Scale className="w-3.5 h-3.5" />
        <span>Bar Council of India Enrolled Counsels</span>
      </div>
      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-serif">
        Are you an enrolled Advocate in India?
      </h3>
      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
        Register your chamber profile to provide legal advice, statutory documentation, and legal representation to citizens seeking counsel across all 26 domains.
      </p>
    </div>
    <Link to="/advocate/register">
      <Button variant="primary" size="lg" className="shrink-0 font-bold shadow-xl shadow-amber-500/25">
        <ShieldCheck className="w-5 h-5 mr-2" /> Self-Register as Advocate
      </Button>
    </Link>
  </div>
);

export default AdvocateJoinBanner;
