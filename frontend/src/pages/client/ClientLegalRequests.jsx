import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FileText, Plus, Search, ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import { fetchRequestsRequest } from '../../store/slices/legalRequestSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';

const ClientLegalRequests = () => {
  const dispatch = useDispatch();
  const { requests, total, meta, loading } = useSelector((state) => state.legalRequest);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const SIZE = 10;

  useEffect(() => {
    dispatch(fetchRequestsRequest({ search, status: statusFilter, page, size: SIZE }));
  }, [dispatch, search, statusFilter, page]);

  return (
    <DashboardLayout title="My Legal Assistance Requests">
      <div className="space-y-6">
        {/* Top Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search by Request ID or title..."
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
              <option value="NEW">New</option>
              <option value="UNDER_REVIEW">Under Review</option>
              <option value="LAWYER_ASSIGNED">Lawyer Assigned</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="RESOLVED">Resolved</option>
              <option value="CLOSED">Closed</option>
            </select>
          </div>

          <Link to="/legal-help">
            <Button variant="gold" size="sm" className="font-bold shadow-gold">
              <Plus className="w-4 h-4 mr-1" /> New Legal Request
            </Button>
          </Link>
        </div>

        {/* Requests List */}
        {loading ? (
          <LoadingSpinner text="Fetching your legal requests..." />
        ) : requests.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No legal assistance requests found"
            description="Submit a new request to get matched with an advocate."
            actionLabel="Start Legal Request"
            onAction={() => window.location.assign('/legal-help')}
          />
        ) : (
          <div className="space-y-3">
            {requests.map((req) => (
              <Card key={req.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-gold-600 dark:text-amber-300 bg-gold-50 dark:bg-amber-500/15 px-2 py-0.5 rounded border border-gold-200 dark:border-amber-500/30">
                      {req.request_number}
                    </span>
                    <Badge
                      variant={
                        req.status === 'RESOLVED'
                          ? 'success'
                          : req.status === 'NEW'
                          ? 'gold'
                          : req.status === 'LAWYER_ASSIGNED'
                          ? 'info'
                          : 'navy'
                      }
                      size="xs"
                    >
                      {req.status?.replace(/_/g, ' ')}
                    </Badge>
                  </div>

                  <h3 className="text-sm font-bold text-navy-900 dark:text-white">{req.title}</h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <span>Category: <strong className="text-slate-700 dark:text-slate-200">{req.category?.name}</strong></span>
                    <span>Location: <strong className="text-slate-700 dark:text-slate-200">{req.city}, {req.state}</strong></span>
                    {req.assignedLawyer && (
                      <span className="text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" /> Assigned: {req.assignedLawyer?.user?.full_name}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs border-t border-slate-100 dark:border-slate-800 md:border-t-0 pt-3 md:pt-0">
                  <span className="text-slate-500 dark:text-slate-400">
                    {(req.created_at || req.createdAt)
                      ? new Date(req.created_at || req.createdAt).toLocaleDateString('en-IN')
                      : '-'}
                  </span>
                  <Link to={`/app/legal-requests/${req.id}`}>
                    <Button variant="primary" size="sm" className="text-xs">
                      View Details <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />
      </div>
    </DashboardLayout>
  );
};

export default ClientLegalRequests;
