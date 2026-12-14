import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import Button from '../common/Button';
import Card from '../common/Card';

const AdvocatesSpotlight = ({ advocates }) => (
  <section className="py-16 bg-slate-900/40 border-b border-slate-850">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">Verified Advocates Panel</span>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-white font-serif">Team&apos;s Lawyers List &amp; Chambers</h2>
          <p className="mt-2 text-slate-400 text-sm">Discover registered advocates across High Courts with verified Bar Council credentials.</p>
        </div>
        <Link to="/advocates">
          <Button variant="primary" size="sm">View All Advocates <ArrowRight className="w-4 h-4 ml-1" /></Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {advocates.map((adv) => (
          <Card key={adv.id} className="p-6 bg-slate-900 border-slate-800 hover:border-amber-500/40 flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center text-slate-950 font-bold text-lg shadow-md">
                  {adv.user?.full_name?.charAt(0) || 'A'}
                </div>
                <div className="min-w-0">
                  <h4 className="text-base font-bold text-white line-clamp-1">{adv.user?.full_name}</h4>
                  <p className="text-xs text-amber-400 font-mono">{adv.experience_years} Yrs Standing</p>
                  <span className="inline-block mt-0.5 text-[10px] font-mono text-slate-400">{adv.state_bar_council}</span>
                </div>
              </div>
              <div className="space-y-2 text-xs text-slate-400">
                <p className="line-clamp-2 leading-relaxed">{adv.bio}</p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {adv.practice_areas?.slice(0, 2).map((pa, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300 font-medium">{pa}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400 flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-amber-400" /> {adv.city}</span>
              <Link to={`/advocates/${adv.id}`} className="text-amber-400 font-bold hover:underline">View Profile →</Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default AdvocatesSpotlight;
