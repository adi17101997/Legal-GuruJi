import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';
import LoadingSpinner from '../common/LoadingSpinner';

const ROLES = ['CLIENT', 'STUDENT', 'ADVOCATE', 'LAWYER', 'ADMIN', 'OWNER'];

const AdminUsersTable = ({ users, loading, onRoleChange, onStatusToggle, onEdit, onDelete }) => (
  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-2xl overflow-hidden">
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs border-collapse">
        <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 font-semibold border-b border-slate-200 dark:border-slate-800 uppercase tracking-wider text-[10px]">
          <tr>
            <th className="py-3.5 px-5">User Details</th>
            <th className="py-3.5 px-5">Contact Email &amp; Phone</th>
            <th className="py-3.5 px-5">Role (RBAC)</th>
            <th className="py-3.5 px-5">Account Status</th>
            <th className="py-3.5 px-5">Joined Date</th>
            <th className="py-3.5 px-5 text-right">Database Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
          {loading ? (
            <tr>
              <td colSpan="6" className="py-12 text-center">
                <LoadingSpinner size="sm" text="Loading user records from database..." />
              </td>
            </tr>
          ) : users.length === 0 ? (
            <tr>
              <td colSpan="6" className="py-10 text-center text-slate-400">No user records match the search filter.</td>
            </tr>
          ) : (
            users.map((u) => (
              <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                <td className="py-3.5 px-5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 font-bold flex items-center justify-center text-xs shrink-0 shadow-xs">
                      {u.full_name?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">{u.full_name}</span>
                      <span className="text-[10px] text-slate-400 font-mono">ID: #{u.id}</span>
                    </div>
                  </div>
                </td>
                <td className="py-3.5 px-5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                  <div className="font-semibold text-slate-800 dark:text-slate-200">{u.email}</div>
                  <div className="text-slate-500 dark:text-slate-400">{u.phone || 'No phone registered'}</div>
                </td>
                <td className="py-3.5 px-5">
                  <select
                    value={u.role}
                    onChange={(e) => onRoleChange(u.id, e.target.value)}
                    className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-white cursor-pointer shadow-xs"
                  >
                    {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                </td>
                <td className="py-3.5 px-5">
                  <Badge variant={u.status === 'ACTIVE' ? 'success' : 'danger'} size="xs">{u.status}</Badge>
                </td>
                <td className="py-3.5 px-5 text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                  {new Date(u.created_at || u.createdAt).toLocaleDateString('en-IN')}
                </td>
                <td className="py-3.5 px-5 text-right space-x-1.5">
                  <Button onClick={() => onEdit(u)} variant="ghost" size="sm" className="text-[11px] px-2.5 py-1 text-slate-600 dark:text-slate-300">
                    <Edit2 className="w-3.5 h-3.5 mr-1 text-amber-500" /> Edit
                  </Button>
                  <Button onClick={() => onStatusToggle(u.id, u.status)} variant={u.status === 'ACTIVE' ? 'secondary' : 'primary'} size="sm" className="text-[11px] px-2.5 py-1">
                    {u.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                  </Button>
                  <Button onClick={() => onDelete(u.id, u.full_name)} variant="danger" size="sm" className="text-[11px] px-2 py-1">
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
);

export default AdminUsersTable;
