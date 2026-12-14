import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
  Scale,
  Search,
  BookOpen,
  Users,
  ShieldCheck,
  Award,
  ChevronRight,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Clock,
  Briefcase,
  Layers,
  MapPin,
  Building,
  GraduationCap,
  Landmark,
  FileText,
  Activity,
  CheckCircle,
  BarChart3,
  TrendingUp,
  SlidersHorizontal,
  Compass
} from 'lucide-react';
import { fetchLawsRequest } from '../../store/slices/lawSlice';
import { fetchAdvocatesRequest } from '../../store/slices/advocateSlice';
import { fetchArticlesRequest } from '../../store/slices/articleSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import { fetchFounderRequest } from '../../store/slices/founderSlice';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

const HomePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('ALL');

  const { laws } = useSelector((state) => state.laws);
  const { advocates } = useSelector((state) => state.advocates);
  const { articles } = useSelector((state) => state.articles);
  const { categories } = useSelector((state) => state.legalCategories);
  const { founder } = useSelector((state) => state.founder);

  useEffect(() => {
    dispatch(fetchLawsRequest({ page: 0, size: 10 }));
    dispatch(fetchAdvocatesRequest({ page: 0, size: 10 }));
    dispatch(fetchArticlesRequest({ page: 0, size: 10 }));
    dispatch(fetchCategoriesRequest({ all: true }));
    dispatch(fetchFounderRequest());
  }, [dispatch]);

  const safeLaws = Array.isArray(laws) ? laws : [];
  const safeAdvocates = Array.isArray(advocates) ? advocates : [];
  const safeArticles = Array.isArray(articles) ? articles : [];
  const safeCategories = Array.isArray(categories) ? categories : [];

  // Filter laws based on selected tab
  const filteredLaws = safeLaws.filter((law) => {
    if (activeTab === 'CONSTITUTION') return law.law_type === 'CONSTITUTION' || law.short_name?.includes('Constitution');
    if (activeTab === 'CRIMINAL') return law.short_name?.includes('BNS') || law.short_name?.includes('BNSS') || law.short_name?.includes('BSA');
    if (activeTab === 'ENVIRONMENT') return law.short_name?.includes('Environment') || law.short_name?.includes('NGT');
    if (activeTab === 'COMMERCIAL') return law.short_name?.includes('CPC') || law.short_name?.includes('Contract') || law.short_name?.includes('NI') || law.short_name?.includes('CPA') || law.short_name?.includes('Companies');
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:py-20 border-b border-slate-850">
        <div className="absolute inset-0 bg-radial-gradient from-amber-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
          {/* Badge */}
          <div className="flex flex-wrap items-center gap-3">
            {/* <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <Landmark className="w-3.5 h-3.5" />
              <span>Institutional Patron: Vijya Kashyap (Ex MoEFCC)</span>
            </div> */}
            {/* <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-mono">
              <span>BNS 2023 &bull; BNSS 2023 &bull; BSA 2023 In Force</span>
            </div> */}
          </div>

          {/* Heading */}
          <div className="max-w-4xl space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white font-serif tracking-tight leading-[1.15]">
              Indian Legal Knowledge & <br />
              <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent">
                Advocates Platform
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
              Explore the Constitution of India (Parts I–XXII), substantive criminal laws (IPC 1860, CrPC 1973), environmental laws, and civil procedures—decoded into plain language and backed by verified independent advocates.
            </p>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link to="/laws">
              <Button variant="primary" size="lg" className="shadow-xl font-bold">
                <BookOpen className="w-5 h-5 mr-2" /> Explore Statutory Acts
              </Button>
            </Link>
            <Link to="/advocates">
              <Button variant="primary" size="lg" className="shadow-xl font-bold">
                <Users className="w-5 h-5 mr-2" /> Team's Lawyers List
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

      {/* 2. VIBRANT KPI DASHBOARD (MATCHING USER'S SCREENSHOT AESTHETICS) */}
      <section className="py-10 bg-slate-900/30 border-b border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-850 pb-3">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2 font-serif">
                <BarChart3 className="w-5 h-5 text-amber-400" /> Statutory & Platform Overview
              </h2>
              <p className="text-xs text-slate-400">Real-time statutory database metrics and legal resolution metrics</p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Statute Access: 100% Free
              </span>
              <span className="px-2.5 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Bar Council Verified
              </span>
            </div>
          </div>

          {/* 6 Rich Gradient Cards Inspired by the Reference Screenshot */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {/* Card 1: Vibrant Blue/Cyan - Statutory Acts */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-700 text-white shadow-xl flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-100 font-mono">
                  Statutory Bare Acts
                </span>
                <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <Scale className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-4xl font-black">{safeLaws.length || 20}+</h3>
                <p className="text-xs text-blue-100 mt-1">Central Statutes & Supreme Lex</p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs text-blue-50 font-medium">
                {/* <span>BNS, BNSS, BSA, CPC, EPA</span> */}
                <Link to="/laws" className="underline hover:text-white font-bold">Explore →</Link>
              </div>
            </div>

            {/* Card 2: Vibrant Magenta/Purple - Decoded Sections */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-600 via-fuchsia-600 to-pink-600 text-white shadow-xl flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-100 font-mono">
                  Decoded Sections
                </span>
                <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-4xl font-black">100%</h3>
                <p className="text-xs text-purple-100 mt-1">Plain-Language Layman Explanations</p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs text-purple-50 font-medium">
                <span>With Practical Scenarios & Penalties</span>
                <Link to="/laws" className="underline hover:text-white font-bold">Read →</Link>
              </div>
            </div>

            {/* Card 3: Vibrant Orange/Amber - Team Advocates */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-500 via-orange-600 to-amber-700 text-white shadow-xl flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-100 font-mono">
                  Team's Lawyers List
                </span>
                <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-4xl font-black">{safeAdvocates.length || 4}</h3>
                <p className="text-xs text-amber-100 mt-1">Verified Bar Council Advocates</p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs text-amber-50 font-medium">
                <span>Across High Courts & Tribunals</span>
                <Link to="/advocates" className="underline hover:text-white font-bold">View Directory →</Link>
              </div>
            </div>

            {/* Card 4: Vibrant Teal/Emerald - 26 Law Curriculum Domains */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-800 text-white shadow-xl flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-100 font-mono">
                  Law Learning Domains
                </span>
                <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-4xl font-black">{safeCategories.length || 26}</h3>
                <p className="text-xs text-emerald-100 mt-1">Civil, Criminal, Environment & Constitutional</p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs text-emerald-50 font-medium">
                <span>Curriculum for Law Students</span>
                <Link to="/search" className="underline hover:text-white font-bold">Browse All →</Link>
              </div>
            </div>

            {/* Card 5: Vibrant Crimson/Coral - Citizen Help Desk */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-rose-600 via-red-600 to-orange-700 text-white shadow-xl flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-100 font-mono">
                  Citizen Legal Help
                </span>
                <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-4xl font-black">24/7</h3>
                <p className="text-xs text-rose-100 mt-1">Structured Intake & Consultation Wizard</p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs text-rose-50 font-medium">
                <span>Direct Case Assistance</span>
                <Link to="/legal-help" className="underline hover:text-white font-bold">Start Intake →</Link>
              </div>
            </div>

            {/* Card 6: Deep Navy/Slate - Leadership & Patron */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800 via-slate-900 to-navy-950 text-white shadow-xl border border-slate-700 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-amber-500/10 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                  Governance & Patron
                </span>
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                  <Building className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-xl font-bold font-serif text-white truncate">Vijya Kashyap</h3>
                <p className="text-xs text-amber-300 font-medium mt-0.5">Ex Law Officer, MoEFCC, Govt. of India</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300 font-medium">
                <span>& Founder Aditya Akash Kashyap</span>
                <Link to="/founder" className="text-amber-400 underline font-bold">Profile →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE STATUTORY EXPLORER */}
      <section className="py-16 border-b border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                Statutory Reading Engine
              </span>
              <h2 className="mt-1 text-3xl font-bold tracking-tight text-white font-serif">
                Major Indian Statutes & Bare Acts
              </h2>
              <p className="mt-2 text-slate-400 text-sm">
                Explore laws structured by Parts, Chapters, Sections, and Articles with plain-English layman explanations.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-xl text-xs">
              {[
                { label: 'All Acts', key: 'ALL' },
                { label: 'Constitution', key: 'CONSTITUTION' },
                { label: 'Criminal (BNS)', key: 'CRIMINAL' },
                { label: 'Environment', key: 'ENVIRONMENT' },
                { label: 'Commercial & Civil', key: 'COMMERCIAL' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${activeTab === tab.key
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Laws Grid */}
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
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2 font-serif">
                    {law.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400 line-clamp-3 leading-relaxed">
                    {law.description}
                  </p>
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
                View All {safeLaws.length || 20} Statutory Acts in Library <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. TEAM'S LAWYERS LIST SPOTLIGHT */}
      <section className="py-16 bg-slate-900/40 border-b border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                Verified Advocates Panel
              </span>
              <h2 className="mt-1 text-3xl font-bold tracking-tight text-white font-serif">
                Team's Lawyers List & Chambers
              </h2>
              <p className="mt-2 text-slate-400 text-sm">
                Discover registered advocates across High Courts with verified Bar Council credentials.
              </p>
            </div>
            <Link to="/advocates">
              <Button variant="primary" size="sm">
                View All Advocates <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {safeAdvocates.map((adv) => (
              <Card key={adv.id} className="p-6 bg-slate-900 border-slate-800 hover:border-amber-500/40 flex flex-col justify-between shadow-lg">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center text-slate-950 font-bold text-lg shadow-md">
                      {adv.user?.full_name?.charAt(0) || 'A'}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-base font-bold text-white line-clamp-1">{adv.user?.full_name}</h4>
                      <p className="text-xs text-amber-400 font-mono">{adv.experience_years} Yrs Standing</p>
                      <span className="inline-block mt-0.5 text-[10px] font-mono text-slate-400">
                        {adv.state_bar_council}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-slate-400">
                    <p className="line-clamp-2 leading-relaxed">{adv.bio}</p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {adv.practice_areas?.slice(0, 2).map((pa, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300 font-medium">
                          {pa}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" /> {adv.city}
                  </span>
                  <Link to={`/advocates/${adv.id}`} className="text-amber-400 font-bold hover:underline">
                    View Profile →
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LEADERSHIP & PATRONAGE SPOTLIGHT */}
      <section className="py-20 bg-slate-950 border-b border-slate-850">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
              Leadership & Patronage
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white font-serif">
              The Visionaries Behind LegalGuruji
            </h2>
            <p className="text-xs text-slate-400">
              Guided by statutory environmental jurisprudence and engineered for open-access citizen justice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Owner: Vijya Kashyap */}
            <div className="p-8 rounded-3xl bg-slate-900 border border-amber-500/30 shadow-2xl relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <Badge variant="warning">Institutional Patron & Owner</Badge>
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
                    <h3 className="text-xl font-bold text-white font-serif">
                      {founder?.owner_name || 'Vijya Kashyap'}
                    </h3>
                    <p className="text-xs font-semibold text-amber-400">
                      {founder?.owner_title || 'Ex Law Officer, Ministry of Environment, Forest and Climate Change (MoEFCC)'}
                    </p>
                    <p className="text-[11px] text-slate-400">Government of India</p>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed italic bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                  &ldquo;Vijya Kashyap brings decades of distinguished statutory legal service with the Ministry of Environment, Forest and Climate Change, guiding LegalGuruji’s statutory literacy initiatives.&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <Link to="/founder" className="text-xs text-amber-400 font-semibold hover:underline flex items-center">
                  Read Credentials & Profile <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                </Link>
              </div>
            </div>

            {/* Founder: Aditya Akash Kashyap */}
            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-slate-700 shadow-2xl relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <Badge variant="default">Founder & Software Architect</Badge>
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
                    <h3 className="text-xl font-bold text-white font-serif">
                      {founder?.name || 'Aditya Akash Kashyap'}
                    </h3>
                    <p className="text-xs font-semibold text-sky-400">
                      {founder?.title || 'Founder & Software Engineer'}
                    </p>
                    <p className="text-[11px] text-slate-400">Software Engineer & Legal Technologist</p>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed italic bg-amber-500/10 p-4 rounded-xl border border-amber-500/20">
                  &ldquo;{founder?.bio_short || 'Aditya Akash Kashyap is a software engineer who wishes to serve society by making legal knowledge easier to understand and freely accessible to everyone.'}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <Link to="/founder" className="text-xs text-amber-400 font-semibold hover:underline flex items-center">
                  Read Origin Story & Mission <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. STATUTORY DISCLAIMER */}
      <section className="py-8 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
              General Legal Knowledge vs. Formal Representation
            </p>
            <p className="text-xs text-slate-400 max-w-4xl mx-auto leading-relaxed">
              LegalGuruji is an Indian legal knowledge and legal assistance platform created to make legal knowledge easier for ordinary people to understand and access. The statutory information and articles provided do not constitute formal legal advice. For personalized assistance, users may connect with registered independent advocates.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
