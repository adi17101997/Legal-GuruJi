import React from 'react';
import { ShieldCheck, MapPin, Briefcase } from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';

const AdvocateDetailHeader = ({ advocate, onContactClick }) => (
  <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-2xl relative overflow-hidden">
    <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
    <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
      <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-slate-950 font-serif text-4xl sm:text-5xl font-black shrink-0 shadow-lg">
        {advocate.user?.full_name?.charAt(0) || 'A'}
      </div>

      <div className="space-y-3 text-center md:text-left flex-1">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
          <Badge variant="success" className="gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Advocate &bull; Bar Council of India</span>
          </Badge>
          <Badge variant="warning">{advocate.experience_years} Years Standing</Badge>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-serif">
          {advocate.user?.full_name}
        </h1>

        <p className="text-xs sm:text-sm font-mono font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/20 inline-block">
          {advocate.state_bar_council} &bull; Enrollment: {advocate.bar_council_enrollment_number}
        </p>

        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-1 text-xs text-slate-600 dark:text-slate-400 font-medium">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-amber-500" />
            {advocate.city}, {advocate.state}
          </span>
          <span>&bull;</span>
          <span className="flex items-center gap-1.5">
            <Briefcase className="w-4 h-4 text-amber-500" />
            Languages: {(advocate.languages || ['English', 'Hindi']).join(', ')}
          </span>
        </div>
      </div>

      <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center space-y-3 min-w-[220px] w-full md:w-auto shadow-xs">
        <p className="text-[10px] uppercase text-slate-500 dark:text-slate-400 font-mono font-bold">Consultation Fee</p>
        <p className="text-3xl font-black text-amber-600 dark:text-amber-400 font-mono">₹{advocate.consultation_fee}</p>
        <Button variant="primary" fullWidth size="md" onClick={onContactClick} className="font-bold shadow-lg shadow-amber-500/20">
          Contact Advocate
        </Button>
      </div>
    </div>
  </div>
);

export default AdvocateDetailHeader;
