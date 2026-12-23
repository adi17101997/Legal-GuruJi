import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight } from 'lucide-react';
import Button from '../common/Button';

const TABS = [
  { label: 'All Acts', key: 'ALL' },
  { label: 'Constitution', key: 'CONSTITUTION' },
  { label: 'Criminal (BNS)', key: 'CRIMINAL' },
  { label: 'Environment', key: 'ENVIRONMENT' },
  { label: 'Commercial & Civil', key: 'COMMERCIAL' },
];

const StatutoryExplorer = ({ laws }) => {
  const [activeTab, setActiveTab] = useState('ALL');

  const filteredLaws = laws.filter((law) => {
    if (activeTab === 'CONSTITUTION') return law.law_type === 'CONSTITUTION' || law.short_name?.includes('Constitution');
    if (activeTab === 'CRIMINAL') return law.short_name?.includes('BNS') || law.short_name?.includes('BNSS') || law.short_name?.includes('BSA');
    if (activeTab === 'ENVIRONMENT') return law.short_name?.includes('Environment') || law.short_name?.includes('NGT');
    if (activeTab === 'COMMERCIAL') return law.short_name?.includes('CPC') || law.short_name?.includes('Contract') || law.short_name?.includes('NI') || law.short_name?.includes('CPA') || law.short_name?.includes('Companies');
    return true;
  });

  return (
    <section className="py-16 border-b border-slate-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col items-start gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">Statutory Reading Engine</span>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-white font-serif">Major Indian Statutes &amp; Bare Acts</h2>
            <p className="mt-2 text-slate-400 text-sm">Explore laws structured by Parts, Chapters, Sections, and Articles with plain-English layman explanations.</p>
          </div>
          <div className="inline-flex flex-nowrap items-center gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-xl text-xs max-w-full overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap shrink-0 ${
                  activeTab === tab.key ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredLaws.map((law) => (
            <Link
              key={law.id}
              to={`/laws/${law.id}`}
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between group shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 truncate max-w-[76%]">
                    {law.short_name || `Act of ${law.year}`}
                  </span>
                  <span className="text-xs font-mono text-slate-400 shrink-0">{law.year}</span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2 font-serif">{law.title}</h3>
                <p className="mt-2 text-xs text-slate-400 line-clamp-3 leading-relaxed">{law.description}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-2 text-xs text-slate-400">
                <span className="font-mono text-amber-400/90 truncate">{law.act_number || 'Central Act'}</span>
                <span className="text-amber-400 group-hover:translate-x-1 transition-transform flex items-center font-semibold whitespace-nowrap shrink-0">
                  Read Act <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center pt-4">
          <Link to="/laws">
            <Button variant="outline" size="md" className="border-slate-800 hover:border-amber-500 text-slate-300 hover:text-white">
              View All {laws.length || 20} Statutory Acts in Library <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default StatutoryExplorer;
