import React from 'react';
import { Clock, Edit2, CheckCircle2, AlertCircle, Trash2 } from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';

export const DAYS = [
  { id: 1, key: 'MONDAY', short: 'Mon', name: 'Monday' },
  { id: 2, key: 'TUESDAY', short: 'Tue', name: 'Tuesday' },
  { id: 3, key: 'WEDNESDAY', short: 'Wed', name: 'Wednesday' },
  { id: 4, key: 'THURSDAY', short: 'Thu', name: 'Thursday' },
  { id: 5, key: 'FRIDAY', short: 'Fri', name: 'Friday' },
  { id: 6, key: 'SATURDAY', short: 'Sat', name: 'Saturday' },
  { id: 0, key: 'SUNDAY', short: 'Sun', name: 'Sunday' },
];

export const matchesDay = (slotDay, dayObj) =>
  Number(slotDay) === dayObj.id || String(slotDay).toUpperCase() === dayObj.key;

export const buildSchedule = (availabilities = []) => {
  const map = {};
  DAYS.forEach((d) => {
    const found = availabilities.find((a) => matchesDay(a.day_of_week, d));
    map[d.id] = {
      enabled: !!found,
      start_time: found?.start_time || '10:00',
      end_time: found?.end_time || '18:00',
    };
  });
  return map;
};

const LawyerTimingsTable = ({ advocates, onEdit, onClear }) => (
  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-2xl overflow-hidden">
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs border-collapse">
        <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 font-semibold border-b border-slate-200 dark:border-slate-800 uppercase tracking-wider text-[10px]">
          <tr>
            <th className="py-3.5 px-4">Advocate</th>
            <th className="py-3.5 px-4">Bar Enrollment & Location</th>
            <th className="py-3.5 px-4">Saved Weekly Timings</th>
            <th className="py-3.5 px-4">Assignment Status</th>
            <th className="py-3.5 px-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
          {advocates.length === 0 ? (
            <tr>
              <td colSpan="5" className="py-8 text-center text-slate-400">
                No registered advocates found.
              </td>
            </tr>
          ) : (
            advocates.map((adv) => {
              const slots = Array.isArray(adv.availabilities) ? adv.availabilities : [];
              const hasTimings = slots.length > 0;
              return (
                <tr key={adv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-4 px-4">
                    <div className="font-bold text-slate-900 dark:text-white">
                      {adv.user?.full_name || 'Registered Advocate'}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">{adv.user?.email}</div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-mono text-amber-600 dark:text-amber-400 font-semibold">
                      {adv.bar_council_enrollment_number}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {adv.state_bar_council} • {adv.city}, {adv.state}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    {hasTimings ? (
                      <div className="flex flex-wrap gap-1.5">
                        {slots.map((slot) => {
                          const dayObj = DAYS.find((d) => matchesDay(slot.day_of_week, d));
                          return (
                            <span
                              key={slot.id}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 font-mono text-[11px]"
                            >
                              <Clock className="w-3 h-3" />
                              {dayObj?.short || `Day ${slot.day_of_week}`}: {slot.start_time}–{slot.end_time}
                            </span>
                          );
                        })}
                      </div>
                    ) : (
                      <span className="text-rose-500 dark:text-rose-400 font-medium">No timings saved yet</span>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    {hasTimings ? (
                      <Badge variant="success" size="xs">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> Ready for Assignment
                      </Badge>
                    ) : (
                      <Badge variant="warning" size="xs">
                        <AlertCircle className="w-3 h-3 mr-1" /> Needs Timings
                      </Badge>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right whitespace-nowrap space-x-2">
                    <Button type="button" variant="primary" size="sm" onClick={() => onEdit(adv)}>
                      <Edit2 className="w-3.5 h-3.5 mr-1" /> {hasTimings ? 'Edit Timings' : 'Set Timings'}
                    </Button>
                    {hasTimings && (
                      <button
                        type="button"
                        onClick={() => onClear(adv)}
                        title="Clear saved timings"
                        className="p-2 rounded-lg text-rose-500 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/30 cursor-pointer align-middle"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  </div>
);

export default LawyerTimingsTable;
