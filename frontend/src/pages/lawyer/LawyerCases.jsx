import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Briefcase, Search, ArrowRight, Calendar, User, Clock } from 'lucide-react';
import { fetchCasesRequest } from '../../store/slices/caseSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';

const LawyerCases = () => {
  const dispatch = useDispatch();
  const { cases, total, meta, loading } = useSelector((state) => state.cases);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const SIZE = 10;

  useEffect(() => {
    dispatch(fetchCasesRequest({ search, status: statusFilter, page, size: SIZE }));
  }, [dispatch, search, statusFilter, page]);

  return (
    <DashboardLayout title="Lawyer Active Case Files">
      <div className="space-y-6">
        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search case number, suit ref or title..."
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
              <option value="ACTIVE">Active</option>
              <option value="ON_HOLD">On Hold</option>
              <option value="RESOLVED">Resolved</option>
              <option value="CLOSED">Closed</option>
            </select>
          </div>
        </div>

        {/* Case List */}
        {loading ? (
          <LoadingSpinner text="Loading cases in your chamber..." />
        ) : cases.length === 0 ? (
          <EmptyState
            icon={Briefcase}
            title="No active cases found"
            description="Convert assigned requests to formal cases to begin tracking litigation and hearings."
          />
        ) : (
          <div className="space-y-4">
            {cases.map((c) => (
              <Card key={c.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-navy-900 dark:text-amber-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700">
                      {c.case_number}
                    </span>
                    <Badge variant={c.status === 'ACTIVE' ? 'success' : 'default'} size="xs">
                      {c.status}
                    </Badge>
                    <Badge variant={c.priority === 'URGENT' ? 'danger' : 'gold'} size="xs">
                      {c.priority}
                    </Badge>
                  </div>

                  <h3 className="text-base font-bold text-navy-900 dark:text-white">{c.title}</h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <span>Client: <strong className="text-slate-700 dark:text-slate-200">{c.client?.user?.full_name}</strong></span>
                    {c.court_name && (
                      <span>Court: <strong className="text-slate-700 dark:text-slate-200">{c.court_name}</strong></span>
                    )}
                    {c.next_hearing_date && (
                      <span className="text-amber-800 font-semibold flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded">
                        <Calendar className="w-3.5 h-3.5" /> Next Hearing: {c.next_hearing_date}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 border-t md:border-t-0 pt-3 md:pt-0">
                  <Link to={`/lawyer/cases/${c.id}`}>
                    <Button variant="primary" size="sm">
                      Manage Docket <ArrowRight className="w-3.5 h-3.5 ml-1" />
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

export default LawyerCases;
