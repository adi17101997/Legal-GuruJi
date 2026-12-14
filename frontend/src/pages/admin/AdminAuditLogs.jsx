import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Shield, MessageSquare } from 'lucide-react';
import { fetchAuditLogsRequest } from '../../store/slices/adminSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import AuditLogsTable from '../../components/admin/AuditLogsTable';
import ChatSearchLogsTab from '../../components/admin/ChatSearchLogsTab';

const SIZE = 10;

const AdminAuditLogs = () => {
  const dispatch = useDispatch();
  const { auditLogs = [], totalLogs = 0, logsMeta, loading } = useSelector((state) => state.admin || {});
  const [activeTab, setActiveTab] = useState('audit');
  const [actionFilter, setActionFilter] = useState('');
  const [auditPage, setAuditPage] = useState(0);

  useEffect(() => {
    if (activeTab === 'audit') {
      dispatch(fetchAuditLogsRequest({ action: actionFilter, page: auditPage, size: SIZE }));
    }
  }, [dispatch, actionFilter, auditPage, activeTab]);

  return (
    <DashboardLayout title="System Security, Chatbot & Search Logs">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          {[
            { id: 'audit', label: 'System Audit Logs', icon: Shield },
            { id: 'chat-search', label: 'Chatbot & Search History', icon: MessageSquare },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === id
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40'
              }`}
            >
              <Icon className="w-3.5 h-3.5" /> {label}
            </button>
          ))}
        </div>

        {activeTab === 'audit' ? (
          <AuditLogsTable
            logs={Array.isArray(auditLogs) ? auditLogs : []}
            totalLogs={totalLogs}
            logsMeta={logsMeta}
            loading={loading}
            actionFilter={actionFilter}
            setActionFilter={setActionFilter}
            auditPage={auditPage}
            setAuditPage={setAuditPage}
            size={SIZE}
          />
        ) : (
          <ChatSearchLogsTab size={SIZE} />
        )}
      </div>
    </DashboardLayout>
  );
};

export default AdminAuditLogs;
