import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search, Plus } from 'lucide-react';
import { fetchUsersRequest, updateUserRoleRequest, updateUserStatusRequest } from '../../store/slices/adminSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Button from '../../components/common/Button';
import Pagination from '../../components/common/Pagination';
import AdminUsersTable from '../../components/admin/AdminUsersTable';
import { CreateUserModal, EditUserModal } from '../../components/admin/AdminUserModals';
import api from '../../services/api';

const EMPTY_CREATE = {
  full_name: '', email: '', phone: '', password: '', role: 'STUDENT',
  city: 'New Delhi', state: 'Delhi', bar_council_enrollment_number: '', experience_years: 1, consultation_fee: 500,
};
const SIZE = 10;

const AdminUsers = () => {
  const dispatch = useDispatch();
  const { users, totalUsers, usersMeta, loading } = useSelector((state) => state.admin);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionSuccess, setActionSuccess] = useState('');
  const [createForm, setCreateForm] = useState(EMPTY_CREATE);
  const [editForm, setEditForm] = useState({ full_name: '', email: '', phone: '', role: 'CLIENT', status: 'ACTIVE' });

  const refresh = () => dispatch(fetchUsersRequest({ search, role: roleFilter, status: statusFilter, page, size: SIZE }));

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, search, roleFilter, statusFilter, page]);

  const handleRoleChange = (id, role) => {
    if (window.confirm(`Are you sure you want to change user role to ${role}?`)) dispatch(updateUserRoleRequest({ id, role }));
  };

  const handleStatusToggle = (id, current) => {
    const status = current === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    if (window.confirm(`Set user account status to ${status}?`)) dispatch(updateUserStatusRequest({ id, status }));
  };

  const openEdit = (u) => {
    setSelectedUser(u);
    setEditForm({ full_name: u.full_name, email: u.email, phone: u.phone || '', role: u.role, status: u.status });
    setEditModalOpen(true);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    setActionSuccess('');
    try {
      await api.post('/admin/users', createForm);
      setActionSuccess('New user account created successfully in database!');
      setTimeout(() => { setCreateModalOpen(false); setActionSuccess(''); setCreateForm(EMPTY_CREATE); refresh(); }, 700);
    } catch (err) {
      alert(err?.response?.data?.message || err.message || 'Failed to create user');
    } finally {
      setActionLoading(false);
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    if (!selectedUser) return;
    setActionLoading(true);
    try {
      await api.put(`/admin/users/${selectedUser.id}`, editForm);
      setActionSuccess('User details updated in database!');
      setTimeout(() => { setEditModalOpen(false); setActionSuccess(''); setSelectedUser(null); refresh(); }, 700);
    } catch (err) {
      alert(err?.response?.data?.message || err.message || 'Failed to update user');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Permanently delete user record for "${name}"? This cannot be undone.`)) return;
    try {
      await api.delete(`/admin/users/${id}`);
      refresh();
    } catch (err) {
      alert(err?.response?.data?.message || err.message || 'Failed to delete user');
    }
  };

  return (
    <DashboardLayout title="User, Student & Lawyer Database Management">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 flex-1">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input type="text" placeholder="Search by name, email, or phone..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-750 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-900 shadow-xs" />
            </div>
            <select value={roleFilter} onChange={(e) => { setRoleFilter(e.target.value); setPage(0); }} className="px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-750 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-900 shadow-xs cursor-pointer">
              <option value="">All Roles</option>
              <option value="CLIENT">Client / Citizen</option>
              <option value="STUDENT">Law Student</option>
              <option value="ADVOCATE">Advocate / Lawyer</option>
              <option value="ADMIN">Admin</option>
              <option value="OWNER">Owner (Vijya Kashyap)</option>
            </select>
            <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(0); }} className="px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-750 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-900 shadow-xs cursor-pointer">
              <option value="">All Statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="SUSPENDED">Suspended</option>
            </select>
          </div>
          <Button onClick={() => setCreateModalOpen(true)} variant="primary" size="sm" className="font-bold shadow-lg shadow-amber-500/20 shrink-0">
            <Plus className="w-4 h-4 mr-1.5" /> Add New User / Student
          </Button>
        </div>

        <AdminUsersTable users={Array.isArray(users) ? users : []} loading={loading} onRoleChange={handleRoleChange} onStatusToggle={handleStatusToggle} onEdit={openEdit} onDelete={handleDelete} />
        <Pagination meta={usersMeta} page={page} size={SIZE} total={totalUsers} onPageChange={setPage} />

        <CreateUserModal isOpen={createModalOpen} onClose={() => setCreateModalOpen(false)} form={createForm} setForm={setCreateForm} onSubmit={handleCreate} loading={actionLoading} success={actionSuccess} />
        <EditUserModal isOpen={editModalOpen} onClose={() => setEditModalOpen(false)} user={selectedUser} form={editForm} setForm={setEditForm} onSubmit={handleEdit} loading={actionLoading} success={actionSuccess} />
      </div>
    </DashboardLayout>
  );
};

export default AdminUsers;
