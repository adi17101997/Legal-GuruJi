import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Calendar, Clock, ArrowRight, Video } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';
import LoadingSpinner from '../common/LoadingSpinner';

const LawyerDashboardPanels = ({ requests, reqLoading, appointments, apptLoading }) => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
    <div className="lg:col-span-7 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-navy-900 dark:text-white flex items-center gap-2">
          <FileText className="w-4 h-4 text-gold-500" /> Intake Requests Assigned to You
        </h2>
        <Link to="/advocate/requests" className="text-xs font-semibold text-navy-900 dark:text-amber-400 hover:text-gold-600">
          View All Requests →
        </Link>
      </div>
      {reqLoading ? (
        <LoadingSpinner size="sm" />
      ) : requests.length === 0 ? (
        <Card className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">No matters assigned at this time.</Card>
      ) : (
        <div className="space-y-3">
          {requests.slice(0, 4).map((req) => (
            <Card key={req.id} className="p-4 flex flex-col justify-between space-y-2">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-bold text-gold-600 dark:text-amber-400">{req.request_number}</span>
                  <h4 className="text-sm font-bold text-navy-900 dark:text-white mt-0.5">{req.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Client: <strong className="text-slate-700 dark:text-slate-200">{req.client?.user?.full_name || req.contact_name}</strong> • {req.city}, {req.state}
                  </p>
                </div>
                <Badge variant="navy" size="xs">{req.status?.replace(/_/g, ' ')}</Badge>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">
                  {(req.created_at || req.createdAt) ? new Date(req.created_at || req.createdAt).toLocaleDateString('en-IN') : '-'}
                </span>
                <Link to="/advocate/requests">
                  <Button variant="primary" size="sm" className="text-xs">
                    Manage Request <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>

    <div className="lg:col-span-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-navy-900 dark:text-white flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gold-500" /> Consultation Schedule
        </h2>
        <Link to="/advocate/appointments" className="text-xs font-semibold text-navy-900 dark:text-amber-400 hover:text-gold-600">
          Full Calendar →
        </Link>
      </div>
      {apptLoading ? (
        <LoadingSpinner size="sm" />
      ) : appointments.length === 0 ? (
        <Card className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
          No consultations scheduled. Configure your weekly availability slots to accept bookings.
        </Card>
      ) : (
        <div className="space-y-3">
          {appointments.slice(0, 4).map((appt) => (
            <Card key={appt.id} className="p-4 border-l-4 border-l-navy-900 dark:border-l-amber-500 space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-[10px] text-slate-400 font-bold">{appt.appointment_number}</span>
                  <h4 className="text-xs font-bold text-navy-900 dark:text-white mt-0.5">Client: {appt.client?.user?.full_name}</h4>
                </div>
                <Badge variant="success" size="xs">{appt.status}</Badge>
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" /> {appt.appointment_date} at {appt.start_time} - {appt.end_time}
              </div>
              {appt.meeting_link && (
                <div className="pt-2">
                  <a href={appt.meeting_link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-900 text-gold-400 text-xs font-bold hover:bg-navy-950 transition-colors">
                    <Video className="w-3.5 h-3.5" /> Start Video Consultation
                  </a>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  </div>
);

export default LawyerDashboardPanels;
