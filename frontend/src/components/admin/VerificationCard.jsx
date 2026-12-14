import React from 'react';
import { Check, X, FileText, Download } from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';

const VerificationCard = ({ v, remark, onRemarkChange, onReview }) => (
  <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-2xl space-y-4">
    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {v.lawyer?.user?.full_name}
          </h3>
          <Badge
            variant={v.status === 'VERIFIED' ? 'success' : v.status === 'PENDING' ? 'gold' : 'danger'}
            size="xs"
          >
            {v.status}
          </Badge>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Email: <strong>{v.lawyer?.user?.email}</strong> • Phone: {v.lawyer?.user?.phone}
        </p>
      </div>

      <span className="text-xs text-slate-400 font-mono">
        Submitted: {new Date(v.created_at).toLocaleDateString('en-IN')}
      </span>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 dark:text-slate-300">
      <div>
        <span className="text-slate-400 block mb-0.5">Enrollment No:</span>
        <span className="font-mono font-bold text-slate-900 dark:text-white text-sm">
          {v.lawyer?.bar_council_enrollment_number}
        </span>
      </div>
      <div>
        <span className="text-slate-400 block mb-0.5">State Bar Council:</span>
        <span className="font-bold text-slate-900 dark:text-white">{v.lawyer?.state_bar_council}</span>
      </div>
      <div>
        <span className="text-slate-400 block mb-0.5">Experience:</span>
        <span className="font-bold text-slate-900 dark:text-white">{v.lawyer?.experience_years} Years</span>
      </div>
    </div>

    {v.document_url && (
      <div className="p-3.5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <FileText className="w-4 h-4 text-amber-500" /> Uploaded Credential Document
        </span>
        <a
          href={`http://localhost:5000${v.document_url}`}
          target="_blank"
          rel="noreferrer"
          className="px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 text-slate-900 dark:text-white font-bold inline-flex items-center gap-1.5 shadow-xs"
        >
          <Download className="w-3.5 h-3.5 text-amber-500" /> Inspect Document
        </a>
      </div>
    )}

    {v.status === 'PENDING' && (
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
        <input
          type="text"
          placeholder="Add review remarks (e.g. Verified with BCD register...)"
          value={remark}
          onChange={(e) => onRemarkChange(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-750 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-950 shadow-xs"
        />

        <div className="flex items-center justify-end gap-2.5">
          <Button
            onClick={() => onReview(v.id, 'REJECTED')}
            variant="secondary"
            size="sm"
            className="text-xs text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-900 hover:bg-rose-50 dark:hover:bg-rose-950/20"
          >
            <X className="w-3.5 h-3.5 mr-1" /> Reject Application
          </Button>
          <Button
            onClick={() => onReview(v.id, 'VERIFIED')}
            variant="primary"
            size="sm"
            className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold border border-emerald-500"
          >
            <Check className="w-3.5 h-3.5 mr-1" /> Approve & Verify Advocate
          </Button>
        </div>
      </div>
    )}
  </div>
);

export default VerificationCard;
