import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Badge from '../common/Badge';
import BrandName from '../common/BrandName';

const LeadershipSpotlight = ({ founder }) => (
  <section className="py-20 bg-slate-950 border-b border-slate-850">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">Leadership &amp; Patronage</span>
        <h2 className="text-3xl font-bold tracking-tight text-white font-serif">The Visionaries Behind <BrandName /></h2>
        <p className="text-xs text-slate-400">Guided by statutory environmental jurisprudence and engineered for open-access citizen justice.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-8 rounded-3xl bg-slate-900 border border-amber-500/30 shadow-2xl relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-4 relative z-10">
            <div className="flex items-center justify-between">
              <Badge variant="warning">Institutional Patron &amp; Owner</Badge>
              <span className="text-xs text-amber-400 font-mono font-bold">Ex MoEFCC</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-600 via-amber-500 to-amber-300 flex items-center justify-center text-slate-950 font-serif text-2xl font-black shrink-0 shadow-lg border border-amber-300/40">
                {founder?.owner_image_url ? (
                  <img src={founder.owner_image_url} alt={founder.owner_name} className="w-full h-full object-cover rounded-2xl" />
                ) : (
                  <span>VK</span>
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white font-serif">{founder?.owner_name || 'Vijya Kashyap'}</h3>
                <p className="text-xs font-semibold text-amber-400">{founder?.owner_title || 'Ex Law Officer, Ministry of Environment, Forest and Climate Change (MoEFCC)'}</p>
                <p className="text-[11px] text-slate-400">Government of India</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed italic bg-slate-950/60 p-4 rounded-xl border border-slate-800">
              &ldquo;Vijya Kashyap brings decades of distinguished statutory legal service with the Ministry of Environment, Forest and Climate Change, guiding LegalGuruji&apos;s statutory literacy initiatives.&rdquo;
            </p>
          </div>
          <div className="mt-6 pt-3 border-t border-slate-800/80">
            <Link to="/founder" className="text-xs text-amber-400 font-semibold hover:underline flex items-center">
              Read Credentials &amp; Profile <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
            </Link>
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-slate-700 shadow-2xl relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-4 relative z-10">
            <div className="flex items-center justify-between">
              <Badge variant="default">Founder &amp; Software Architect</Badge>
              <span className="text-xs text-sky-400 font-mono font-bold">Tech for Justice</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-sky-600 to-amber-400 flex items-center justify-center text-slate-950 font-serif text-2xl font-black shrink-0 shadow-lg border border-sky-400/40 overflow-hidden">
                <img
                  src={founder?.image_url || '/founder-aditya.jpg'}
                  alt={founder?.name || 'Aditya Akash Kashyap'}
                  className="w-full h-full object-cover scale-[1.8] origin-[50%_30%]"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/founder-aditya.jpg';
                  }}
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white font-serif">{founder?.name || 'Aditya Akash Kashyap'}</h3>
                <p className="text-xs font-semibold text-sky-400">{founder?.title || 'Founder & Software Engineer'}</p>
                <p className="text-[11px] text-slate-400">Software Engineer &amp; Legal Technologist</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed italic bg-amber-500/10 p-4 rounded-xl border border-amber-500/20">
              &ldquo;{founder?.bio_short || 'Aditya Akash Kashyap is a software engineer who wishes to serve society by making legal knowledge easier to understand and freely accessible to everyone.'}&rdquo;
            </p>
          </div>
          <div className="mt-6 pt-3 border-t border-slate-800/80">
            <Link to="/founder" className="text-xs text-amber-400 font-semibold hover:underline flex items-center">
              Read Origin Story &amp; Mission <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default LeadershipSpotlight;
