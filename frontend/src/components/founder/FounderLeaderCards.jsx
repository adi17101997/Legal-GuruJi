import React from 'react';
import { Building, CheckCircle2, Linkedin, ExternalLink, Sparkles } from 'lucide-react';

const FounderLeaderCards = ({ founder }) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
    <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-slate-900/90 border border-amber-500/30 shadow-2xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between hover:border-amber-500/60 transition-all duration-300">
      <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="space-y-6 relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase tracking-wide">
            Institutional Patron &amp; Owner
          </span>
          <span className="text-xs text-amber-400/90 font-mono font-bold flex items-center gap-1.5">
            <Building className="w-4 h-4 text-amber-400" /> Legal Head - TCS, Ex MoEFCC, Govt. of India
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-tr from-amber-600 via-amber-500 to-amber-300 flex items-center justify-center text-slate-950 font-serif text-3xl sm:text-4xl font-black shrink-0 shadow-2xl overflow-hidden border-2 border-amber-300/60">
            {founder?.owner_image_url ? (
              <img src={founder.owner_image_url} alt={founder?.owner_name || 'Vijya Kashyap'} className="w-full h-full object-cover" />
            ) : (
              <span>VK</span>
            )}
          </div>
          <div className="space-y-2 text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif tracking-tight">{founder?.owner_name || 'Vijya Kashyap'}</h2>
            <p className="text-xs sm:text-sm font-semibold text-amber-400 leading-snug">{founder?.owner_title || 'Ex Law Officer, Ministry of Environment, Forest and Climate Change (MoEFCC)'}</p>
            <p className="text-xs text-slate-400 font-medium">Government of India &bull; Statutory Jurisprudence Patron</p>
          </div>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-slate-950/80 border border-slate-800 text-slate-300 text-xs sm:text-sm italic leading-relaxed md:leading-loose">
          <p>&ldquo;{founder?.owner_bio || 'Vijya Kashyap is an esteemed former Law Officer with the Ministry of Environment, Forest and Climate Change (MoEFCC), Government of India, serving as the institutional patron and owner of LegalGuruji.'}&rdquo;</p>
        </div>

        <div className="space-y-2 pt-2 text-xs text-slate-300">
          {['Statutory drafting & compliance oversight', 'Advancing environmental law & NGT jurisprudence', 'Upholding Bar Council of India ethical standards'].map((item) => (
            <div key={item} className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /><span>{item}</span></div>
          ))}
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
        <a href={founder?.owner_linkedin_url || 'https://www.linkedin.com/in/vijya-kashyap-11598118b/'} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/30 font-bold hover:bg-amber-500 hover:text-slate-950 transition-colors cursor-pointer">
          <Linkedin className="w-3.5 h-3.5" /><span>View LinkedIn</span><ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>

    <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-sky-500/50 shadow-2xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between transition-all duration-300">
      <div className="absolute top-0 right-0 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="space-y-6 relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-500/40 uppercase tracking-wide">
            Founder &amp; Software Architect
          </span>
          <span className="text-xs text-sky-400 font-mono font-bold flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-sky-400" /> Technology for Justice
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-tr from-sky-600 via-indigo-500 to-amber-400 flex items-center justify-center text-slate-950 font-serif text-3xl sm:text-4xl font-black shrink-0 shadow-2xl overflow-hidden border-2 border-sky-400/50">
            <img
              src={founder?.image_url || '/founder-aditya.jpg'}
              alt={founder?.name || 'Aditya Akash Kashyap'}
              className="w-full h-full object-cover scale-[1.4] origin-[50%_26%]"
              onError={(e) => { e.target.onerror = null; e.target.src = '/founder-aditya.jpg'; }}
            />
          </div>
          <div className="space-y-2 text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif tracking-tight">{founder?.name || 'Aditya Akash Kashyap'}</h2>
            <p className="text-xs sm:text-sm font-semibold text-sky-400 leading-snug">{founder?.title || 'Founder & Software Engineer'}</p>
            <p className="text-xs text-slate-400 font-medium">Software Engineer &amp; Civic Legal Technologist</p>
          </div>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-slate-200 text-xs sm:text-sm italic leading-relaxed md:leading-loose">
          &ldquo;{founder?.bio_short || 'Aditya Akash Kashyap is a software engineer who wishes to serve society by making legal knowledge easier to understand and freely accessible to everyone.'}&rdquo;
        </div>

        <div className="space-y-2 pt-2 text-xs text-slate-300">
          {['Open-access statutory decoding engine', 'Real-time advocate chamber & case management', 'Zero-cost citizen legal assistance pipelines'].map((item) => (
            <div key={item} className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" /><span>{item}</span></div>
          ))}
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
        <a href={founder?.linkedin_url || 'https://www.linkedin.com/in/aditya-akash-kashyap-589388345'} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/15 text-sky-300 border border-sky-500/30 font-bold hover:bg-sky-500 hover:text-slate-950 transition-colors cursor-pointer">
          <Linkedin className="w-3.5 h-3.5" /><span>View LinkedIn</span><ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  </div>
);

export default FounderLeaderCards;
