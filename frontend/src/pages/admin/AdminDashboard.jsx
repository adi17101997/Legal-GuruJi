import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  Users,
  ShieldCheck,
  FileText,
  Briefcase,
  Calendar,
  Layers,
  Scale,
  History,
  TrendingUp,
  Activity,
  ArrowRight,
  BookOpen
} from 'lucide-react';
import { fetchDashboardStatsRequest, fetchAuditLogsRequest } from '../../store/slices/adminSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { stats, auditLogs, loading } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchDashboardStatsRequest());
    dispatch(fetchAuditLogsRequest({ limit: 6 }));
  }, [dispatch]);

  const kpis = [
    { label: 'Total Platform Users', value: stats?.users?.total || 0, icon: Users },
    { label: 'Verified Advocates', value: stats?.advocates?.verified || stats?.lawyers?.verified || 0, icon: ShieldCheck },
    { label: 'Statutory Acts & Laws', value: stats?.statutoryKnowledge?.laws || 0, icon: Scale },
    { label: 'Decoded Sections', value: stats?.statutoryKnowledge?.sections || 0, icon: BookOpen },
    { label: 'Legal Requests Intake', value: stats?.legalAssistance?.total_requests || stats?.legalRequests?.total || 0, icon: FileText },
    { label: 'Active Court Cases', value: stats?.legalAssistance?.active_cases || stats?.cases?.active || 0, icon: Briefcase },
    { label: 'Legal Practice Domains', value: stats?.statutoryKnowledge?.categories || 26, icon: Layers },
    { label: 'Pending Verifications', value: stats?.advocates?.pending_verification || stats?.lawyers?.pending_verification || 0, icon: Activity },
  ];

  const safeAuditLogs = Array.isArray(auditLogs) ? auditLogs : [];

  return (
    <DashboardLayout title="Executive Overview & Platform Governance">
      <div className="space-y-6">
        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl flex items-center justify-between transition-all hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold font-mono">
                    {kpi.label}
                  </span>
                  <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{kpi.value}</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-white flex items-center justify-center shadow-xs">
                  <Icon className="w-5 h-5 text-amber-500" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Operations Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/admin/laws"
            className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500 dark:hover:border-amber-500 transition-all flex items-center justify-between group shadow-sm dark:shadow-xl"
          >
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 font-mono">Statutes Studio</span>
              <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">Manage Acts & Layman Sections</h4>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
          </Link>

          <Link
            to="/admin/lawyer-verification"
            className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500 dark:hover:border-amber-500 transition-all flex items-center justify-between group shadow-sm dark:shadow-xl"
          >
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 font-mono">Bar Credentials</span>
              <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">Advocate Verification Desk</h4>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
          </Link>

          <Link
            to="/admin/founder"
            className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500 dark:hover:border-amber-500 transition-all flex items-center justify-between group shadow-sm dark:shadow-xl"
          >
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 font-mono">Founder CMS</span>
              <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">Vijya Kashyap & Aditya Akash Profile</h4>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
          </Link>
        </div>

        {/* Recent Audit Logs */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <History className="w-4 h-4 text-amber-500" /> Recent Administrative Audit Trail
            </h3>
            <Link to="/admin/audit-logs" className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline">
              View All Logs →
            </Link>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {safeAuditLogs.length > 0 ? (
              safeAuditLogs.map((log) => (
                <div key={log.id} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white font-mono">{log.action}</span>
                    <span className="text-slate-500 dark:text-slate-400 ml-2">on {log.entity_name} #{log.entity_id}</span>
                  </div>
                  <span className="text-slate-400 font-mono text-[11px]">
                    {new Date(log.created_at || log.createdAt).toLocaleString()}
                  </span>
                </div>
              ))
            ) : (
              <p className="py-6 text-center text-xs text-slate-400">No recent audit log entries.</p>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
