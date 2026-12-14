import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, Sparkles, FolderTree, Printer } from 'lucide-react';
import Badge from '../common/Badge';

const VIEW_MODES = [
  { id: 'bareact', label: '📜 Official Bare Act View', icon: FileText },
  { id: 'decoded', label: '💡 Decoded Study Cards', icon: Sparkles },
  { id: 'reader', label: '⚖️ 3-Pane AI Reader', icon: FolderTree },
];

const LawDetailHeader = ({ law, viewMode, setViewMode, onPrint }) => (
  <>
    <div className="flex flex-wrap items-center justify-between gap-4 print:hidden border-b border-slate-850 pb-4">
      <Link to="/laws" className="inline-flex items-center text-xs font-semibold text-slate-400 hover:text-amber-400 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to All Statutory Acts
      </Link>

      <div className="flex items-center gap-2.5">
        <div className="bg-slate-900 border border-slate-750 p-1 rounded-xl flex items-center gap-1 shadow-inner">
          {VIEW_MODES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setViewMode(id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                viewMode === id
                  ? 'bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <button
          onClick={onPrint}
          className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-slate-750 transition-all text-xs font-semibold flex items-center gap-1.5 shadow-md"
          title="Print or Save Bare Act as PDF"
        >
          <Printer className="w-4 h-4 text-amber-400" />
          <span className="hidden sm:inline">Print / Save PDF</span>
        </button>
      </div>
    </div>

    <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6 text-center print:border-none print:shadow-none print:p-4 print:bg-white">
      <div className="flex flex-wrap items-center justify-center gap-2 print:hidden">
        <Badge variant="warning">{law.category?.name || 'Statutory Code'}</Badge>
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-serif tracking-wide uppercase leading-tight print:text-black">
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
        <div className="max-w-3xl mx-auto p-4 sm:p-5 rounded-2xl bg-slate-950/70 border border-slate-800 text-xs sm:text-sm text-slate-300 font-serif italic leading-relaxed text-center print:bg-gray-50 print:text-black print:border-gray-300">
          <strong>Preamble:</strong> &ldquo;{law.objective_preamble}&rdquo;
        </div>
      )}

      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-4xl mx-auto print:text-gray-600">
        {law.description}
      </p>
    </div>
  </>
);

export default LawDetailHeader;
