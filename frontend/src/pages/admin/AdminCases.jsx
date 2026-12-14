import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Briefcase, Search, Calendar, User, ArrowRight } from 'lucide-react';
import { fetchCasesRequest } from '../../store/slices/caseSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';

const AdminCases = () => {
  const dispatch = useDispatch();
  const { cases = [], total = 0, meta, loading } = useSelector((state) => state.cases || {});
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const SIZE = 10;

  useEffect(() => {
    dispatch(fetchCasesRequest({ search, status: statusFilter, page, size: SIZE }));
  }, [dispatch, search, statusFilter, page]);

  const safeCases = Array.isArray(cases) ? cases : [];

  return (
    <DashboardLayout title="Master Cases Registry">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 flex-1">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search case number, party or court..."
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
              <option value="">All Statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="ON_HOLD">On Hold</option>
              <option value="RESOLVED">Resolved</option>
              <option value="CLOSED">Closed</option>
            </select>
          </div>
        </div>

        {/* Table / Cards */}
        {loading ? (
          <LoadingSpinner text="Fetching court dockets..." />
        ) : safeCases.length === 0 ? (
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">
            No cases match the filter.
          </div>
        ) : (
          <div className="space-y-4">
            {safeCases.map((c) => (
              <div
                key={c.id}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-3.5 transition-all hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="font-mono text-xs font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
                        {c.case_number}
                      </span>
                      <Badge variant={c.status === 'ACTIVE' ? 'success' : 'default'} size="xs">
                        {c.status}
                      </Badge>
                      <Badge variant="default" size="xs">
                        {c.priority} Priority
                      </Badge>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif">{c.title}</h3>
                  </div>

                  {c.next_hearing_date && (
                    <span className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 px-3 py-1 rounded-xl font-semibold border border-amber-500/20 font-mono">
                      Hearing: {c.next_hearing_date}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs text-slate-600 dark:text-slate-300 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-slate-400 block mb-0.5">Client:</span>
                    <span className="font-bold text-slate-900 dark:text-white">{c.client?.user?.full_name}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">Counsel:</span>
                    <span className="font-bold text-slate-900 dark:text-white">{c.lawyer?.user?.full_name}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">Court:</span>
                    <span className="text-slate-800 dark:text-slate-200">{c.court_name || 'Tribunal Pending'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">Filing / Suit:</span>
                    <span className="font-mono text-slate-800 dark:text-slate-200">{c.case_filing_number || 'N/A'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />
      </div>
    </DashboardLayout>
  );
};

export default AdminCases;
