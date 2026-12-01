import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Clock, CheckCircle2, Save, AlertCircle } from 'lucide-react';
import { updateAvailabilityRequest, fetchMyLawyerProfileRequest, clearLawyerMessages } from '../../store/slices/lawyerSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const DAYS = [
  { id: 1, name: 'Monday' },
  { id: 2, name: 'Tuesday' },
  { id: 3, name: 'Wednesday' },
  { id: 4, name: 'Thursday' },
  { id: 5, name: 'Friday' },
  { id: 6, name: 'Saturday' },
  { id: 0, name: 'Sunday' },
];

const LawyerAvailability = () => {
  const dispatch = useDispatch();
  const { myProfile, loading, successMessage, error } = useSelector((state) => state.lawyer);

  const [schedule, setSchedule] = useState({});

  useEffect(() => {
    dispatch(fetchMyLawyerProfileRequest());
    return () => {
      dispatch(clearLawyerMessages());
    };
  }, [dispatch]);

  useEffect(() => {
    if (myProfile) {
      const initial = {};
      DAYS.forEach((day) => {
        const found = (myProfile.availabilities || []).find((a) => a.day_of_week === day.id);
        initial[day.id] = {
          enabled: !!found,
          start_time: found?.start_time || '10:00',
          end_time: found?.end_time || '18:00',
        };
      });
      setSchedule(initial);
    }
  }, [myProfile]);

  const handleToggleDay = (dayId) => {
    setSchedule((prev) => ({
      ...prev,
      [dayId]: {
        ...prev[dayId],
        enabled: !prev[dayId]?.enabled,
      },
    }));
  };

  const handleTimeChange = (dayId, field, val) => {
    setSchedule((prev) => ({
      ...prev,
      [dayId]: {
        ...prev[dayId],
        [field]: val,
      },
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const payload = [];
    Object.keys(schedule).forEach((dayId) => {
      const item = schedule[dayId];
      if (item.enabled) {
        payload.push({
          day_of_week: Number(dayId),
          start_time: item.start_time,
          end_time: item.end_time,
          slot_duration_minutes: 30,
        });
      }
    });

    dispatch(updateAvailabilityRequest({ availabilities: payload }));
  };

  return (
    <DashboardLayout title="Weekly Consultation Availability">
      <div className="max-w-4xl space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate-500">
            Set your weekly working days and hours for client consultation bookings.
          </p>
        </div>

        {successMessage && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            {successMessage}
          </div>
        )}

        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <Card className="p-6 sm:p-8 space-y-4">
            <h3 className="text-base font-bold text-navy-900 border-b border-slate-100 pb-3">
              Working Days & Time Windows (30-Minute Consultation Slots)
            </h3>

            <div className="space-y-3 pt-2">
              {DAYS.map((day) => {
                const dayState = schedule[day.id] || { enabled: false, start_time: '10:00', end_time: '18:00' };

                return (
                  <div
                    key={day.id}
                    className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      dayState.enabled
                        ? 'border-navy-800/60 bg-navy-50/20'
                        : 'border-slate-200 bg-slate-50/60 opacity-60'
                    }`}
                  >
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={dayState.enabled}
                        onChange={() => handleToggleDay(day.id)}
                        className="w-4 h-4 rounded text-navy-900 focus:ring-navy-600 border-slate-300"
                      />
                      <span className="text-xs font-bold text-navy-900 w-28">{day.name}</span>
                    </label>

                    {dayState.enabled ? (
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-slate-500">From:</span>
                        <input
                          type="time"
                          value={dayState.start_time}
                          onChange={(e) => handleTimeChange(day.id, 'start_time', e.target.value)}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-medium"
                        />
                        <span className="text-slate-500">To:</span>
                        <input
                          type="time"
                          value={dayState.end_time}
                          onChange={(e) => handleTimeChange(day.id, 'end_time', e.target.value)}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-medium"
                        />
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400 font-medium">Unavailable / Off Day</span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-100">
              <Button type="submit" variant="gold" size="md" isLoading={loading} className="font-bold shadow-gold">
                <Save className="w-4 h-4 mr-1.5" /> Save Weekly Availability
              </Button>
            </div>
          </Card>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default LawyerAvailability;
