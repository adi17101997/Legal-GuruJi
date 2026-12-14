import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, MapPin, ChevronRight } from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';

const AdvocateCard = ({ adv }) => (
  <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500/60 dark:hover:border-amber-500/50 shadow-sm dark:shadow-xl hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <Badge variant="success" size="xs" className="gap-1 shrink-0 whitespace-nowrap">
          <ShieldCheck className="w-3 h-3 shrink-0" />
          <span>Verified Advocate</span>
        </Badge>
        <span className="shrink-0 whitespace-nowrap text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-lg border border-amber-500/20">
          {adv.experience_years} Yrs Exp
        </span>
      </div>

      <div className="flex items-center gap-3.5 pt-1">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 font-bold flex items-center justify-center text-lg shadow-md shrink-0 font-serif">
          {adv.user?.full_name?.charAt(0) || 'A'}
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors font-serif leading-snug">
            {adv.user?.full_name || 'Advocate'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5 font-medium">
            <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>{adv.city}, {adv.state}</span>
          </p>
        </div>
      </div>

      <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-mono">
        <p title={adv.state_bar_council} className="text-slate-700 dark:text-slate-300 font-semibold text-[11px] truncate">
          {adv.state_bar_council}
        </p>
        <p className="text-[11px] text-amber-600 dark:text-amber-400 mt-0.5">
          Enrollment: {adv.bar_council_enrollment_number}
        </p>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed font-serif">
        {adv.bio}
      </p>

      <div>
        <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold font-mono mb-2">
          Core Practice Domains
        </p>
        <div className="flex flex-wrap gap-1.5">
          {(adv.practice_areas || []).map((area, idx) => (
            <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/90 text-[11px] font-medium text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60">
              {area}
            </span>
          ))}
        </div>
      </div>
    </div>

    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
      <div>
        <p className="text-[10px] uppercase tracking-wider text-slate-400 font-mono font-bold">
          Consultation Fee
        </p>
        <p className="text-xl font-black text-amber-600 dark:text-amber-400 font-mono">
          ₹{adv.consultation_fee}
        </p>
      </div>

      <Link to={`/advocates/${adv.id}`}>
        <Button variant="primary" size="sm" className="shadow-md shadow-amber-500/20 font-bold px-4">
          View Chamber <ChevronRight className="w-3.5 h-3.5 ml-1" />
        </Button>
      </Link>
    </div>
  </div>
);

export default AdvocateCard;
