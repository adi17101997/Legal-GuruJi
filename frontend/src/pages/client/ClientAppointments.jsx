import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Video, Phone, CheckCircle2, XCircle, Search, User } from 'lucide-react';
import { fetchAppointmentsRequest, updateAppointmentStatusRequest } from '../../store/slices/appointmentSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';

const ClientAppointments = () => {
  const dispatch = useDispatch();
  const { appointments, total, meta, loading } = useSelector((state) => state.appointments);
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const SIZE = 10;

  useEffect(() => {
    dispatch(fetchAppointmentsRequest({ status: statusFilter, page, size: SIZE }));
  }, [dispatch, statusFilter, page]);

  const handleCancel = (id) => {
    if (window.confirm('Are you sure you want to cancel this consultation appointment?')) {
      dispatch(
        updateAppointmentStatusRequest({
          id,
          status: 'CANCELLED',
          cancellation_reason: 'Cancelled by client request',
        })
      );
    }
  };

  return (
    <DashboardLayout title="My Legal Consultations">
      <div className="space-y-6">
        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-900 max-w-xs cursor-pointer"
          >
            <option value="">All Consultations</option>
            <option value="REQUESTED">Requested</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>

          <Link to="/lawyers">
            <Button variant="gold" size="sm" className="font-bold shadow-gold">
              Book New Consultation
            </Button>
          </Link>
        </div>

        {/* Appointment Cards */}
        {loading ? (
          <LoadingSpinner text="Loading your consultation appointments..." />
        ) : appointments.length === 0 ? (
          <EmptyState
            icon={Calendar}
            title="No consultation bookings found"
            description="Browse our verified advocates directory to schedule a 30-minute legal advice session."
            actionLabel="Find Advocates"
            onAction={() => window.location.assign('/lawyers')}
          />
        ) : (
          <div className="space-y-4">
            {appointments.map((appt) => (
              <Card key={appt.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-navy-900 dark:text-amber-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                      {appt.appointment_number}
                    </span>
                    <Badge
                      variant={
                        appt.status === 'CONFIRMED'
                          ? 'success'
                          : appt.status === 'COMPLETED'
                          ? 'default'
                          : appt.status === 'CANCELLED'
                          ? 'danger'
                          : 'gold'
                      }
                      size="xs"
                    >
                      {appt.status}
                    </Badge>
                    <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                      {appt.consultation_type === 'ONLINE_VIDEO' ? (
                        <Video className="w-3.5 h-3.5 text-navy-900" />
                      ) : (
                        <Phone className="w-3.5 h-3.5 text-navy-900" />
                      )}
                      {appt.consultation_type?.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-navy-900">
                    Advocate: {appt.lawyer?.user?.full_name}
                  </h3>

                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="font-semibold text-slate-800 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> {appt.appointment_date} at {appt.start_time} - {appt.end_time}
                    </span>
                    {appt.notes && <span className="text-slate-400 truncate max-w-xs">Agenda: {appt.notes}</span>}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 border-t md:border-t-0 pt-3 md:pt-0">
                  {appt.meeting_link && appt.status === 'CONFIRMED' && (
                    <a
                      href={appt.meeting_link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy-900 text-gold-400 text-xs font-bold hover:bg-navy-950 transition-colors shadow-xs"
                    >
                      <Video className="w-4 h-4" /> Join Video Room
                    </a>
                  )}

                  {appt.status !== 'CANCELLED' && appt.status !== 'COMPLETED' && (
                    <Button
                      onClick={() => handleCancel(appt.id)}
                      variant="secondary"
                      size="sm"
                      className="text-xs text-rose-600 border-rose-200 hover:bg-rose-50"
                    >
                      Cancel
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />
      </div>
    </DashboardLayout>
  );
};

export default ClientAppointments;
