import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import Modal from '../common/Modal';
import FormField from '../common/FormField';
import Button from '../common/Button';

const SuccessBanner = ({ message }) =>
  message ? (
    <div className="p-3 mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
      <CheckCircle2 className="w-4 h-4" /> {message}
    </div>
  ) : null;

export const CreateUserModal = ({ isOpen, onClose, form, setForm, onSubmit, loading, success }) => (
  <Modal isOpen={isOpen} onClose={onClose} title="Create New User / Student / Advocate Record" maxWidth="max-w-xl">
    <SuccessBanner message={success} />
    <form onSubmit={onSubmit} className="space-y-4 pt-2 text-xs">
      <FormField label="Full Name" name="full_name" placeholder="e.g. Adv. Rohit Verma or Sneha Roy" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormField label="Email Address" name="email" type="email" placeholder="user@legalguruji.in" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <FormField label="Phone Number" name="phone" placeholder="+91 98111 22334" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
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
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          required
        />
        <FormField label="Initial Password" name="password" type="password" placeholder="Set password (default: LegalGuruji@2026)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      </div>
      {(form.role === 'ADVOCATE' || form.role === 'LAWYER') && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-3">
          <p className="font-bold text-amber-600 dark:text-amber-400 font-mono text-[11px]">Advocate Bar Council Details</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label="Bar Council Enrollment No." name="bar_council_enrollment_number" placeholder="e.g. D/1842/2018" value={form.bar_council_enrollment_number} onChange={(e) => setForm({ ...form, bar_council_enrollment_number: e.target.value })} />
            <FormField label="Years of Experience" name="experience_years" type="number" value={form.experience_years} onChange={(e) => setForm({ ...form, experience_years: e.target.value })} />
          </div>
        </div>
      )}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
        <Button type="button" onClick={onClose} variant="secondary" size="sm">Cancel</Button>
        <Button type="submit" variant="primary" size="sm" className="font-bold" disabled={loading}>
          {loading ? 'Saving...' : 'Create Account in Database'}
        </Button>
      </div>
    </form>
  </Modal>
);

export const EditUserModal = ({ isOpen, onClose, user, form, setForm, onSubmit, loading, success }) => (
  <Modal isOpen={isOpen} onClose={onClose} title={`Edit User Record: ${user?.full_name}`} maxWidth="max-w-lg">
    <SuccessBanner message={success} />
    <form onSubmit={onSubmit} className="space-y-4 pt-2 text-xs">
      <FormField label="Full Name" name="full_name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormField label="Email" name="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <FormField label="Phone" name="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormField
          label="Role"
          name="role"
          as="select"
          options={['CLIENT', 'STUDENT', 'ADVOCATE', 'LAWYER', 'ADMIN', 'OWNER'].map((v) => ({ label: v, value: v }))}
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        />
        <FormField
          label="Account Status"
          name="status"
          as="select"
          options={[{ label: 'ACTIVE', value: 'ACTIVE' }, { label: 'SUSPENDED', value: 'SUSPENDED' }]}
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        />
      </div>
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
        <Button type="button" onClick={onClose} variant="secondary" size="sm">Cancel</Button>
        <Button type="submit" variant="primary" size="sm" className="font-bold" disabled={loading}>
          {loading ? 'Updating...' : 'Save Changes in Real Time'}
        </Button>
      </div>
    </form>
  </Modal>
);
