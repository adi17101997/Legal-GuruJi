import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Users,
  Search,
  Shield,
  Ban,
  CheckCircle2,
  MoreVertical,
  Edit2,
  Plus,
  Trash2,
  UserCheck,
  GraduationCap,
  Scale,
  Crown
} from 'lucide-react';
import {
  fetchUsersRequest,
  updateUserRoleRequest,
  updateUserStatusRequest
} from '../../store/slices/adminSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import FormField from '../../components/common/FormField';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';
import api from '../../services/api';

const AdminUsers = () => {
  const dispatch = useDispatch();
  const { users, totalUsers, usersMeta, loading, successMessage, error } = useSelector((state) => state.admin);

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const SIZE = 10;

  // Modals
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionSuccess, setActionSuccess] = useState('');

  // Create Form State
  const [createForm, setCreateForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    role: 'STUDENT',
    city: 'New Delhi',
    state: 'Delhi',
    bar_council_enrollment_number: '',
    experience_years: 1,
    consultation_fee: 500,
  });

  // Edit Form State
  const [editForm, setEditForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    role: 'CLIENT',
    status: 'ACTIVE',
  });

  useEffect(() => {
    dispatch(fetchUsersRequest({ search, role: roleFilter, status: statusFilter, page, size: SIZE }));
  }, [dispatch, search, roleFilter, statusFilter, page]);

  const handleRoleChange = (userId, newRole) => {
    if (window.confirm(`Are you sure you want to change user role to ${newRole}?`)) {
      dispatch(updateUserRoleRequest({ id: userId, role: newRole }));
    }
  };

  const handleStatusToggle = (userId, currentStatus) => {
    const nextStatus = currentStatus === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    if (window.confirm(`Set user account status to ${nextStatus}?`)) {
      dispatch(updateUserStatusRequest({ id: userId, status: nextStatus }));
    }
  };

  const openEditModal = (user) => {
    setSelectedUser(user);
    setEditForm({
      full_name: user.full_name,
      email: user.email,
      phone: user.phone || '',
      role: user.role,
      status: user.status,
    });
    setEditModalOpen(true);
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    setActionSuccess('');
    try {
      await api.post('/admin/users', createForm);
      setActionSuccess('New user account created successfully in database!');
      setTimeout(() => {
        setCreateModalOpen(false);
        setActionSuccess('');
        setCreateForm({
          full_name: '',
          email: '',
          phone: '',
          password: '',
          role: 'STUDENT',
          city: 'New Delhi',
          state: 'Delhi',
          bar_council_enrollment_number: '',
          experience_years: 1,
          consultation_fee: 500,
        });
        dispatch(fetchUsersRequest({ search, role: roleFilter, status: statusFilter }));
      }, 700);
    } catch (err) {
      alert(err?.response?.data?.message || err.message || 'Failed to create user');
    } finally {
      setActionLoading(false);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!selectedUser) return;
    setActionLoading(true);
    try {
      await api.put(`/admin/users/${selectedUser.id}`, editForm);
      setActionSuccess('User details updated in database!');
      setTimeout(() => {
        setEditModalOpen(false);
        setActionSuccess('');
        setSelectedUser(null);
        dispatch(fetchUsersRequest({ search, role: roleFilter, status: statusFilter }));
      }, 700);
    } catch (err) {
      alert(err?.response?.data?.message || err.message || 'Failed to update user');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    if (window.confirm(`Permanently delete user record for "${userName}"? This cannot be undone.`)) {
      try {
        await api.delete(`/admin/users/${userId}`);
        dispatch(fetchUsersRequest({ search, role: roleFilter, status: statusFilter }));
      } catch (err) {
        alert(err?.response?.data?.message || err.message || 'Failed to delete user');
      }
    }
  };

  const safeUsers = Array.isArray(users) ? users : [];

  return (
    <DashboardLayout title="User, Student & Lawyer Database Management">
      <div className="space-y-6">
        
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 flex-1">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search by name, email, or phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-750 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-900 shadow-xs"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-750 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-900 shadow-xs cursor-pointer"
            >
              <option value="">All Roles</option>
              <option value="CLIENT">Client / Citizen</option>
              <option value="STUDENT">Law Student</option>
              <option value="ADVOCATE">Advocate / Lawyer</option>
              <option value="ADMIN">Admin</option>
              <option value="OWNER">Owner (Vijya Kashyap)</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-750 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-900 shadow-xs cursor-pointer"
            >
              <option value="">All Statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="SUSPENDED">Suspended</option>
            </select>
          </div>

          <Button
            onClick={() => setCreateModalOpen(true)}
            variant="primary"
            size="sm"
            className="font-bold shadow-lg shadow-amber-500/20 shrink-0"
          >
            <Plus className="w-4 h-4 mr-1.5" /> Add New User / Student
          </Button>
        </div>

        {/* Database Table Card */}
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
                ) : safeUsers.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-10 text-center text-slate-400">
                      No user records match the search filter.
                    </td>
                  </tr>
                ) : (
                  safeUsers.map((u) => (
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
                          onChange={(e) => handleRoleChange(u.id, e.target.value)}
                          className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-white cursor-pointer shadow-xs"
                        >
                          <option value="CLIENT">CLIENT</option>
                          <option value="STUDENT">STUDENT</option>
                          <option value="ADVOCATE">ADVOCATE</option>
                          <option value="LAWYER">LAWYER</option>
                          <option value="ADMIN">ADMIN</option>
                          <option value="OWNER">OWNER</option>
                        </select>
                      </td>
                      <td className="py-3.5 px-5">
                        <Badge variant={u.status === 'ACTIVE' ? 'success' : 'danger'} size="xs">
                          {u.status}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-5 text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                        {new Date(u.created_at || u.createdAt).toLocaleDateString('en-IN')}
                      </td>
                      <td className="py-3.5 px-5 text-right space-x-1.5">
                        <Button
                          onClick={() => openEditModal(u)}
                          variant="ghost"
                          size="sm"
                          className="text-[11px] px-2.5 py-1 text-slate-600 dark:text-slate-300"
                        >
                          <Edit2 className="w-3.5 h-3.5 mr-1 text-amber-500" /> Edit
                        </Button>
                        <Button
                          onClick={() => handleStatusToggle(u.id, u.status)}
                          variant={u.status === 'ACTIVE' ? 'secondary' : 'primary'}
                          size="sm"
                          className="text-[11px] px-2.5 py-1"
                        >
                          {u.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                        </Button>
                        <Button
                          onClick={() => handleDeleteUser(u.id, u.full_name)}
                          variant="danger"
                          size="sm"
                          className="text-[11px] px-2 py-1"
                        >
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

        <Pagination meta={usersMeta} page={page} size={SIZE} total={totalUsers} onPageChange={setPage} />

        {/* Modal: Create User */}
        <Modal
          isOpen={createModalOpen}
          onClose={() => setCreateModalOpen(false)}
          title="Create New User / Student / Advocate Record"
          maxWidth="max-w-xl"
        >
          {actionSuccess && (
            <div className="p-3 mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> {actionSuccess}
            </div>
          )}
          <form onSubmit={handleCreateSubmit} className="space-y-4 pt-2 text-xs">
            <FormField
              label="Full Name"
              name="full_name"
              placeholder="e.g. Adv. Rohit Verma or Sneha Roy"
              value={createForm.full_name}
              onChange={(e) => setCreateForm({ ...createForm, full_name: e.target.value })}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FormField
                label="Email Address"
                name="email"
                type="email"
                placeholder="user@legalguruji.in"
                value={createForm.email}
                onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                required
              />

              <FormField
                label="Phone Number"
                name="phone"
                placeholder="+91 98111 22334"
                value={createForm.phone}
                onChange={(e) => setCreateForm({ ...createForm, phone: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FormField
                label="Role (RBAC Permission)"
                name="role"
                as="select"
                options={[
                  { label: 'Law Student (STUDENT)', value: 'STUDENT' },
                  { label: 'Citizen / Client (CLIENT)', value: 'CLIENT' },
                  { label: 'Advocate / Lawyer (ADVOCATE)', value: 'ADVOCATE' },
                  { label: 'Administrator (ADMIN)', value: 'ADMIN' },
                  { label: 'Platform Owner (OWNER)', value: 'OWNER' },
                ]}
                value={createForm.role}
                onChange={(e) => setCreateForm({ ...createForm, role: e.target.value })}
                required
              />

              <FormField
                label="Initial Password"
                name="password"
                type="password"
                placeholder="Set password (default: LegalGuruji@2026)"
                value={createForm.password}
                onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })}
              />
            </div>

            {(createForm.role === 'ADVOCATE' || createForm.role === 'LAWYER') && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-3">
                <p className="font-bold text-amber-600 dark:text-amber-400 font-mono text-[11px]">
                  Advocate Bar Council Details
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField
                    label="Bar Council Enrollment No."
                    name="bar_council_enrollment_number"
                    placeholder="e.g. D/1842/2018"
                    value={createForm.bar_council_enrollment_number}
                    onChange={(e) => setCreateForm({ ...createForm, bar_council_enrollment_number: e.target.value })}
                  />
                  <FormField
                    label="Years of Experience"
                    name="experience_years"
                    type="number"
                    value={createForm.experience_years}
                    onChange={(e) => setCreateForm({ ...createForm, experience_years: e.target.value })}
                  />
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
              <Button type="button" onClick={() => setCreateModalOpen(false)} variant="secondary" size="sm">
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" className="font-bold" disabled={actionLoading}>
                {actionLoading ? 'Saving...' : 'Create Account in Database'}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Modal: Edit User */}
        <Modal
          isOpen={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          title={`Edit User Record: ${selectedUser?.full_name}`}
          maxWidth="max-w-lg"
        >
          {actionSuccess && (
            <div className="p-3 mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> {actionSuccess}
            </div>
          )}
          <form onSubmit={handleEditSubmit} className="space-y-4 pt-2 text-xs">
            <FormField
              label="Full Name"
              name="full_name"
              value={editForm.full_name}
              onChange={(e) => setEditForm({ ...editForm, full_name: e.target.value })}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FormField
                label="Email"
                name="email"
                type="email"
                value={editForm.email}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                required
              />

              <FormField
                label="Phone"
                name="phone"
                value={editForm.phone}
                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FormField
                label="Role"
                name="role"
                as="select"
                options={[
                  { label: 'CLIENT', value: 'CLIENT' },
                  { label: 'STUDENT', value: 'STUDENT' },
                  { label: 'ADVOCATE', value: 'ADVOCATE' },
                  { label: 'LAWYER', value: 'LAWYER' },
                  { label: 'ADMIN', value: 'ADMIN' },
                  { label: 'OWNER', value: 'OWNER' },
                ]}
                value={editForm.role}
                onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
              />

              <FormField
                label="Account Status"
                name="status"
                as="select"
                options={[
                  { label: 'ACTIVE', value: 'ACTIVE' },
                  { label: 'SUSPENDED', value: 'SUSPENDED' },
                ]}
                value={editForm.status}
                onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
              />
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
              <Button type="button" onClick={() => setEditModalOpen(false)} variant="secondary" size="sm">
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" className="font-bold" disabled={actionLoading}>
                {actionLoading ? 'Updating...' : 'Save Changes in Real Time'}
              </Button>
            </div>
          </form>
        </Modal>

      </div>
    </DashboardLayout>
  );
};

export default AdminUsers;
