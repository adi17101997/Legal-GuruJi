import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FileText, Search, UserCheck } from 'lucide-react';
import {
  fetchRequestsRequest,
  assignLawyerRequest,
  updateRequestStatusRequest
} from '../../store/slices/legalRequestSlice';
import axiosInstance from '../../services/axiosInstance';
import { useToast } from '../../context/ToastContext';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';

const AdminLegalRequests = () => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const { requests = [], total = 0, meta, loading, error } = useSelector((state) => state.legalRequest || {});
  const [adminAdvocates, setAdminAdvocates] = useState([]);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const SIZE = 10;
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

    dispatch(
      assignLawyerRequest({
        id: assigningRequest.id,
        lawyer_id: Number(selectedLawyerId),
      })
    );
    showToast('Advocate assigned successfully!', 'success');
    setAssigningRequest(null);
  };

  const handleStatusChange = (id, status) => {
    dispatch(updateRequestStatusRequest({ id, status }));
  };

  const safeRequests = Array.isArray(requests) ? requests : [];
  const safeLawyers = Array.isArray(adminAdvocates) ? adminAdvocates : [];

  return (
    <DashboardLayout title="Legal Assistance Intake Pipeline">
      <div className="space-y-6">
        {/* Controls */}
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

        {/* Requests Table / Cards */}
        {loading ? (
          <LoadingSpinner text="Fetching legal requests intake..." />
        ) : safeRequests.length === 0 ? (
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">
            No legal requests match filter criteria.
          </div>
        ) : (
          <div className="space-y-4">
            {safeRequests.map((req) => (
              <div
                key={req.id}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-lg border border-amber-500/20">
                        {req.request_number}
                      </span>
                      <select
                        value={req.status}
                        onChange={(e) => handleStatusChange(req.id, e.target.value)}
                        className="px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-900 dark:text-white"
                      >
                        <option value="NEW">NEW</option>
                        <option value="UNDER_REVIEW">UNDER REVIEW</option>
                        <option value="LAWYER_ASSIGNED">LAWYER ASSIGNED</option>
                        <option value="IN_PROGRESS">IN PROGRESS</option>
                        <option value="RESOLVED">RESOLVED</option>
                        <option value="CLOSED">CLOSED</option>
                      </select>
                      {req.is_urgent && <Badge variant="danger" size="xs">Urgent</Badge>}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif">{req.title}</h3>
                  </div>

                  <span className="text-xs text-slate-400 font-mono">
                    {new Date(req.created_at).toLocaleDateString('en-IN')}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 dark:text-slate-300">
                  <div>
                    <span className="text-slate-400 block mb-0.5">Complainant / Client:</span>
                    <span className="font-bold text-slate-900 dark:text-white">{req.client?.user?.full_name || req.contact_name}</span>
                    <span className="block text-slate-500 font-mono text-[11px]">{req.contact_phone || req.client?.user?.phone}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">Discipline & Location:</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{req.category?.name}</span>
                    <span className="block text-slate-500">{req.city}, {req.state}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">Assigned Advocate:</span>
                    {req.assignedLawyer ? (
                      <span className="font-bold text-emerald-600 dark:text-emerald-400 block">
                        {req.assignedLawyer.user?.full_name}
                      </span>
                    ) : (
                      <span className="text-amber-600 dark:text-amber-400 font-semibold block">Unassigned</span>
                    )}
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 leading-relaxed font-serif">
                  {req.description}
                </p>

                {/* Assignment & Management Actions */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {req.has_fir && <Badge variant="warning" size="xs">FIR Logged</Badge>}
                    {req.has_court_case && <Badge variant="info" size="xs">Court Case Exists</Badge>}
                    {req.has_legal_notice && <Badge variant="default" size="xs">Legal Notice Exchanged</Badge>}
                  </div>

                  <Button
                    onClick={() => handleOpenAssignModal(req)}
                    variant="primary"
                    size="sm"
                    className="text-xs"
                  >
                    <UserCheck className="w-3.5 h-3.5 mr-1" />
                    {req.assigned_lawyer_id ? 'Reassign Advocate' : 'Assign Advocate'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />

        {/* Modal: Assign Advocate */}
        <Modal
          isOpen={!!assigningRequest}
          onClose={() => setAssigningRequest(null)}
          title={`Assign Advocate to ${assigningRequest?.request_number}`}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleAssign} className="space-y-4 text-xs pt-2">
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Select an enrolled advocate from the directory to take over representation for <strong>{assigningRequest?.contact_name}</strong>.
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
                {safeLawyers.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.user?.full_name || 'Advocate'} ({l.state_bar_council} • {l.city})
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
              <Button type="button" onClick={() => setAssigningRequest(null)} variant="secondary" size="sm">
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" className="font-bold">
                Confirm Assignment
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default AdminLegalRequests;
