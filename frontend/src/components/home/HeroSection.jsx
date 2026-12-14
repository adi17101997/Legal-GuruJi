import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, HelpCircle } from 'lucide-react';
import Button from '../common/Button';

const HeroSection = () => (
  <section className="relative overflow-hidden pt-12 pb-16 lg:py-20 border-b border-slate-850">
    <div className="absolute inset-0 bg-radial-gradient from-amber-500/10 via-transparent to-transparent pointer-events-none" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
      <div className="max-w-4xl space-y-4">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white font-serif tracking-tight leading-[1.15]">
          Indian Legal Knowledge &amp; <br />
          <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent">
            Advocates Platform
          </span>
        </h1>
        <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
          Explore the Constitution of India (Parts I–XXII), substantive criminal laws (IPC 1860, CrPC 1973), environmental laws, and civil procedures—decoded into plain language and backed by verified independent advocates.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Link to="/laws">
          <Button variant="primary" size="lg" className="shadow-xl font-bold">
            <BookOpen className="w-5 h-5 mr-2" /> Explore Statutory Acts
          </Button>
        </Link>
        <Link to="/advocates">
          <Button variant="primary" size="lg" className="shadow-xl font-bold">
            <Users className="w-5 h-5 mr-2" /> Team&apos;s Lawyers List
          </Button>
        </Link>
        <Link to="/legal-help">
          <Button variant="secondary" size="lg" className="bg-slate-900 hover:bg-slate-850 font-bold border border-slate-800 text-white hover:text-amber-400">
            <HelpCircle className="w-5 h-5 mr-2 text-emerald-400" /> Get Legal Help
          </Button>
        </Link>
      </div>
    </div>
  </section>
);

export default HeroSection;
