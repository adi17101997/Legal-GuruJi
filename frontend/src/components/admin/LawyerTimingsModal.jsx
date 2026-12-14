import React from 'react';
import { Save } from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { DAYS } from './LawyerTimingsTable';

const LawyerTimingsModal = ({ advocate, schedule, setSchedule, saving, onClose, onSave }) => (
  <Modal
    isOpen={!!advocate}
    onClose={onClose}
    title={`Manage Timings • ${advocate?.user?.full_name || 'Advocate'}`}
    maxWidth="max-w-xl"
  >
    <form onSubmit={onSave} className="space-y-3 text-xs pt-2">
      {DAYS.map((day) => {
        const dayState = schedule[day.id] || { enabled: false, start_time: '10:00', end_time: '18:00' };
        return (
          <div
            key={day.id}
            className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex flex-wrap items-center justify-between gap-3"
          >
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={dayState.enabled}
                onChange={() =>
                  setSchedule((prev) => ({
                    ...prev,
                    [day.id]: { ...prev[day.id], enabled: !prev[day.id]?.enabled },
                  }))
                }
                className="w-4 h-4 rounded text-amber-500"
              />
              <span className="font-bold text-slate-900 dark:text-white w-24">{day.name}</span>
            </label>

            {dayState.enabled ? (
              <div className="flex items-center gap-2">
                <input
                  type="time"
                  value={dayState.start_time}
                  onChange={(e) =>
                    setSchedule((prev) => ({
                      ...prev,
                      [day.id]: { ...prev[day.id], start_time: e.target.value },
                    }))
                  }
                  className="px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                />
                <span className="text-slate-400">to</span>
                <input
                  type="time"
                  value={dayState.end_time}
                  onChange={(e) =>
                    setSchedule((prev) => ({
                      ...prev,
                      [day.id]: { ...prev[day.id], end_time: e.target.value },
                    }))
                  }
                  className="px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>
            ) : (
              <span className="text-slate-400">Off Day</span>
            )}
          </div>
        );
      })}

      <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
        <Button type="button" variant="secondary" size="sm" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="sm" isLoading={saving}>
          <Save className="w-3.5 h-3.5 mr-1" /> Save Lawyer Timings
        </Button>
      </div>
    </form>
  </Modal>
);

export default LawyerTimingsModal;
