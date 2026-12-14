import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FileText, Search } from 'lucide-react';
import { fetchRequestsRequest, updateRequestStatusRequest } from '../../store/slices/legalRequestSlice';
import { createCaseRequest } from '../../store/slices/caseSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';
import { LawyerRequestCard, ConvertCaseModal } from '../../components/lawyer/LawyerRequestComponents';

const SIZE = 10;
const EMPTY_CASE = { title: '', description: '', courtName: '', filingNumber: '', priority: 'MEDIUM' };

const LawyerRequests = () => {
  const dispatch = useDispatch();
  const { requests, total, meta, loading } = useSelector((state) => state.legalRequest);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const [convertingRequest, setConvertingRequest] = useState(null);
  const [form, setForm] = useState(EMPTY_CASE);

  useEffect(() => {
    dispatch(fetchRequestsRequest({ search, status: statusFilter, page, size: SIZE }));
  }, [dispatch, search, statusFilter, page]);

  const openConvertModal = (req) => {
    setConvertingRequest(req);
    setForm({ ...EMPTY_CASE, title: req.title, description: req.description });
  };

  const handleCreateCase = (e) => {
    e.preventDefault();
    if (!convertingRequest) return;
    dispatch(createCaseRequest({
      legal_request_id: convertingRequest.id,
      client_id: convertingRequest.client_id,
      legal_category_id: convertingRequest.legal_category_id,
      title: form.title,
      description: form.description,
      court_name: form.courtName,
      case_filing_number: form.filingNumber,
      priority: form.priority,
    }));
    setConvertingRequest(null);
    setTimeout(() => dispatch(fetchRequestsRequest()), 800);
  };

  return (
    <DashboardLayout title="Assigned Legal Assistance Requests">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search matter title or Request ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-900"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-900 cursor-pointer"
            >
              <option value="">All Statuses</option>
              <option value="LAWYER_ASSIGNED">Assigned</option>
              <option value="CONSULTATION_PENDING">Consultation Pending</option>
              <option value="IN_PROGRESS">In Progress / Active</option>
              <option value="RESOLVED">Resolved</option>
            </select>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner text="Loading assigned matters..." />
        ) : requests.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No assigned requests found"
            description="When our intake desk assigns a client matter to your chamber, it will appear here."
          />
        ) : (
          <div className="space-y-4">
            {requests.map((req) => (
              <LawyerRequestCard
                key={req.id}
                req={req}
                onUpdateStatus={(id, status) => dispatch(updateRequestStatusRequest({ id, status }))}
                onConvert={openConvertModal}
              />
            ))}
          </div>
        )}
        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />

        <ConvertCaseModal
          request={convertingRequest}
          form={form}
          setField={(k, v) => setForm((prev) => ({ ...prev, [k]: v }))}
          onClose={() => setConvertingRequest(null)}
          onSubmit={handleCreateCase}
        />
      </div>
    </DashboardLayout>
  );
};

export default LawyerRequests;
