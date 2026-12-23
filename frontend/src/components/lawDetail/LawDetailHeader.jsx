import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, Printer } from 'lucide-react';
import Badge from '../common/Badge';

const LawDetailHeader = ({ law, onPrint }) => (
  <>
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:hidden border-b border-slate-850 pb-4">
      <Link to="/laws" className="inline-flex items-center text-xs font-semibold text-slate-400 hover:text-amber-400 transition-colors shrink-0">
        <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to All Statutory Acts
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
        <div className="px-3 py-2 sm:py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-md text-xs font-bold flex items-center justify-center sm:justify-start gap-1.5 whitespace-nowrap w-full sm:w-auto">
          <FileText className="w-3.5 h-3.5 shrink-0" />
          <span>📜 Official Bare Act View</span>
        </div>

        <button
          onClick={onPrint}
          className="w-full sm:w-auto px-3 py-2 sm:py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-slate-750 transition-all text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md shrink-0"
          title="Print or Save Bare Act as PDF"
        >
          <Printer className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Print / Save PDF</span>
        </button>
      </div>
    </div>

    <div className="p-5 sm:p-8 md:p-12 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-5 sm:space-y-6 text-center print:border-none print:shadow-none print:p-4 print:bg-white">
      <div className="flex flex-wrap items-center justify-center gap-2 print:hidden">
        <Badge variant="warning">{law.category?.name || 'Statutory Code'}</Badge>
      </div>

      <div className="space-y-2">
        <h1 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-white font-serif tracking-wide uppercase leading-tight break-words print:text-black">
          {law.title}
        </h1>
        <div className="w-24 h-0.5 bg-amber-500/60 mx-auto print:bg-black" />
        <p className="text-sm font-serif font-bold text-amber-400 print:text-black tracking-widest uppercase">
          {law.act_number || `ACT NO. OF ${law.year}`}
        </p>
        {law.enactment_date && (
          <p className="text-xs font-serif text-slate-400 italic print:text-gray-700">
            [{new Date(law.enactment_date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}]
          </p>
        )}
      </div>

      {law.objective_preamble && (
        <div className="max-w-3xl mx-auto p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-serif italic leading-relaxed text-center print:bg-gray-50 print:text-black print:border-gray-300">
          <strong className="text-slate-900 dark:text-amber-300">Preamble:</strong> &ldquo;{law.objective_preamble}&rdquo;
        </div>
      )}

      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-4xl mx-auto print:text-gray-600">
        {law.description}
      </p>
    </div>
  </>
);

export default LawDetailHeader;
