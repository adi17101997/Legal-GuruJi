import React, { useState } from 'react';
import { Building, Linkedin, ExternalLink, Sparkles, Info } from 'lucide-react';
import LeaderDetailsModal from './LeaderDetailsModal';

const ADITYA_HEADLINE =
  'SDE | Ex-Intern @ National Informatics Centre (NIC) | Full-Stack Developer | Filmmaker, Certified Editor & Theatre Artist | Visual Storyteller';

const FounderLeaderCards = ({ founder }) => {
  const [selectedLeader, setSelectedLeader] = useState(null);

  const owner = {
    accent: 'amber',
    badge: 'Institutional Patron & Owner',
    tagIcon: Building,
    tagText: 'Legal Head - TCS, Ex MoEFCC, Govt. of India',
    initials: 'VK',
    imageUrl: founder?.owner_image_url || '',
    name: founder?.owner_name || 'Vijya Kashyap',
    title: founder?.owner_title || 'Ex Law Officer, Ministry of Environment, Forest and Climate Change (MoEFCC)',
    headline: 'Government of India • Statutory Jurisprudence Patron',
    bio: founder?.owner_bio || 'Vijya Kashyap is an esteemed former Law Officer with the Ministry of Environment, Forest and Climate Change (MoEFCC), Government of India, serving as the institutional patron and owner of LegalGuruji.',
    highlights: [
      'Statutory drafting & compliance oversight',
      'Advancing environmental law & NGT jurisprudence',
      'Upholding Bar Council of India ethical standards',
    ],
    linkedinUrl: founder?.owner_linkedin_url || 'https://www.linkedin.com/in/vijya-kashyap-11598118b/',
  };

  const architect = {
    accent: 'sky',
    badge: 'Founder & Software Architect',
    tagIcon: Sparkles,
    tagText: 'Technology for Justice',
    initials: 'AK',
    imageUrl: founder?.image_url || '/founder-aditya.jpg',
    imageClassName: 'w-full h-full object-cover scale-[1.4] origin-[50%_26%]',
    onImageError: (e) => { e.target.onerror = null; e.target.src = '/founder-aditya.jpg'; },
    name: founder?.name || 'Aditya Akash Kashyap',
    title: founder?.title || 'Founder & Software Engineer',
    headline: ADITYA_HEADLINE,
    bio: founder?.bio_short || 'Aditya Akash Kashyap is a software engineer who wishes to serve society by making legal knowledge easier to understand and freely accessible to everyone.',
    highlights: [
      'Open-access statutory decoding engine',
      'Real-time advocate chamber & case management',
      'Zero-cost citizen legal assistance pipelines',
    ],
    linkedinUrl: founder?.linkedin_url || 'https://www.linkedin.com/in/aditya-akash-kashyap-589388345/',
  };

  const leaders = [owner, architect];

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
        {leaders.map((leader) => {
          const isAmber = leader.accent === 'amber';
          const TagIcon = leader.tagIcon;
          return (
            <div
              key={leader.name}
              className={`p-6 sm:p-8 md:p-10 rounded-3xl bg-slate-900/90 border shadow-2xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between transition-all duration-300 ${
                isAmber ? 'border-amber-500/30 hover:border-amber-500/60' : 'border-slate-800 hover:border-sky-500/50'
              }`}
            >
              <div className={`absolute top-0 right-0 w-72 h-72 rounded-full blur-3xl pointer-events-none ${isAmber ? 'bg-amber-500/10' : 'bg-sky-500/10'}`} />
              <div className="space-y-6 relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wide ${
                    isAmber ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                  }`}>
                    {leader.badge}
                  </span>
                  <span className={`text-xs font-mono font-bold flex items-center gap-1.5 ${isAmber ? 'text-amber-400/90' : 'text-sky-400'}`}>
                    <TagIcon className={`w-4 h-4 ${isAmber ? 'text-amber-400' : 'text-sky-400'}`} /> {leader.tagText}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6">
                  <div className={`w-28 h-28 sm:w-32 sm:h-32 rounded-2xl flex items-center justify-center text-slate-950 font-serif text-3xl sm:text-4xl font-black shrink-0 shadow-2xl overflow-hidden border-2 ${
                    isAmber ? 'bg-gradient-to-tr from-amber-600 via-amber-500 to-amber-300 border-amber-300/60' : 'bg-gradient-to-tr from-sky-600 via-indigo-500 to-amber-400 border-sky-400/50'
                  }`}>
                    {leader.imageUrl ? (
                      <img src={leader.imageUrl} alt={leader.name} className={leader.imageClassName || 'w-full h-full object-cover'} onError={leader.onImageError} />
                    ) : (
                      <span>{leader.initials}</span>
                    )}
                  </div>
                  <div className="space-y-2 text-center sm:text-left">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif tracking-tight">{leader.name}</h2>
                    <p className={`text-xs sm:text-sm font-semibold leading-snug ${isAmber ? 'text-amber-400' : 'text-sky-400'}`}>{leader.title}</p>
                    <p className="text-xs text-slate-400 font-medium">{leader.headline}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 relative z-10">
                <a
                  href={leader.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-bold transition-colors cursor-pointer ${
                    isAmber
                      ? 'bg-amber-500/15 text-amber-300 border-amber-500/30 hover:bg-amber-500 hover:text-slate-950'
                      : 'bg-sky-500/15 text-sky-300 border-sky-500/30 hover:bg-sky-500 hover:text-slate-950'
                  }`}
                >
                  <Linkedin className="w-3.5 h-3.5" /><span>View LinkedIn</span><ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedLeader(leader)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border font-bold transition-colors cursor-pointer ${
                    isAmber
                      ? 'border-amber-500/40 text-amber-300 hover:bg-amber-500 hover:text-slate-950'
                      : 'border-sky-500/40 text-sky-300 hover:bg-sky-500 hover:text-slate-950'
                  }`}
                >
                  <Info className="w-3.5 h-3.5" /><span>Details</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <LeaderDetailsModal leader={selectedLeader} onClose={() => setSelectedLeader(null)} />
    </>
  );
};

export default FounderLeaderCards;
