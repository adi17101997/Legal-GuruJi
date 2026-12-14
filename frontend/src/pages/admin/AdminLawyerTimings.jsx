import React, { useState, useEffect, useCallback } from 'react';
import { Clock, Search, Edit2, Save, CheckCircle2, AlertCircle, RefreshCw, Trash2 } from 'lucide-react';
import axiosInstance from '../../services/axiosInstance';
import { useToast } from '../../context/ToastContext';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';

const DAYS = [
  { id: 1, key: 'MONDAY', short: 'Mon', name: 'Monday' },
  { id: 2, key: 'TUESDAY', short: 'Tue', name: 'Tuesday' },
  { id: 3, key: 'WEDNESDAY', short: 'Wed', name: 'Wednesday' },
  { id: 4, key: 'THURSDAY', short: 'Thu', name: 'Thursday' },
  { id: 5, key: 'FRIDAY', short: 'Fri', name: 'Friday' },
  { id: 6, key: 'SATURDAY', short: 'Sat', name: 'Saturday' },
  { id: 0, key: 'SUNDAY', short: 'Sun', name: 'Sunday' },
];

const matchesDay = (slotDay, dayObj) =>
  Number(slotDay) === dayObj.id || String(slotDay).toUpperCase() === dayObj.key;

const buildSchedule = (availabilities = []) => {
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

const AdminLawyerTimings = () => {
  const { showToast } = useToast();
  const [advocates, setAdvocates] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(0);
  const SIZE = 10;
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editingAdvocate, setEditingAdvocate] = useState(null);
  const [schedule, setSchedule] = useState({});
  const [saving, setSaving] = useState(false);

  const loadAdvocates = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, size: SIZE };
      if (search.trim()) params.search = search.trim();
      const res = await axiosInstance.get('/admin/advocates', { params });
      setAdvocates(Array.isArray(res?.data) ? res.data : []);
      setMeta(res?.meta || null);
    } catch (err) {
      showToast(err?.message || 'Failed to load registered advocates', 'error');
    } finally {
      setLoading(false);
    }
  }, [search, page, showToast]);

  useEffect(() => {
    loadAdvocates();
  }, [loadAdvocates]);

  const openEditModal = (adv) => {
    setEditingAdvocate(adv);
    setSchedule(buildSchedule(adv.availabilities || []));
  };

  const handleSaveTimings = async (e) => {
    e.preventDefault();
    if (!editingAdvocate) return;

    const payload = [];
    for (const day of DAYS) {
      const item = schedule[day.id];
      if (item?.enabled) {
        if (item.start_time >= item.end_time) {
          showToast(`${day.name}: "To" time must be after "From" time.`, 'error');
          return;
        }
        payload.push({
          day_of_week: day.id,
          start_time: item.start_time,
          end_time: item.end_time,
          slot_duration_minutes: 30,
        });
      }
    }

    setSaving(true);
    try {
      await axiosInstance.post(`/admin/advocates/${editingAdvocate.id}/availability`, {
        availabilities: payload,
      });
      showToast(`Timings updated for ${editingAdvocate.user?.full_name || 'Advocate'}`, 'success');
      setEditingAdvocate(null);
      loadAdvocates();
    } catch (err) {
      showToast(err?.message || 'Failed to update timings', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleClearTimings = async (adv) => {
    if (!window.confirm(`Clear all saved timings for ${adv.user?.full_name}?`)) return;
    try {
      await axiosInstance.post(`/admin/advocates/${adv.id}/availability`, { availabilities: [] });
      showToast(`Cleared timings for ${adv.user?.full_name}`, 'success');
      loadAdvocates();
    } catch (err) {
      showToast(err?.message || 'Failed to clear timings', 'error');
    }
  };

  const filtered = advocates.filter((adv) => {
    if (!search.trim()) return true;
    const q = search.trim().toLowerCase();
    return (
      adv.user?.full_name?.toLowerCase().includes(q) ||
      adv.user?.email?.toLowerCase().includes(q) ||
      adv.bar_council_enrollment_number?.toLowerCase().includes(q) ||
      adv.city?.toLowerCase().includes(q)
    );
  });

  return (
    <DashboardLayout title="Registered Lawyers & Saved Consultation Timings">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search lawyer name, email, city, bar enrollment..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <Button type="button" variant="secondary" size="sm" onClick={loadAdvocates}>
              <RefreshCw className="w-3.5 h-3.5 mr-1" /> Refresh
            </Button>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Only lawyers with saved timings can be assigned to client requests or cases.
          </span>
        </div>

        {loading ? (
          <LoadingSpinner text="Loading registered advocates and saved timings..." />
        ) : (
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
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="py-8 text-center text-slate-400">
                        No registered advocates found.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((adv) => {
                      const slots = Array.isArray(adv.availabilities) ? adv.availabilities : [];
                      const hasTimings = slots.length > 0;
                      return (
                        <tr key={adv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                          <td className="py-4 px-4">
                            <div className="font-bold text-slate-900 dark:text-white">
                              {adv.user?.full_name || 'Registered Advocate'}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              {adv.user?.email}
                            </div>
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
                              <span className="text-rose-500 dark:text-rose-400 font-medium">
                                No timings saved yet
                              </span>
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
                            <Button type="button" variant="primary" size="sm" onClick={() => openEditModal(adv)}>
                              <Edit2 className="w-3.5 h-3.5 mr-1" /> {hasTimings ? 'Edit Timings' : 'Set Timings'}
                            </Button>
                            {hasTimings && (
                              <button
                                type="button"
                                onClick={() => handleClearTimings(adv)}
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
        )}

        <Pagination meta={meta} page={page} size={SIZE} onPageChange={setPage} />

        <Modal
          isOpen={!!editingAdvocate}
          onClose={() => setEditingAdvocate(null)}
          title={`Manage Timings • ${editingAdvocate?.user?.full_name || 'Advocate'}`}
          maxWidth="max-w-xl"
        >
          <form onSubmit={handleSaveTimings} className="space-y-3 text-xs pt-2">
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
              <Button type="button" variant="secondary" size="sm" onClick={() => setEditingAdvocate(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" isLoading={saving}>
                <Save className="w-3.5 h-3.5 mr-1" /> Save Lawyer Timings
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default AdminLawyerTimings;
