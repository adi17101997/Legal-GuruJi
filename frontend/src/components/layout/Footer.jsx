import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, ShieldCheck, Mail, MapPin, Heart, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400">
      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/20">
                <Scale className="w-5 h-5 text-slate-950 font-bold" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white font-serif">
                Legal<span className="text-amber-400">Guruji</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              An Indian legal knowledge and legal assistance platform created to make statutory laws easier to understand and freely accessible to everyone.
            </p>
            <div className="pt-2 flex items-center space-x-2 text-xs text-slate-400">
              <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Dedicated to the Citizens of the Republic of India</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-slate-400">
              <Mail className="w-4 h-4 text-amber-500 shrink-0" />
              <span>contact@legalguruji.in &bull; founder@legalguruji.in</span>
            </div>
          </div>

          {/* Legal Knowledge */}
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

          {/* Advocates & Assistance */}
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

          {/* Platform & Founder */}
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
        </div>

        {/* Mandatory Bar Council Compliance Disclaimer Notice */}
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

        {/* Bottom copyright */}
        <div className="mt-8 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>&copy; {new Date().getFullYear()} LegalGuruji. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Conceptualized with <Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> by{' '}
            <a
              href="https://www.linkedin.com/in/aditya-akash-kashyap-589388345"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-amber-400 font-semibold underline"
            >
              Aditya Kashyap
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
