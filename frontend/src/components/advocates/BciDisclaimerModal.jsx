import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import Button from '../common/Button';

const BciDisclaimerModal = ({ onAccept }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-4">
    <div className="max-w-lg w-full rounded-3xl bg-slate-900 border border-amber-500/40 p-8 shadow-2xl space-y-5 text-slate-100">
      <div className="flex items-center gap-3 text-amber-400">
        <ShieldCheck className="w-7 h-7 shrink-0" />
        <h2 className="text-xl font-bold font-serif">Bar Council of India (Rule 36) Disclaimer</h2>
      </div>
      <p className="text-sm text-slate-300 leading-relaxed">
        Under the rules of the Bar Council of India, advocates are prohibited from soliciting work or advertising. By proceeding to this directory, you acknowledge that:
      </p>
      <ul className="text-xs text-slate-400 space-y-2 list-disc pl-5">
        <li>You are voluntarily seeking informational profiles of independent registered advocates.</li>
        <li>There has been no advertisement, personal communication, solicitation, or inducement by LegalGuruji or any advocate.</li>
        <li>Statutory information on this platform is for legal awareness and does not create an advocate-client relationship.</li>
      </ul>
      <div className="flex justify-end gap-3 pt-2">
        <Link to="/laws">
          <Button variant="secondary" size="sm">Back to Laws</Button>
        </Link>
        <Button variant="primary" size="sm" onClick={onAccept}>
          I Understand &amp; Proceed
        </Button>
      </div>
    </div>
  </div>
);

export default BciDisclaimerModal;
