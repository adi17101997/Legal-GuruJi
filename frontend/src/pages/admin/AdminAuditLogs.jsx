import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { History, Search, Shield, MessageSquare, RefreshCw } from 'lucide-react';
import { fetchAuditLogsRequest } from '../../store/slices/adminSlice';
import axiosInstance from '../../services/axiosInstance';
import DashboardLayout from '../../components/layout/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';

const SOURCE_BADGE_CLASSES = {
  CHATBOT: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  AI_ASK: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
  SEARCH: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
};

const AdminAuditLogs = () => {
  const dispatch = useDispatch();
  const { auditLogs = [], totalLogs = 0, logsMeta, loading } = useSelector((state) => state.admin || {});
  const [activeTab, setActiveTab] = useState('audit');
  const [actionFilter, setActionFilter] = useState('');
  const [auditPage, setAuditPage] = useState(0);
  const SIZE = 10;

  // Chatbot & Search History state (Admin-only)
  const [chatLogs, setChatLogs] = useState([]);
  const [chatTotal, setChatTotal] = useState(0);
  const [chatMeta, setChatMeta] = useState(null);
  const [chatPage, setChatPage] = useState(0);
  const [chatLoading, setChatLoading] = useState(false);
  const [sourceFilter, setSourceFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (activeTab === 'audit') {
      dispatch(fetchAuditLogsRequest({ action: actionFilter, page: auditPage, size: SIZE }));
    }
  }, [dispatch, actionFilter, auditPage, activeTab]);

  const loadChatSearchLogs = useCallback(async () => {
    setChatLoading(true);
    try {
      const params = { page: chatPage, size: SIZE };
      if (sourceFilter) params.source = sourceFilter;
      if (searchQuery.trim()) params.search = searchQuery.trim();
      const res = await axiosInstance.get('/admin/chat-search-logs', { params });
      const rows = Array.isArray(res?.data) ? res.data : [];
      setChatLogs(rows);
      setChatMeta(res?.meta || null);
      setChatTotal(res?.meta?.total ?? rows.length);
    } catch {
      setChatLogs([]);
      setChatMeta(null);
      setChatTotal(0);
    } finally {
      setChatLoading(false);
    }
  }, [sourceFilter, searchQuery, chatPage]);

  useEffect(() => {
    if (activeTab === 'chat-search') {
      loadChatSearchLogs();
    }
  }, [activeTab, loadChatSearchLogs]);

  const safeLogs = Array.isArray(auditLogs) ? auditLogs : [];

  return (
    <DashboardLayout title="System Security, Chatbot & Search Logs">
      <div className="space-y-6">
        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('audit')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'audit'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            System Audit Logs
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('chat-search')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'chat-search'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Chatbot & Search History
          </button>
        </div>

        {activeTab === 'audit' ? (
          <>
            {/* Audit Filter */}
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

            {/* Audit Table */}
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

            <Pagination meta={logsMeta} page={auditPage} size={SIZE} total={totalLogs} onPageChange={setAuditPage} />
          </>
        ) : (
          <>
            {/* Chatbot & Search History Filters */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search query, email, category..."
                    className="pl-9 pr-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-750 text-xs text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 w-64"
                  />
                </div>

                <select
                  value={sourceFilter}
                  onChange={(e) => setSourceFilter(e.target.value)}
                  className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-750 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-900 cursor-pointer"
                >
                  <option value="">All Sources</option>
                  <option value="CHATBOT">Chatbot</option>
                  <option value="AI_ASK">AI Legal Q&A</option>
                  <option value="SEARCH">Global Search</option>
                </select>

                <button
                  type="button"
                  onClick={loadChatSearchLogs}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-750 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:border-amber-500/50 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Refresh
                </button>
              </div>

              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                Total logged queries: <strong>{chatTotal}</strong>
              </span>
            </div>

            {/* Chatbot & Search History Table */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 font-semibold border-b border-slate-200 dark:border-slate-800 uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-3.5 px-4">Timestamp</th>
                      <th className="py-3.5 px-4">User / Role</th>
                      <th className="py-3.5 px-4">Source</th>
                      <th className="py-3.5 px-4">Query / Question</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4">Response Summary</th>
                      <th className="py-3.5 px-4">IP Address</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-[12px]">
                    {chatLoading ? (
                      <tr>
                        <td colSpan="7" className="py-12 text-center">
                          <LoadingSpinner size="sm" text="Loading chatbot & search history..." />
                        </td>
                      </tr>
                    ) : chatLogs.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="py-8 text-center text-slate-400 text-xs">
                          No chatbot or search queries logged yet.
                        </td>
                      </tr>
                    ) : (
                      chatLogs.map((entry) => (
                        <tr key={entry.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                          <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400 whitespace-nowrap font-mono text-[11px]">
                            {new Date(entry.created_at).toLocaleString('en-IN')}
                          </td>
                          <td className="py-3.5 px-4 text-slate-800 dark:text-slate-200">
                            <div className="font-medium">
                              {entry.user?.full_name || entry.user_email || 'Guest Visitor'}
                            </div>
                            <div className="text-[10px] text-slate-400 font-mono">
                              {entry.user_role || entry.user?.role || 'GUEST'}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-[11px] font-bold whitespace-nowrap">
                            <span
                              className={`px-2 py-0.5 rounded-md border ${
                                SOURCE_BADGE_CLASSES[entry.source] || 'bg-slate-500/10 text-slate-500 border-slate-500/20'
                              }`}
                            >
                              {entry.source}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-900 dark:text-slate-100 max-w-xs break-words font-medium">
                            {entry.query}
                          </td>
                          <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                            {entry.classified_category || '-'}
                          </td>
                          <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400 max-w-sm truncate" title={entry.response_summary || ''}>
                            {entry.response_summary || '-'}
                          </td>
                          <td className="py-3.5 px-4 text-slate-400 font-mono text-[11px] whitespace-nowrap">
                            {entry.ip_address || '127.0.0.1'}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <Pagination meta={chatMeta} page={chatPage} size={SIZE} total={chatTotal} onPageChange={setChatPage} />
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AdminAuditLogs;
