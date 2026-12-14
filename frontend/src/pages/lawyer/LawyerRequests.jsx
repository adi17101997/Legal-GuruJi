import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  FileText,
  Search,
  CheckCircle2,
  Briefcase,
  Clock,
  ArrowRight,
  ShieldCheck,
  Plus
} from 'lucide-react';
import {
  fetchRequestsRequest,
  updateRequestStatusRequest
} from '../../store/slices/legalRequestSlice';
import { createCaseRequest } from '../../store/slices/caseSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import FormField from '../../components/common/FormField';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';

const LawyerRequests = () => {
  const dispatch = useDispatch();
  const { requests, total, meta, loading } = useSelector((state) => state.legalRequest);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const SIZE = 10;

  // Convert to case modal state
  const [convertingRequest, setConvertingRequest] = useState(null);
  const [caseTitle, setCaseTitle] = useState('');
  const [caseDescription, setCaseDescription] = useState('');
  const [courtName, setCourtName] = useState('');
  const [filingNumber, setFilingNumber] = useState('');
  const [priority, setPriority] = useState('MEDIUM');

  useEffect(() => {
    dispatch(fetchRequestsRequest({ search, status: statusFilter, page, size: SIZE }));
  }, [dispatch, search, statusFilter, page]);

  const handleUpdateStatus = (id, status) => {
    dispatch(updateRequestStatusRequest({ id, status }));
  };

  const openConvertModal = (req) => {
    setConvertingRequest(req);
    setCaseTitle(req.title);
    setCaseDescription(req.description);
    setCourtName('');
    setFilingNumber('');
    setPriority('MEDIUM');
  };

  const handleCreateCase = (e) => {
    e.preventDefault();
    if (!convertingRequest) return;

    dispatch(
      createCaseRequest({
        legal_request_id: convertingRequest.id,
        client_id: convertingRequest.client_id,
        legal_category_id: convertingRequest.legal_category_id,
        title: caseTitle,
        description: caseDescription,
        court_name: courtName,
        case_filing_number: filingNumber,
        priority,
      })
    );

    setConvertingRequest(null);
    setTimeout(() => {
      dispatch(fetchRequestsRequest());
    }, 800);
  };

  return (
    <DashboardLayout title="Assigned Legal Assistance Requests">
      <div className="space-y-6">
        {/* Filter Controls */}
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

        {/* Requests List */}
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
              <Card key={req.id} className="p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-gold-600 dark:text-amber-300 bg-gold-50 dark:bg-amber-500/15 px-2 py-0.5 rounded border border-gold-200 dark:border-amber-500/30">
                        {req.request_number}
                      </span>
                      <Badge variant="navy" size="xs">
                        {req.status?.replace(/_/g, ' ')}
                      </Badge>
                      {req.is_urgent && <Badge variant="danger" size="xs">Urgent Matter</Badge>}
                    </div>
                    <h3 className="text-base font-bold text-navy-900 dark:text-white">{req.title}</h3>
                  </div>

                  <span className="text-xs text-slate-400">
                    Assigned: {(req.assigned_at || req.created_at || req.createdAt) ? new Date(req.assigned_at || req.created_at || req.createdAt).toLocaleDateString('en-IN') : '-'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 dark:text-slate-300">
                  <div>
                    <span className="text-slate-400 block">Client:</span>
                    <span className="font-bold text-navy-900 dark:text-white">{req.client?.user?.full_name || req.contact_name}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Contact Phone / Email:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{req.contact_phone || req.client?.user?.phone}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Jurisdiction:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{req.city}, {req.state}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed bg-slate-50 dark:bg-slate-800/70 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  {req.description}
                </p>

                {/* Advocate Action Bar */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {req.status === 'LAWYER_ASSIGNED' && (
                      <Button
                        onClick={() => handleUpdateStatus(req.id, 'CONSULTATION_PENDING')}
                        variant="secondary"
                        size="sm"
                        className="text-xs"
                      >
                        Accept & Start Consultation
                      </Button>
                    )}
                    {req.status !== 'RESOLVED' && req.status !== 'CLOSED' && (
                      <Button
                        onClick={() => handleUpdateStatus(req.id, 'RESOLVED')}
                        variant="secondary"
                        size="sm"
                        className="text-xs text-emerald-700 border-emerald-200 hover:bg-emerald-50"
                      >
                        Mark Resolved
                      </Button>
                    )}
                  </div>

                  <Button
                    onClick={() => openConvertModal(req)}
                    variant="gold"
                    size="sm"
                    className="font-bold shadow-gold text-xs"
                  >
                    <Briefcase className="w-3.5 h-3.5 mr-1" /> Convert to Formal Court Case
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />

        {/* Modal: Convert Request to Formal Court Case */}
        <Modal
          isOpen={!!convertingRequest}
          onClose={() => setConvertingRequest(null)}
          title="Convert Legal Request to Formal Court Case"
          maxWidth="max-w-xl"
        >
          <form onSubmit={handleCreateCase} className="space-y-4 text-xs">
            <p className="text-slate-500">
              This will create a formal litigation docket file for client <strong>{convertingRequest?.client?.user?.full_name}</strong> and track hearing dates.
            </p>

            <FormField
              label="Formal Case Title"
              name="caseTitle"
              value={caseTitle}
              onChange={(e) => setCaseTitle(e.target.value)}
              required
            />

            <FormField
              label="Detailed Case Description & Relief"
              name="caseDescription"
              as="textarea"
              rows={4}
              value={caseDescription}
              onChange={(e) => setCaseDescription(e.target.value)}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FormField
                label="Court / Tribunal Name"
                name="courtName"
                placeholder="e.g. High Court of Delhi"
                value={courtName}
                onChange={(e) => setCourtName(e.target.value)}
              />

              <FormField
                label="Case Filing / Suit Number"
                name="filingNumber"
                placeholder="e.g. WP(C) 1042/2026"
                value={filingNumber}
                onChange={(e) => setFilingNumber(e.target.value)}
              />
            </div>

            <FormField
              label="Case Priority"
              name="priority"
              as="select"
              options={[
                { label: 'Medium', value: 'MEDIUM' },
                { label: 'High', value: 'HIGH' },
                { label: 'Urgent', value: 'URGENT' },
                { label: 'Low', value: 'LOW' },
              ]}
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            />

            <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
              <Button type="button" onClick={() => setConvertingRequest(null)} variant="secondary" size="sm">
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" className="font-bold">
                Create Formal Case File
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default LawyerRequests;
