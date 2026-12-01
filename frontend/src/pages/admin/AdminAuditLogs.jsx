import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { History, Search, Shield, Filter, Clock } from 'lucide-react';
import { fetchAuditLogsRequest } from '../../store/slices/adminSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const AdminAuditLogs = () => {
  const dispatch = useDispatch();
  const { auditLogs = [], totalLogs = 0, loading } = useSelector((state) => state.admin || {});
  const [actionFilter, setActionFilter] = useState('');

  useEffect(() => {
    dispatch(fetchAuditLogsRequest({ action: actionFilter, limit: 50 }));
  }, [dispatch, actionFilter]);

  const safeLogs = Array.isArray(auditLogs) ? auditLogs : [];

  return (
    <DashboardLayout title="System Security & Action Audit Trail">
      <div className="space-y-6">
        {/* Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <select
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-750 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-900 max-w-xs shadow-xs cursor-pointer"
          >
            <option value="">All Action Types</option>
            <option value="AUTH_LOGIN">User Logins</option>
            <option value="REGISTER_USER">User Registrations</option>
            <option value="CREATE_REQUEST">Legal Requests</option>
            <option value="ASSIGN_LAWYER">Lawyer Assignments</option>
            <option value="UPDATE_ROLE">Role Changes</option>
            <option value="VERIFY_LAWYER">Verifications</option>
          </select>

          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
            Total immutable log records: <strong>{totalLogs}</strong>
          </span>
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 font-semibold border-b border-slate-200 dark:border-slate-800 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3.5 px-4">Timestamp</th>
                  <th className="py-3.5 px-4">Action</th>
                  <th className="py-3.5 px-4">User / Actor</th>
                  <th className="py-3.5 px-4">Entity</th>
                  <th className="py-3.5 px-4">IP Address</th>
                  <th className="py-3.5 px-4">Metadata Payload</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-mono text-[11px]">
                {loading ? (
                  <tr>
                    <td colSpan="6" className="py-12 text-center">
                      <LoadingSpinner size="sm" text="Loading security audit records..." />
                    </td>
                  </tr>
                ) : safeLogs.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-8 text-center text-slate-400 font-sans text-xs">
                      No audit records found matching criteria.
                    </td>
                  </tr>
                ) : (
                  safeLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {new Date(log.created_at).toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 font-bold">
                        <span className="bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-md border border-amber-500/20">
                          {log.action}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-800 dark:text-slate-200 font-sans">
                        {log.user ? `${log.user.full_name} (${log.user.role})` : 'Anonymous / System'}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                        {log.entity_name} #{log.entity_id || '-'}
                      </td>
                      <td className="py-3.5 px-4 text-slate-400">{log.ip_address || '127.0.0.1'}</td>
                      <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400 max-w-xs truncate">
                        {JSON.stringify(log.metadata || {})}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminAuditLogs;
