import React from 'react';
import { Briefcase } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';
import Modal from '../common/Modal';
import FormField from '../common/FormField';

export const LawyerRequestCard = ({ req, onUpdateStatus, onConvert }) => (
  <Card className="p-6 space-y-4">
    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="font-mono text-xs font-bold text-gold-600 dark:text-amber-300 bg-gold-50 dark:bg-amber-500/15 px-2 py-0.5 rounded border border-gold-200 dark:border-amber-500/30">
            {req.request_number}
          </span>
          <Badge variant="navy" size="xs">{req.status?.replace(/_/g, ' ')}</Badge>
          {req.is_urgent && <Badge variant="danger" size="xs">Urgent Matter</Badge>}
        </div>
        <h3 className="text-base font-bold text-navy-900 dark:text-white">{req.title}</h3>
      </div>
      <span className="text-xs text-slate-400">
        Assigned: {(req.assigned_at || req.created_at || req.createdAt) ? new Date(req.assigned_at || req.created_at || req.createdAt).toLocaleDateString('en-IN') : '-'}
      </span>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 dark:text-slate-300">
      <div>
        <span className="text-slate-400 block">Client:</span>
        <span className="font-bold text-navy-900 dark:text-white">{req.client?.user?.full_name || req.contact_name}</span>
      </div>
      <div>
        <span className="text-slate-400 block">Contact Phone / Email:</span>
        <span className="font-semibold text-slate-800 dark:text-slate-200">{req.contact_phone || req.client?.user?.phone}</span>
      </div>
      <div>
        <span className="text-slate-400 block">Jurisdiction:</span>
        <span className="font-semibold text-slate-800 dark:text-slate-200">{req.city}, {req.state}</span>
      </div>
    </div>

    <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed bg-slate-50 dark:bg-slate-800/70 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
      {req.description}
    </p>

    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        {req.status === 'LAWYER_ASSIGNED' && (
          <Button onClick={() => onUpdateStatus(req.id, 'CONSULTATION_PENDING')} variant="secondary" size="sm" className="text-xs">
            Accept & Start Consultation
          </Button>
        )}
        {req.status !== 'RESOLVED' && req.status !== 'CLOSED' && (
          <Button onClick={() => onUpdateStatus(req.id, 'RESOLVED')} variant="secondary" size="sm" className="text-xs text-emerald-700 border-emerald-200 hover:bg-emerald-50">
            Mark Resolved
          </Button>
        )}
      </div>
      <Button onClick={() => onConvert(req)} variant="gold" size="sm" className="font-bold shadow-gold text-xs">
        <Briefcase className="w-3.5 h-3.5 mr-1" /> Convert to Formal Court Case
      </Button>
    </div>
  </Card>
);

export const ConvertCaseModal = ({ request, form, setField, onClose, onSubmit }) => (
  <Modal isOpen={!!request} onClose={onClose} title="Convert Legal Request to Formal Court Case" maxWidth="max-w-xl">
    <form onSubmit={onSubmit} className="space-y-4 text-xs">
      <p className="text-slate-500">
        This will create a formal litigation docket file for client <strong>{request?.client?.user?.full_name}</strong> and track hearing dates.
      </p>
      <FormField label="Formal Case Title" name="caseTitle" value={form.title} onChange={(e) => setField('title', e.target.value)} required />
      <FormField label="Detailed Case Description & Relief" name="caseDescription" as="textarea" rows={4} value={form.description} onChange={(e) => setField('description', e.target.value)} required />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormField label="Court / Tribunal Name" name="courtName" placeholder="e.g. High Court of Delhi" value={form.courtName} onChange={(e) => setField('courtName', e.target.value)} />
        <FormField label="Case Filing / Suit Number" name="filingNumber" placeholder="e.g. WP(C) 1042/2026" value={form.filingNumber} onChange={(e) => setField('filingNumber', e.target.value)} />
      </div>
      <FormField
        label="Case Priority"
        name="priority"
        as="select"
        options={[
          { label: 'Medium', value: 'MEDIUM' },
          { label: 'High', value: 'HIGH' },
          { label: 'Urgent', value: 'URGENT' },
          { label: 'Low', value: 'LOW' },
        ]}
        value={form.priority}
        onChange={(e) => setField('priority', e.target.value)}
      />
      <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
        <Button type="button" onClick={onClose} variant="secondary" size="sm">Cancel</Button>
        <Button type="submit" variant="primary" size="sm" className="font-bold">Create Formal Case File</Button>
      </div>
    </form>
  </Modal>
);
