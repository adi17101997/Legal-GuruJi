import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, UserCheck, ListChecks } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

function buildIssuePlanOfAction(req) {
  const steps = [];
  if (req.is_urgent) {
    steps.push('Priority Matter: Keep all original documents, ID proof, and digital evidence ready for immediate review.');
  }
  if (req.status === 'NEW' || req.status === 'UNDER_REVIEW') {
    steps.push('Awaiting advocate assignment — you can also directly book a consultation slot from the Advocates Directory.');
  } else if (req.assignedAdvocate?.user?.full_name) {
    steps.push(`Assigned to ${req.assignedAdvocate.user.full_name} — schedule your initial strategy consultation and upload supporting files.`);
  }
  if (!req.has_legal_notice && !req.has_court_case) {
    steps.push('Step 1: Discuss sending a formal Legal Notice or pre-litigation mediation before filing in court.');
  }
  if (req.has_fir) {
    steps.push('FIR Registered: Obtain a certified FIR copy and track investigation/chargesheet progress with your advocate.');
  }
  if (req.has_court_case) {
    steps.push('Active Court Case: Track next hearing date, vakalatnama filing, and written submissions in My Cases.');
  }
  return steps;
}

const ClientIssueCard = ({ req }) => {
  const lawyerName = req.assignedAdvocate?.user?.full_name;
  const planSteps = buildIssuePlanOfAction(req);
  const badgeVariant =
    req.status === 'RESOLVED' ? 'success' : req.status === 'NEW' ? 'gold' : req.status === 'LAWYER_ASSIGNED' ? 'info' : 'navy';

  return (
    <Card className="p-5 hover:border-slate-300 dark:hover:border-slate-700 space-y-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-bold text-gold-600 dark:text-amber-400">{req.request_number}</span>
            {req.category?.name && <Badge variant="info" size="xs">{req.category.name}</Badge>}
          </div>
          <h4 className="text-sm font-bold text-navy-900 dark:text-white mt-1">{req.title}</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Jurisdiction: {req.city}, {req.state}</p>
        </div>
        <Badge variant={badgeVariant} size="xs">{req.status?.replace(/_/g, ' ')}</Badge>
      </div>

      <div className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
          <UserCheck className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>
            <strong>Assigned Lawyer:</strong>{' '}
            {lawyerName ? (
              <span className="text-navy-900 dark:text-white font-semibold">{lawyerName}</span>
            ) : (
              <span className="text-amber-700 dark:text-amber-300 font-medium">Pending Assignment (Legal Team Reviewing)</span>
            )}
          </span>
        </div>
        {!lawyerName && (
          <Link to="/advocates" className="text-navy-900 dark:text-amber-400 font-bold hover:text-gold-600 shrink-0">
            Browse Lawyers
          </Link>
        )}
      </div>

      <div className="px-3.5 py-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 space-y-1.5">
        <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
          <ListChecks className="w-3.5 h-3.5 text-emerald-500" /> Plan of Action
        </div>
        <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
          {planSteps.map((step, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
        <span className="text-slate-400">
          Submitted: {(req.created_at || req.createdAt) ? new Date(req.created_at || req.createdAt).toLocaleDateString('en-IN') : '-'}
        </span>
        <Link to={`/app/legal-requests/${req.id}`} className="font-bold text-navy-900 dark:text-amber-400 hover:text-gold-600 inline-flex items-center">
          Track Full Timeline <ArrowRight className="w-3.5 h-3.5 ml-1" />
        </Link>
      </div>
    </Card>
  );
};

export default ClientIssueCard;
