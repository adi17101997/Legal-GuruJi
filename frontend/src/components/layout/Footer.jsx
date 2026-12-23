import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, Mail, MapPin, Heart } from 'lucide-react';
import { FooterLinkColumns, FooterDisclaimer } from './FooterLinks';
import BrandName from '../common/BrandName';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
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

          <FooterLinkColumns />
        </div>

        <FooterDisclaimer />

        <div className="mt-8 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>&copy; {new Date().getFullYear()} <BrandName />. All rights reserved.</p>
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
