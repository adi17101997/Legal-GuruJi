import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';

export const FooterLinkColumns = () => (
  <>
    <div className="space-y-3">
      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
        Legal Knowledge
      </h4>
      <ul className="space-y-2 text-sm">
        <li>
          <Link to="/laws" className="hover:text-amber-400 transition-colors">
            Statutory Laws & Acts
          </Link>
        </li>
        <li>
          <Link to="/articles" className="hover:text-amber-400 transition-colors">
            Law Syllabus & Curriculum
          </Link>
        </li>
        <li>
          <Link to="/search" className="hover:text-amber-400 transition-colors">
            Global Legal Search
          </Link>
        </li>
        <li>
          <Link to="/categories" className="hover:text-amber-400 transition-colors">
            Legal Practice Areas
          </Link>
        </li>
      </ul>
    </div>

    <div className="space-y-3">
      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
        Legal Assistance
      </h4>
      <ul className="space-y-2 text-sm">
        <li>
          <Link to="/advocates" className="hover:text-amber-400 transition-colors">
            Find Verified Advocates
          </Link>
        </li>
        <li>
          <Link to="/legal-help" className="hover:text-amber-400 transition-colors">
            Get Legal Help
          </Link>
        </li>
        <li>
          <Link to="/advocate/register" className="text-amber-400 hover:underline flex items-center gap-1 font-semibold">
            Advocate Registration <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </li>
        <li>
          <Link to="/login" className="hover:text-amber-400 transition-colors">
            Advocate Chamber Login
          </Link>
        </li>
      </ul>
    </div>

    <div className="space-y-3">
      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
        Institutional
      </h4>
      <ul className="space-y-2 text-sm">
        <li>
          <Link to="/founder" className="text-amber-400 hover:underline font-semibold">
            Founder Story & Vision
          </Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-amber-400 transition-colors">
            About LegalGuruji
          </Link>
        </li>
        <li>
          <Link to="/contact" className="hover:text-amber-400 transition-colors">
            Contact Helpdesk
          </Link>
        </li>
        <li>
          <Link to="/login" className="hover:text-amber-400 transition-colors">
            Account Sign In
          </Link>
        </li>
      </ul>
    </div>
  </>
);

export const FooterDisclaimer = () => (
  <div className="mt-12 pt-8 border-t border-slate-900 bg-slate-900/50 p-6 rounded-2xl border border-slate-800/80">
    <div className="flex items-start space-x-3">
      <ShieldCheck className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
      <div className="space-y-1">
        <h5 className="text-xs font-bold uppercase tracking-wider text-slate-300">
          Statutory Regulatory Notice & Disclaimer (Bar Council of India)
        </h5>
        <p className="text-xs text-slate-400 leading-relaxed">
          As per the rules of the Bar Council of India, advocates are prohibited from soliciting work or advertising in any manner.
          LegalGuruji is an educational and legal knowledge platform designed to provide freely accessible statutory information and enable citizens to contact independent verified advocates.
          The legal content, bare act sections, and articles on this platform do not constitute formal legal advice.
        </p>
      </div>
    </div>
  </div>
);
