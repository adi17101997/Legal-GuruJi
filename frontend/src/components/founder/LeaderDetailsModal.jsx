import React from 'react';
import { CheckCircle2, Linkedin, ExternalLink } from 'lucide-react';
import Modal from '../common/Modal';

const LeaderDetailsModal = ({ leader, onClose }) => {
  if (!leader) return null;

  const isAmber = leader.accent === 'amber';
  const badgeClasses = isAmber
    ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/40'
    : 'bg-sky-500/20 text-sky-700 dark:text-sky-300 border-sky-500/40';
  const titleClasses = isAmber ? 'text-amber-600 dark:text-amber-400' : 'text-sky-600 dark:text-sky-400';
  const bioBoxClasses = isAmber
    ? 'bg-slate-100 dark:bg-slate-950/80 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
    : 'bg-amber-500/10 border-amber-500/25 text-slate-800 dark:text-slate-200';
  const checkClasses = isAmber ? 'text-emerald-500 dark:text-emerald-400' : 'text-sky-500 dark:text-sky-400';
  const btnClasses = isAmber
    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30 hover:bg-amber-500 hover:text-slate-950'
    : 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30 hover:bg-sky-500 hover:text-slate-950';

  return (
    <Modal isOpen={!!leader} onClose={onClose} title="Details" maxWidth="max-w-xl">
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
          <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-slate-950 font-serif text-2xl font-black shrink-0 shadow-lg overflow-hidden border-2 ${isAmber ? 'bg-gradient-to-tr from-amber-600 via-amber-500 to-amber-300 border-amber-300/60' : 'bg-gradient-to-tr from-sky-600 via-indigo-500 to-amber-400 border-sky-400/50'}`}>
            {leader.imageUrl ? (
              <img
                src={leader.imageUrl}
                alt={leader.name}
                className={leader.imageClassName || 'w-full h-full object-cover'}
                onError={leader.onImageError}
              />
            ) : (
              <span>{leader.initials}</span>
            )}
          </div>
          <div className="space-y-1.5 text-center sm:text-left">
            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold border uppercase tracking-wide ${badgeClasses}`}>
              {leader.badge}
            </span>
            <h4 className="text-xl font-extrabold text-slate-900 dark:text-white font-serif">{leader.name}</h4>
            <p className={`text-xs sm:text-sm font-semibold leading-snug ${titleClasses}`}>{leader.title}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{leader.headline}</p>
          </div>
        </div>

        <div className={`p-4 sm:p-5 rounded-2xl border text-xs sm:text-sm italic leading-relaxed ${bioBoxClasses}`}>
          <p>&ldquo;{leader.bio}&rdquo;</p>
        </div>

        <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
          {leader.highlights.map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle2 className={`w-4 h-4 shrink-0 ${checkClasses}`} />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <a
            href={leader.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${btnClasses}`}
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>View LinkedIn</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default LeaderDetailsModal;
