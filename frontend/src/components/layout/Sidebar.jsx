import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Calendar,
  FolderLock,
  User,
  Users,
  ShieldCheck,
  Layers,
  BookOpen,
  History,
  Settings,
  Clock,
  LogOut,
  Scale
} from 'lucide-react';

const Sidebar = ({ role = 'CLIENT', onLinkClick }) => {
  const getNavItems = () => {
    switch (role) {
      case 'OWNER':
      case 'ADMIN':
        return [
          { name: 'Executive Overview', path: '/admin/dashboard', icon: LayoutDashboard },
          { name: 'User Management', path: '/admin/users', icon: Users },
          { name: 'Advocate Verifications', path: '/admin/lawyer-verification', icon: ShieldCheck },
          { name: 'Statutory Laws Studio', path: '/admin/laws', icon: Scale },
          { name: 'Articles Studio', path: '/admin/articles', icon: BookOpen },
          { name: 'Legal Categories', path: '/admin/categories', icon: Layers },
          { name: 'Founder Profile CMS', path: '/admin/founder', icon: User },
          { name: 'Legal Assistance Requests', path: '/admin/requests', icon: FileText },
          { name: 'Cases Pipeline', path: '/admin/cases', icon: Briefcase },
          { name: 'Audit Trail Logs', path: '/admin/audit-logs', icon: History },
          { name: 'Platform Settings & Fees', path: '/admin/settings', icon: Settings },
        ];

      case 'ADVOCATE':
      case 'LAWYER':
        return [
          { name: 'Chamber Dashboard', path: '/advocate/dashboard', icon: LayoutDashboard },
          { name: 'Assigned Requests', path: '/advocate/requests', icon: FileText },
          { name: 'Active Court Cases', path: '/advocate/cases', icon: Briefcase },
          { name: 'Consultations', path: '/advocate/appointments', icon: Calendar },
          { name: 'Availability Slots', path: '/advocate/availability', icon: Clock },
          { name: 'Document Vault', path: '/advocate/documents', icon: FolderLock },
          { name: 'Bar Profile & Credentials', path: '/advocate/profile', icon: User },
        ];

      case 'CLIENT':
      default:
        return [
          { name: 'Client Dashboard', path: '/app/dashboard', icon: LayoutDashboard },
          { name: 'My Legal Requests', path: '/app/legal-requests', icon: FileText },
          { name: 'My Cases', path: '/app/cases', icon: Briefcase },
          { name: 'Appointments', path: '/app/appointments', icon: Calendar },
          { name: 'Secure Documents', path: '/app/documents', icon: FolderLock },
          { name: 'My Profile', path: '/app/profile', icon: User },
        ];
    }
  };

  const navItems = getNavItems();

  return (
    <aside className="w-64 bg-slate-950 text-slate-300 flex flex-col h-full border-r border-slate-800">
      {/* Sidebar Header */}
      <div className="h-20 flex items-center px-6 border-b border-slate-900">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-md">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <span className="text-base font-bold text-white tracking-tight font-serif">
              Legal<span className="text-amber-400">Guruji</span>
            </span>
            <span className="block text-[9px] uppercase tracking-wider text-slate-400 font-semibold">
              {role === 'OWNER' ? 'Owner Governance' : role === 'ADMIN' ? 'Admin Portal' : role === 'ADVOCATE' || role === 'LAWYER' ? 'Advocate Chamber' : 'Client Desk'}
            </span>
          </div>
        </div>
      </div>

      {/* Nav List */}
      <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onLinkClick}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`
              }
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Footer info */}
      <div className="p-4 border-t border-slate-900 text-[11px] text-slate-400 flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span> 256-Bit Encrypted
        </span>
        <span className="text-[10px] text-slate-400 font-mono">v2.0</span>
      </div>
    </aside>
  );
};

export default Sidebar;
