import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, CheckCircle2, FileText, Users, ArrowRight, Tag } from 'lucide-react';
import Badge from '../common/Badge';

const AssistantAnalysisCard = ({ analysis }) => (
  <div className="space-y-4">
    <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 font-bold text-xs border border-amber-500/30">
        <Tag className="w-3.5 h-3.5" />
        Category: {analysis.classification?.primary_category?.name}
      </span>
      <Badge variant="success" size="xs">
        {analysis.classification?.confidence_percent}% Match
      </Badge>
      {analysis.classification?.secondary_categories?.map((sec) => (
        <Badge key={sec.slug} variant="info" size="xs">
          Also: {sec.name}
        </Badge>
      ))}
    </div>

    <div className="space-y-1">
      <h4 className="text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-amber-400 flex items-center gap-1.5">
        <Scale className="w-3.5 h-3.5 text-amber-500" />
        What the Law Says (Plain Language)
      </h4>
      <p className="text-slate-700 dark:text-slate-200 leading-relaxed">{analysis.layman_explanation}</p>
    </div>

    {analysis.applicable_laws?.length > 0 && (
      <div className="space-y-1.5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-amber-400">
          Applicable Indian Laws &amp; Statutes
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {analysis.applicable_laws.map((law, i) => (
            <span
              key={i}
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-[11px] font-semibold border border-slate-200 dark:border-slate-700"
            >
              {law.title}
            </span>
          ))}
        </div>
      </div>
    )}

    {analysis.plan_of_action?.length > 0 && (
      <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
        <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Recommended Plan of Action
        </h4>
        <ol className="space-y-1.5 list-decimal pl-4 text-xs text-slate-700">
          {analysis.plan_of_action.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>
    )}

    {analysis.required_documents?.length > 0 && (
      <div className="text-xs text-slate-600 flex items-start gap-2">
        <FileText className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <span>
          <strong>Documents to Keep Ready:</strong> {analysis.required_documents.join(', ')}
        </span>
      </div>
    )}

    <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-xs text-slate-600">
        <Users className="w-4 h-4 text-navy-900" />
        <span>
          {analysis.recommended_advocates?.length > 0
            ? `Verified Advocates available (${analysis.recommended_advocates.map((a) => a.name).join(', ')})`
            : 'Connect with a verified advocate in this category'}
        </span>
      </div>
      <Link
        to={`/legal-help?category=${encodeURIComponent(
          analysis.classification?.primary_category?.id || ''
        )}`}
        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-navy-900 text-amber-400 text-xs font-bold hover:bg-slate-800 transition"
      >
        Raise Issue to Lawyer <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  </div>
);

export default AssistantAnalysisCard;
