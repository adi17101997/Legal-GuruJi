import React from 'react';
import { UserCheck } from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';

const AdminLegalRequestCard = ({ req, onStatusChange, onAssign }) => (
  <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-lg border border-amber-500/20">
            {req.request_number}
          </span>
          <select
            value={req.status}
            onChange={(e) => onStatusChange(req.id, e.target.value)}
            className="px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-900 dark:text-white"
          >
            <option value="NEW">NEW</option>
            <option value="UNDER_REVIEW">UNDER REVIEW</option>
            <option value="LAWYER_ASSIGNED">LAWYER ASSIGNED</option>
            <option value="IN_PROGRESS">IN PROGRESS</option>
            <option value="RESOLVED">RESOLVED</option>
            <option value="CLOSED">CLOSED</option>
          </select>
          {req.is_urgent && <Badge variant="danger" size="xs">Urgent</Badge>}
        </div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif">{req.title}</h3>
      </div>

      <span className="text-xs text-slate-400 font-mono">
        {new Date(req.created_at).toLocaleDateString('en-IN')}
      </span>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 dark:text-slate-300">
      <div>
        <span className="text-slate-400 block mb-0.5">Complainant / Client:</span>
        <span className="font-bold text-slate-900 dark:text-white">{req.client?.user?.full_name || req.contact_name}</span>
        <span className="block text-slate-500 font-mono text-[11px]">{req.contact_phone || req.client?.user?.phone}</span>
      </div>
      <div>
        <span className="text-slate-400 block mb-0.5">Discipline & Location:</span>
        <span className="font-semibold text-slate-900 dark:text-white">{req.category?.name}</span>
        <span className="block text-slate-500">{req.city}, {req.state}</span>
      </div>
      <div>
        <span className="text-slate-400 block mb-0.5">Assigned Advocate:</span>
        {req.assignedLawyer ? (
          <span className="font-bold text-emerald-600 dark:text-emerald-400 block">
            {req.assignedLawyer.user?.full_name}
          </span>
        ) : (
          <span className="text-amber-600 dark:text-amber-400 font-semibold block">Unassigned</span>
        )}
      </div>
    </div>

    <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 leading-relaxed font-serif">
      {req.description}
    </p>

    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {req.has_fir && <Badge variant="warning" size="xs">FIR Logged</Badge>}
        {req.has_court_case && <Badge variant="info" size="xs">Court Case Exists</Badge>}
        {req.has_legal_notice && <Badge variant="default" size="xs">Legal Notice Exchanged</Badge>}
      </div>

      <Button onClick={() => onAssign(req)} variant="primary" size="sm" className="text-xs">
        <UserCheck className="w-3.5 h-3.5 mr-1" />
        {req.assigned_lawyer_id ? 'Reassign Advocate' : 'Assign Advocate'}
      </Button>
    </div>
  </div>
);

export default AdminLegalRequestCard;
