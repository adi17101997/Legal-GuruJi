import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search } from 'lucide-react';
import {
  fetchRequestsRequest,
  assignLawyerRequest,
  updateRequestStatusRequest,
} from '../../store/slices/legalRequestSlice';
import axiosInstance from '../../services/axiosInstance';
import { useToast } from '../../context/ToastContext';
import DashboardLayout from '../../components/layout/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';
import AdminLegalRequestCard from '../../components/admin/AdminLegalRequestCard';
import AssignAdvocateModal from '../../components/admin/AssignAdvocateModal';

const SIZE = 10;

const AdminLegalRequests = () => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const { requests = [], total = 0, meta, loading, error } = useSelector((state) => state.legalRequest || {});
  const [adminAdvocates, setAdminAdvocates] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const [assigningRequest, setAssigningRequest] = useState(null);
  const [selectedLawyerId, setSelectedLawyerId] = useState('');

  const loadAdminAdvocates = useCallback(async () => {
    try {
      const res = await axiosInstance.get('/admin/advocates', { params: { all: true } });
      setAdminAdvocates(Array.isArray(res?.data) ? res.data : []);
    } catch {
      setAdminAdvocates([]);
    }
  }, []);

  useEffect(() => {
    dispatch(fetchRequestsRequest({ search, status: statusFilter, page, size: SIZE }));
  }, [dispatch, search, statusFilter, page]);

  useEffect(() => {
    loadAdminAdvocates();
  }, [loadAdminAdvocates]);

  useEffect(() => {
    if (error) showToast(error, 'error');
  }, [error, showToast]);

  const handleOpenAssignModal = (req) => {
    setAssigningRequest(req);
    setSelectedLawyerId(req.advocate_id || req.assigned_lawyer_id || '');
    loadAdminAdvocates();
  };

  const handleAssign = (e) => {
    e.preventDefault();
    if (!assigningRequest || !selectedLawyerId) return;
    dispatch(assignLawyerRequest({ id: assigningRequest.id, lawyer_id: Number(selectedLawyerId) }));
    showToast('Advocate assigned successfully!', 'success');
    setAssigningRequest(null);
  };

  const handleStatusChange = (id, status) => {
    dispatch(updateRequestStatusRequest({ id, status }));
  };

  const safeRequests = Array.isArray(requests) ? requests : [];

  return (
    <DashboardLayout title="Legal Assistance Intake Pipeline">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 flex-1">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search Request ID or subject..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-750 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-900 shadow-xs"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-750 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-900 shadow-xs cursor-pointer"
            >
              <option value="">All Intake Statuses</option>
              <option value="NEW">New</option>
              <option value="UNDER_REVIEW">Under Review</option>
              <option value="LAWYER_ASSIGNED">Lawyer Assigned</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="RESOLVED">Resolved</option>
              <option value="CLOSED">Closed</option>
            </select>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner text="Fetching legal requests intake..." />
        ) : safeRequests.length === 0 ? (
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">
            No legal requests match filter criteria.
          </div>
        ) : (
          <div className="space-y-4">
            {safeRequests.map((req) => (
              <AdminLegalRequestCard
                key={req.id}
                req={req}
                onStatusChange={handleStatusChange}
                onAssign={handleOpenAssignModal}
              />
            ))}
          </div>
        )}

        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />

        <AssignAdvocateModal
          request={assigningRequest}
          lawyers={Array.isArray(adminAdvocates) ? adminAdvocates : []}
          selectedLawyerId={selectedLawyerId}
          setSelectedLawyerId={setSelectedLawyerId}
          onClose={() => setAssigningRequest(null)}
          onSubmit={handleAssign}
        />
      </div>
    </DashboardLayout>
  );
};

export default AdminLegalRequests;
