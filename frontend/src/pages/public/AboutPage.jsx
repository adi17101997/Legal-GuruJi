import React from 'react';
import { Scale, ShieldCheck, Award, Users, BookOpen, CheckCircle2 } from 'lucide-react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import BrandName from '../../components/common/BrandName';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans py-12">
      {/* Header */}
      <section className="text-white py-12 border-b border-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <Badge variant="warning" size="sm">
            Institutional Overview
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif">
            About <BrandName />
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
            An Indian legal knowledge and legal assistance platform created to make statutory laws easier to understand and freely accessible to everyone.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        {/* Core Mission */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto">
              <Scale className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">Free Legal Knowledge</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Consolidated statutory bare acts, chapters, and plain-English section breakdowns without paywalls or subscriptions.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">Self-Registered Advocates</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Practicing advocates self-register with verified State Bar Council enrollment credentials across Indian High Courts.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">Ethical Standards</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Strict compliance with the Advocates Act 1961 and Bar Council of India standards, without solicitation or false result claims.
            </p>
          </div>
        </div>

        {/* Bar Council Compliance Statement */}
        <section id="compliance" className="space-y-4 p-8 rounded-3xl bg-slate-900 border border-slate-800">
          <h2 className="text-xl font-bold text-white font-serif border-b border-slate-800 pb-3">
            Bar Council of India Compliance & Ethical Declaration
          </h2>
          <div className="text-xs sm:text-sm text-slate-300 leading-relaxed space-y-3">
            <p>
              As per the rules of the Bar Council of India, advocates in India are prohibited from advertising or soliciting work in any manner. By accessing LegalGuruji, the user acknowledges and confirms that:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-xs sm:text-sm text-slate-400">
              <li>There has been no advertisement, personal communication, solicitation, invitation, or inducement of any sort whatsoever from LegalGuruji or its registered advocates.</li>
              <li>The user wishes to gain information about statutory laws, bare act sections, and advocate directory for their own knowledge and personal use.</li>
              <li>The educational information provided on this platform does not constitute formal legal advice.</li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AboutPage;
