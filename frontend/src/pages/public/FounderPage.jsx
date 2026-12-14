import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { BookOpen, Landmark, ArrowRight } from 'lucide-react';
import { fetchFounderRequest } from '../../store/slices/founderSlice';
import Button from '../../components/common/Button';
import FounderLeaderCards from '../../components/founder/FounderLeaderCards';
import FounderPillars from '../../components/founder/FounderPillars';

const FounderPage = () => {
  const dispatch = useDispatch();
  const { founder } = useSelector((state) => state.founder);

  useEffect(() => {
    dispatch(fetchFounderRequest());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-poppins selection:bg-amber-500 selection:text-slate-950 py-10 sm:py-16 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12 sm:space-y-16 md:space-y-20">
        <div className="text-center max-w-4xl mx-auto space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-semibold uppercase tracking-wider shadow-inner">
            <Landmark className="w-4 h-4 text-amber-400" />
            <span>Leadership, Institutional Patronage &amp; Vision</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.2] font-serif">
            The Leadership Behind <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent">LegalGuruji</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Guided by decades of distinguished statutory service with the Government of India and powered by modern software engineering to make Indian legal knowledge freely accessible to every citizen.
          </p>
        </div>

        <FounderLeaderCards founder={founder} />

        <div className="p-8 sm:p-10 md:p-12 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center gap-3 text-amber-400">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center"><BookOpen className="w-5 h-5" /></div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-white">The Genesis of LegalGuruji</h3>
              <p className="text-xs text-slate-400">Democratizing Indian jurisprudence through technology</p>
            </div>
          </div>
          <div className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed md:leading-loose space-y-4">
            <p>{founder?.story || 'Recognizing the immense procedural opacity and informational barriers everyday Indian citizens face when encountering legal issues, software engineer Aditya Akash Kashyap conceptualized LegalGuruji under the institutional guidance of senior legal officers like Vijya Kashyap (Ex Law Officer, MoEFCC).'}</p>
            <p>By translating complex legal jargon into understandable layman insights with real-world examples, LegalGuruji ensures that every Indian citizen can understand their constitutional protections, statutory duties, and direct legal recourse.</p>
          </div>
        </div>

        <FounderPillars founder={founder} />

        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/40 border border-slate-800 text-center space-y-5 shadow-2xl">
          <h3 className="text-2xl sm:text-3xl font-bold text-white font-serif tracking-tight">Explore Free Indian Statutory Knowledge</h3>
          <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Browse Bare Acts, the Constitution of India, the new Bharatiya Nyaya Sanhita, Environmental Protection laws, and plain-language decoded sections.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link to="/laws"><Button variant="primary" size="lg" className="shadow-lg shadow-amber-500/20 font-bold">Browse Statutory Acts <ArrowRight className="w-4 h-4 ml-2" /></Button></Link>
            <Link to="/advocates"><Button variant="outline" size="lg" className="border-slate-700 hover:border-amber-500 font-bold">Find Verified Advocates</Button></Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FounderPage;
