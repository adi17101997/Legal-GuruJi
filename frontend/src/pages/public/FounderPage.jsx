import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  Scale,
  BookOpen,
  Mail,
  Award,
  Heart,
  ShieldCheck,
  Building,
  Landmark,
  FileText,
  Sparkles,
  ArrowRight,
  GraduationCap,
  Gavel,
  CheckCircle2,
  Linkedin,
  ExternalLink
} from 'lucide-react';
import { fetchFounderRequest } from '../../store/slices/founderSlice';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

const FounderPage = () => {
  const dispatch = useDispatch();
  const { founder, loading } = useSelector((state) => state.founder);

  useEffect(() => {
    dispatch(fetchFounderRequest());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-poppins selection:bg-amber-500 selection:text-slate-950 py-10 sm:py-16 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12 sm:space-y-16 md:space-y-20">

        {/* ========================================================================= */}
        {/* 1. HERO HEADER WITH PROPER TYPOGRAPHY & SPACING */}
        {/* ========================================================================= */}
        <div className="text-center max-w-4xl mx-auto space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-semibold uppercase tracking-wider shadow-inner">
            <Landmark className="w-4 h-4 text-amber-400" />
            <span>Leadership, Institutional Patronage & Vision</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.2] font-serif">
            The Leadership Behind <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent">
              LegalGuruji
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal">
            Guided by decades of distinguished statutory service with the Government of India and powered by modern software engineering to make Indian legal knowledge freely accessible to every citizen.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* 2. DUAL LEADERSHIP SPOTLIGHT (OWNER & FOUNDER) */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">

          {/* CARD 1: INSTITUTIONAL PATRON & OWNER — VIJYA KASHYAP */}
          <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-slate-900/90 border border-amber-500/30 shadow-2xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between hover:border-amber-500/60 transition-all duration-300">
            <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              {/* Header Badges */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase tracking-wide">
                  Institutional Patron & Owner
                </span>
                <span className="text-xs text-amber-400/90 font-mono font-bold flex items-center gap-1.5">
                  <Building className="w-4 h-4 text-amber-400" /> Legal Head - TCS, Ex MoEFCC, Govt. of India
                </span>
              </div>

              {/* Leader Avatar & Titles */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-tr from-amber-600 via-amber-500 to-amber-300 flex items-center justify-center text-slate-950 font-serif text-3xl sm:text-4xl font-black shrink-0 shadow-2xl overflow-hidden border-2 border-amber-300/60">
                  {founder?.owner_image_url ? (
                    <img
                      src={founder.owner_image_url}
                      alt={founder?.owner_name || 'Vijya Kashyap'}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>VK</span>
                  )}
                </div>

                <div className="space-y-2 text-center sm:text-left">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif tracking-tight">
                    {founder?.owner_name || 'Vijya Kashyap'}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-amber-400 leading-snug">
                    {founder?.owner_title || 'Ex Law Officer, Ministry of Environment, Forest and Climate Change (MoEFCC)'}
                  </p>
                  <p className="text-xs text-slate-400 font-medium">
                    Government of India &bull; Statutory Jurisprudence Patron
                  </p>
                </div>
              </div>

              {/* Bio Block */}
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-950/80 border border-slate-800 text-slate-300 text-xs sm:text-sm italic leading-relaxed md:leading-loose">
                <p>
                  &ldquo;{founder?.owner_bio ||
                    'Vijya Kashyap is an esteemed former Law Officer with the Ministry of Environment, Forest and Climate Change (MoEFCC), Government of India. With decades of distinguished legal service in statutory drafting, administrative jurisprudence, and environmental regulation, she serves as the institutional patron and owner of LegalGuruji.'}&rdquo;
                </p>
              </div>
              {/* Key Jurisprudence Pillars */}
              <div className="space-y-2 pt-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Statutory drafting & compliance oversight</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Advancing environmental law & NGT jurisprudence</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Upholding Bar Council of India ethical standards</span>
                </div>
              </div>
            </div>

            {/* Footer Contact Info */}
            <div className="mt-8 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
              {/* <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400" />
                <span className="font-mono text-slate-300">{founder?.owner_email || 'owner@legalguruji.in'}</span>
              </div> */}
              <a
                href={founder?.owner_linkedin_url || 'https://www.linkedin.com/in/vijya-kashyap-11598118b/'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/30 font-bold hover:bg-amber-500 hover:text-slate-950 transition-colors cursor-pointer"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>View LinkedIn</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* CARD 2: FOUNDER & SOFTWARE ARCHITECT — ADITYA AKASH KASHYAP */}
          <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-sky-500/50 shadow-2xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between transition-all duration-300">
            <div className="absolute top-0 right-0 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              {/* Header Badges */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-500/40 uppercase tracking-wide">
                  Founder & Software Architect
                </span>
                <span className="text-xs text-sky-400 font-mono font-bold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-sky-400" /> Technology for Justice
                </span>
              </div>

              {/* Leader Avatar & Titles */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-tr from-sky-600 via-indigo-500 to-amber-400 flex items-center justify-center text-slate-950 font-serif text-3xl sm:text-4xl font-black shrink-0 shadow-2xl overflow-hidden border-2 border-sky-400/50">
                  <img
                    src={founder?.image_url || '/founder-aditya.jpg'}
                    alt={founder?.name || 'Aditya Akash Kashyap'}
                    className="w-full h-full object-cover scale-[1.4] origin-[50%_26%]"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/founder-aditya.jpg';
                    }}
                  />
                </div>

                <div className="space-y-2 text-center sm:text-left">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif tracking-tight">
                    {founder?.name || 'Aditya Akash Kashyap'}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-sky-400 leading-snug">
                    {founder?.title || 'Founder & Software Engineer'}
                  </p>
                  <p className="text-xs text-slate-400 font-medium">
                    Software Engineer & Civic Legal Technologist
                  </p>
                </div>
              </div>

              {/* Short Bio Blockquote */}
              <div className="p-5 sm:p-6 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-slate-200 text-xs sm:text-sm italic leading-relaxed md:leading-loose">
                &ldquo;{founder?.bio_short || 'Aditya Akash Kashyap is a software engineer who wishes to serve society by making legal knowledge easier to understand and freely accessible to everyone.'}&rdquo;
              </div>

              {/* Technical Contributions */}
              <div className="space-y-2 pt-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Open-access statutory decoding engine</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Real-time advocate chamber & case management</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Zero-cost citizen legal assistance pipelines</span>
                </div>
              </div>
            </div>

            {/* Footer Contact Info */}
            <div className="mt-8 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
              <a
                href={founder?.linkedin_url || 'https://www.linkedin.com/in/aditya-akash-kashyap-589388345'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/15 text-sky-300 border border-sky-500/30 font-bold hover:bg-sky-500 hover:text-slate-950 transition-colors cursor-pointer"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>View LinkedIn</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. THE GENESIS & PLATFORM STORY */}
        {/* ========================================================================= */}
        <div className="p-8 sm:p-10 md:p-12 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center gap-3 text-amber-400">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-white">
                The Genesis of LegalGuruji
              </h3>
              <p className="text-xs text-slate-400">Democratizing Indian jurisprudence through technology</p>
            </div>
          </div>

          <div className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed md:leading-loose space-y-4">
            <p>
              {founder?.story ||
                'Recognizing the immense procedural opacity and informational barriers everyday Indian citizens face when encountering legal issues, software engineer Aditya Akash Kashyap conceptualized LegalGuruji. Under the institutional guidance of senior legal officers like Vijya Kashyap (Ex Law Officer, MoEFCC), the platform was created to democratize legal awareness through technology, plain-language statutory explanations, and transparent access to verified advocates.'}
            </p>
            <p>
              By translating complex legal jargon into understandable layman insights with real-world examples, LegalGuruji ensures that every Indian citizen—regardless of background—can understand their constitutional protections, statutory duties, and direct legal recourse.
            </p>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. MISSION, VISION & PHILOSOPHY PILLARS */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Vision */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4 flex flex-col justify-between shadow-lg">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shadow-inner">
                <Scale className="w-6 h-6" />
              </div>
              <h4 className="text-lg sm:text-xl font-bold text-white font-serif">The Vision</h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {founder?.vision ||
                  'To empower every citizen with clear, accessible, and structured legal knowledge so that the rule of law serves as an accessible shield for all.'}
              </p>
            </div>
            <div className="pt-3 border-t border-slate-800 text-[11px] font-mono text-amber-400 font-semibold">
              Rule of Law for All
            </div>
          </div>

          {/* Mission */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4 flex flex-col justify-between shadow-lg">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center shadow-inner">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="text-lg sm:text-xl font-bold text-white font-serif">The Mission</h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                {founder?.mission ||
                  '1. Provide free open-access statutory laws and plain-language layman explanations.\n2. Enable citizens to discover and contact verified advocates directly.\n3. Uphold strict Bar Council of India standards.'}
              </p>
            </div>
            <div className="pt-3 border-t border-slate-800 text-[11px] font-mono text-sky-400 font-semibold">
              Open Access & Verified Advocacy
            </div>
          </div>

          {/* Philosophy */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4 flex flex-col justify-between shadow-lg">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shadow-inner">
                <Heart className="w-6 h-6" />
              </div>
              <h4 className="text-lg sm:text-xl font-bold text-white font-serif">The Philosophy</h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {founder?.philosophy ||
                  'Knowledge of the law is a fundamental public good. When people understand their statutory rights and procedures, justice becomes tangible and accessible.'}
              </p>
            </div>
            <div className="pt-3 border-t border-slate-800 text-[11px] font-mono text-emerald-400 font-semibold">
              Justice as a Public Good
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 5. CALL TO ACTION BANNER */}
        {/* ========================================================================= */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/40 border border-slate-800 text-center space-y-5 shadow-2xl">
          <h3 className="text-2xl sm:text-3xl font-bold text-white font-serif tracking-tight">
            Explore Free Indian Statutory Knowledge
          </h3>
          <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Browse Bare Acts, the Constitution of India, the new Bharatiya Nyaya Sanhita, Environmental Protection laws, and plain-language decoded sections.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link to="/laws">
              <Button variant="primary" size="lg" className="shadow-lg shadow-amber-500/20 font-bold">
                Browse Statutory Acts <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/advocates">
              <Button variant="outline" size="lg" className="border-slate-700 hover:border-amber-500 font-bold">
                Find Verified Advocates
              </Button>
            </Link>
          </div>
        </div>

      </div >
    </div >
  );
};

export default FounderPage;
