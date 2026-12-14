import React from 'react';
import { GraduationCap, Briefcase, ShieldCheck } from 'lucide-react';

const RegisterRoleTabs = ({ selectedRole, setSelectedRole }) => (
  <>
    <div className="grid grid-cols-2 gap-4 p-1.5 bg-slate-900 border border-slate-800 rounded-2xl">
      <button
        type="button"
        onClick={() => setSelectedRole('CLIENT')}
        className={`p-4 rounded-xl text-left transition-all flex items-start gap-3 border ${
          selectedRole === 'CLIENT' ? 'bg-slate-950 border-amber-500/50 shadow-lg text-white' : 'border-transparent text-slate-400 hover:text-slate-200'
        }`}
      >
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${selectedRole === 'CLIENT' ? 'bg-sky-500/20 text-sky-400' : 'bg-slate-800 text-slate-400'}`}>
          <GraduationCap className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-sm font-bold">Law Student / Citizen</h3>
            {selectedRole === 'CLIENT' && <span className="w-2 h-2 rounded-full bg-amber-400" />}
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">Study decoded Bare Acts, save bookmarks &amp; request assistance.</p>
        </div>
      </button>

      <button
        type="button"
        onClick={() => setSelectedRole('LAWYER')}
        className={`p-4 rounded-xl text-left transition-all flex items-start gap-3 border ${
          selectedRole === 'LAWYER' ? 'bg-slate-950 border-amber-500/50 shadow-lg text-white' : 'border-transparent text-slate-400 hover:text-slate-200'
        }`}
      >
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${selectedRole === 'LAWYER' ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-800 text-slate-400'}`}>
          <Briefcase className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-sm font-bold">Lawyer / Advocate</h3>
            {selectedRole === 'LAWYER' && <span className="w-2 h-2 rounded-full bg-amber-400" />}
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">Appear in Team&apos;s Lawyers List (/advocates) &amp; receive client inquiries.</p>
        </div>
      </button>
    </div>

    {selectedRole === 'LAWYER' && (
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">Bar Council of India Verified Directory</p>
          <p className="text-[11px] text-slate-300 mt-0.5">
            Your profile will be listed in the platform&apos;s team lawyers list at <span className="text-amber-400 font-mono">/advocates</span>. Citizens can discover your practice domains and schedule consultations.
          </p>
        </div>
      </div>
    )}
  </>
);

export default RegisterRoleTabs;
