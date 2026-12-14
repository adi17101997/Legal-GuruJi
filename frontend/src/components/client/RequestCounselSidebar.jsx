import React from 'react';
import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';

const RequestCounselSidebar = ({ request }) => (
  <div className="lg:col-span-4 space-y-6">
    <Card className="p-6 space-y-4">
      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Assigned Legal Counsel</h3>
      {request.assignedLawyer ? (
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img
              src={request.assignedLawyer.user?.avatar_url || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200'}
              alt={request.assignedLawyer.user?.full_name}
              className="w-12 h-12 rounded-xl object-cover border border-slate-200"
            />
            <div>
              <h4 className="text-sm font-bold text-navy-900 dark:text-white">{request.assignedLawyer.user?.full_name}</h4>
              <Badge variant="success" size="xs">Verified Advocate</Badge>
            </div>
          </div>
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-400">Enrollment:</span>
              <span className="font-mono text-slate-800 dark:text-slate-200 font-semibold">
                {request.assignedLawyer.bar_council_enrollment_number}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Council:</span>
              <span className="text-slate-800 dark:text-slate-200">{request.assignedLawyer.state_bar_council}</span>
            </div>
          </div>
          <Link to={`/lawyers/${request.assignedLawyer.id}`}>
            <Button variant="secondary" size="sm" className="w-full mt-2 text-xs">View Full Profile</Button>
          </Link>
        </div>
      ) : (
        <div className="p-4 bg-slate-50 dark:bg-slate-800/70 rounded-xl text-center space-y-2 border border-slate-200 dark:border-slate-700">
          <Clock className="w-6 h-6 text-gold-500 mx-auto" />
          <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
            Our legal intake desk is reviewing your matter and assigning a specialized advocate.
          </p>
        </div>
      )}
    </Card>

    <Card className="p-6 space-y-3 text-xs">
      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-2">
        Jurisdiction & Subject
      </h3>
      <div className="flex justify-between">
        <span className="text-slate-400">Category:</span>
        <span className="font-bold text-navy-900 dark:text-white">{request.category?.name}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-slate-400">State:</span>
        <span className="font-semibold text-slate-800 dark:text-slate-200">{request.state}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-slate-400">City / District:</span>
        <span className="font-semibold text-slate-800 dark:text-slate-200">{request.city}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-slate-400">Submitted On:</span>
        <span className="text-slate-700 dark:text-slate-300">
          {(request.created_at || request.createdAt)
            ? new Date(request.created_at || request.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })
            : '-'}
        </span>
      </div>
    </Card>
  </div>
);

export default RequestCounselSidebar;
