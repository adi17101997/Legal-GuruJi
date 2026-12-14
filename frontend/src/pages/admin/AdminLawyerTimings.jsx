import React, { useState, useEffect, useCallback } from 'react';
import { Search, RefreshCw } from 'lucide-react';
import axiosInstance from '../../services/axiosInstance';
import { useToast } from '../../context/ToastContext';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';
import LawyerTimingsTable, { DAYS, buildSchedule } from '../../components/admin/LawyerTimingsTable';
import LawyerTimingsModal from '../../components/admin/LawyerTimingsModal';

const SIZE = 10;

const AdminLawyerTimings = () => {
  const { showToast } = useToast();
  const [advocates, setAdvocates] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(0);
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
          <LawyerTimingsTable advocates={filtered} onEdit={openEditModal} onClear={handleClearTimings} />
        )}

        <Pagination meta={meta} page={page} size={SIZE} onPageChange={setPage} />

        <LawyerTimingsModal
          advocate={editingAdvocate}
          schedule={schedule}
          setSchedule={setSchedule}
          saving={saving}
          onClose={() => setEditingAdvocate(null)}
          onSave={handleSaveTimings}
        />
      </div>
    </DashboardLayout>
  );
};

export default AdminLawyerTimings;
