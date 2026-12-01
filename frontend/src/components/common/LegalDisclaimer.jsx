import React from 'react';
import { AlertCircle, ShieldCheck } from 'lucide-react';

const LegalDisclaimer = ({ variant = 'banner', className = '' }) => {
  if (variant === 'compact') {
    return (
      <div className={`p-3 bg-amber-50/80 border border-amber-200 rounded-lg text-xs text-amber-900 flex items-start gap-2 ${className}`}>
        <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold">Legal Notice:</span> Information provided on this portal is for general legal educational awareness and does not constitute formal advocate-client relationship or personalized legal advice.
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-navy-900 text-slate-300 p-6 rounded-2xl border border-navy-700 shadow-xl ${className}`}>
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center flex-shrink-0 border border-gold-500/30">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-base font-semibold text-white mb-1 flex items-center gap-2">
            Statutory Legal Disclaimer & Ethical Compliance
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            LegalGuruji is a technology-enabled legal facilitation and educational platform. In strict compliance with the Advocates Act, 1961 and the Bar Council of India Rules, LegalGuruji does not solicit work, advertise legal services, or guarantee legal outcomes or court victories. Content published under our learning sections represents general statutory literacy and should not be construed as verified individual legal counsel.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LegalDisclaimer;
