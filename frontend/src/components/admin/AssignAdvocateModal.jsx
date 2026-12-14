import React from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';

const AssignAdvocateModal = ({
  request,
  lawyers,
  selectedLawyerId,
  setSelectedLawyerId,
  onClose,
  onSubmit,
}) => (
  <Modal
    isOpen={!!request}
    onClose={onClose}
    title={`Assign Advocate to ${request?.request_number}`}
    maxWidth="max-w-md"
  >
    <form onSubmit={onSubmit} className="space-y-4 text-xs pt-2">
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
        Select an enrolled advocate from the directory to take over representation for <strong>{request?.contact_name}</strong>.
      </p>

      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
          Select Registered Advocate:
        </label>
        <select
          value={selectedLawyerId}
          onChange={(e) => setSelectedLawyerId(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-750 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-amber-500 shadow-xs cursor-pointer"
          required
        >
          <option value="">Choose registered advocate...</option>
          {lawyers.map((l) => (
            <option key={l.id} value={l.id}>
              {l.user?.full_name || 'Advocate'} ({l.state_bar_council} • {l.city})
            </option>
          ))}
        </select>
      </div>

      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
        <Button type="button" onClick={onClose} variant="secondary" size="sm">
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="sm" className="font-bold">
          Confirm Assignment
        </Button>
      </div>
    </form>
  </Modal>
);

export default AssignAdvocateModal;
