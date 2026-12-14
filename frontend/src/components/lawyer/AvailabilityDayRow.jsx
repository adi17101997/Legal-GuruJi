import React from 'react';
import { Trash2 } from 'lucide-react';

const AvailabilityDayRow = ({ day, dayState, deleting, onToggle, onTimeChange, onDelete }) => (
  <div
    className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
      dayState.enabled
        ? 'border-amber-500/40 bg-amber-50/40 dark:bg-slate-800/80'
        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 opacity-75'
    }`}
  >
    <label className="flex items-center gap-3 cursor-pointer">
      <input
        type="checkbox"
        checked={dayState.enabled}
        onChange={() => onToggle(day.id)}
        className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"
      />
      <span className="text-xs font-bold text-navy-900 dark:text-white w-28">{day.name}</span>
    </label>

    {dayState.enabled ? (
      <div className="flex items-center gap-2 text-xs">
        <span className="text-slate-500 dark:text-slate-400">From:</span>
        <input
          type="time"
          value={dayState.start_time}
          onChange={(e) => onTimeChange(day.id, 'start_time', e.target.value)}
          className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
        />
        <span className="text-slate-500 dark:text-slate-400">To:</span>
        <input
          type="time"
          value={dayState.end_time}
          onChange={(e) => onTimeChange(day.id, 'end_time', e.target.value)}
          className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
        />
        <button
          type="button"
          disabled={deleting}
          onClick={() => onDelete(day)}
          title={`Delete ${day.name} timing`}
          className="ml-1 p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/30 transition-colors cursor-pointer disabled:opacity-50"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    ) : (
      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Unavailable / Off Day</span>
    )}
  </div>
);

export default AvailabilityDayRow;
