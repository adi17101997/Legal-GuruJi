import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Save, Trash2 } from 'lucide-react';
import { fetchMyLawyerProfileRequest, clearLawyerMessages } from '../../store/slices/lawyerSlice';
import { useToast } from '../../context/ToastContext';
import axiosInstance from '../../services/axiosInstance';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import AvailabilityDayRow from '../../components/lawyer/AvailabilityDayRow';

const DAYS = [
  { id: 1, key: 'MONDAY', name: 'Monday' },
  { id: 2, key: 'TUESDAY', name: 'Tuesday' },
  { id: 3, key: 'WEDNESDAY', name: 'Wednesday' },
  { id: 4, key: 'THURSDAY', name: 'Thursday' },
  { id: 5, key: 'FRIDAY', name: 'Friday' },
  { id: 6, key: 'SATURDAY', name: 'Saturday' },
  { id: 0, key: 'SUNDAY', name: 'Sunday' },
];

const buildInitialSchedule = (availabilities = []) => {
  const initial = {};
  DAYS.forEach((day) => {
    const found = availabilities.find((a) => Number(a.day_of_week) === day.id || String(a.day_of_week).toUpperCase() === day.key);
    initial[day.id] = { enabled: !!found, start_time: found?.start_time || '10:00', end_time: found?.end_time || '18:00' };
  });
  return initial;
};

const LawyerAvailability = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { user } = useSelector((state) => state.auth || {});
  const { myProfile, loading, successMessage, error } = useSelector((state) => state.lawyer);
  const [saving, setSaving] = useState(false);
  const [bulkSaving, setBulkSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [schedule, setSchedule] = useState(() => buildInitialSchedule([]));

  const getDashboard = () => (['ADMIN', 'OWNER'].includes(user?.role) ? '/admin/dashboard' : '/advocate/dashboard');

  useEffect(() => {
    dispatch(fetchMyLawyerProfileRequest());
    return () => { dispatch(clearLawyerMessages()); };
  }, [dispatch]);

  useEffect(() => {
    if (myProfile) setSchedule(buildInitialSchedule(myProfile.availabilities || []));
  }, [myProfile]);

  useEffect(() => {
    if (error) showToast(error, 'error');
  }, [error, showToast]);

  const handleToggleDay = (dayId) =>
    setSchedule((prev) => {
      const c = prev[dayId] || { enabled: false, start_time: '10:00', end_time: '18:00' };
      return { ...prev, [dayId]: { ...c, enabled: !c.enabled } };
    });

  const handleTimeChange = (dayId, field, val) =>
    setSchedule((prev) => {
      const c = prev[dayId] || { enabled: true, start_time: '10:00', end_time: '18:00' };
      return { ...prev, [dayId]: { ...c, [field]: val } };
    });

  const buildPayload = () => {
    const payload = [];
    for (const day of DAYS) {
      const item = schedule[day.id];
      if (!item?.enabled) continue;
      if (item.start_time >= item.end_time) {
        showToast(`${day.name}: "To" time must be after "From" time.`, 'error');
        return null;
      }
      payload.push({ day_of_week: day.id, start_time: item.start_time, end_time: item.end_time, slot_duration_minutes: 30 });
    }
    return payload;
  };

  const submitAvailability = async (url, msg, setter) => {
    const payload = buildPayload();
    if (!payload) return;
    setter(true);
    try {
      const res = await axiosInstance.post(url, { availabilities: payload });
      if (url === '/advocates/availability') dispatch(fetchMyLawyerProfileRequest());
      showToast(res?.message || msg, 'success');
      setTimeout(() => navigate(getDashboard()), 750);
    } catch (err) {
      showToast(err?.message || 'Failed to save timings.', 'error');
    } finally {
      setter(false);
    }
  };

  const handleDeleteDay = async (day) => {
    setDeleting(true);
    try {
      await axiosInstance.delete(`/advocates/availability/${day.id}`);
      setSchedule((prev) => ({ ...prev, [day.id]: { ...prev[day.id], enabled: false } }));
      dispatch(fetchMyLawyerProfileRequest());
      showToast(`${day.name} timing deleted successfully.`, 'success');
    } catch (err) {
      showToast(err?.message || `Failed to delete ${day.name} timing.`, 'error');
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteAll = async () => {
    if (!window.confirm('Delete all saved weekly consultation timings?')) return;
    setDeleting(true);
    try {
      await axiosInstance.delete('/advocates/availability');
      setSchedule(buildInitialSchedule([]));
      dispatch(fetchMyLawyerProfileRequest());
      showToast('All saved availability timings deleted successfully.', 'success');
    } catch (err) {
      showToast(err?.message || 'Failed to delete saved timings.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <DashboardLayout title="Weekly Consultation Availability">
      <div className="max-w-4xl space-y-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">Set your weekly working days and hours for client consultation bookings.</p>
        {successMessage && <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-800 dark:text-emerald-300 font-semibold flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />{successMessage}</div>}
        {error && <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl text-xs text-rose-800 dark:text-rose-300 font-semibold">{error}</div>}

        <form onSubmit={(e) => { e.preventDefault(); submitAvailability('/advocates/availability', 'Weekly availability timings saved successfully!', setSaving); }}>
          <Card className="p-6 sm:p-8 space-y-4">
            <h3 className="text-base font-bold text-navy-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
              Working Days & Time Windows (30-Minute Consultation Slots)
            </h3>
            <div className="space-y-3 pt-2">
              {DAYS.map((day) => (
                <AvailabilityDayRow key={day.id} day={day} dayState={schedule[day.id] || { enabled: false, start_time: '10:00', end_time: '18:00' }} deleting={deleting} onToggle={handleToggleDay} onTimeChange={handleTimeChange} onDelete={handleDeleteDay} />
              ))}
            </div>
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
              <Button type="submit" variant="gold" size="md" isLoading={loading || saving} className="font-bold shadow-gold"><Save className="w-4 h-4 mr-1.5" /> Save Weekly Availability</Button>
              <Button type="button" variant="danger" size="md" isLoading={deleting} onClick={handleDeleteAll} className="font-bold"><Trash2 className="w-4 h-4 mr-1.5" /> Delete All Timings</Button>
              {['ADMIN', 'OWNER'].includes(user?.role) && (
                <Button type="button" variant="secondary" size="md" isLoading={bulkSaving} onClick={() => submitAvailability('/advocates/availability/all', 'Weekly timings saved for all lawyers successfully!', setBulkSaving)} className="font-bold">
                  <Save className="w-4 h-4 mr-1.5" /> Apply Timings to All Lawyers
                </Button>
              )}
            </div>
          </Card>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default LawyerAvailability;
