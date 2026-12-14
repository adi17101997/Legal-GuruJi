import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Calendar, Clock, Video, Phone, CheckCircle2, XCircle, Search, User } from 'lucide-react';
import { fetchAppointmentsRequest, updateAppointmentStatusRequest } from '../../store/slices/appointmentSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';

const LawyerAppointments = () => {
  const dispatch = useDispatch();
  const { appointments, total, meta, loading } = useSelector((state) => state.appointments);
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const SIZE = 10;

  useEffect(() => {
    dispatch(fetchAppointmentsRequest({ status: statusFilter, page, size: SIZE }));
  }, [dispatch, statusFilter, page]);

  const handleUpdateStatus = (id, status) => {
    dispatch(updateAppointmentStatusRequest({ id, status }));
  };

  return (
    <DashboardLayout title="Lawyer Consultation Schedule">
      <div className="space-y-6">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-900 max-w-xs cursor-pointer"
          >
            <option value="">All Appointments</option>
            <option value="REQUESTED">Requested</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>

        {/* List */}
        {loading ? (
          <LoadingSpinner text="Loading consultation bookings..." />
        ) : appointments.length === 0 ? (
          <EmptyState
            icon={Calendar}
            title="No scheduled consultations"
            description="Client bookings made through your profile or assigned cases will appear here."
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
                  </div>

                  <h3 className="text-sm font-bold text-navy-900 dark:text-white">
                    Client: {appt.client?.user?.full_name}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> {appt.appointment_date} at {appt.start_time} - {appt.end_time}
                    </span>
                    <span>Contact: <strong>{appt.client?.user?.phone || appt.client?.user?.email}</strong></span>
                    {appt.notes && <span className="text-slate-400">Notes: {appt.notes}</span>}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2 border-t md:border-t-0 pt-3 md:pt-0">
                  {appt.meeting_link && appt.status === 'CONFIRMED' && (
                    <a
                      href={appt.meeting_link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-900 text-gold-400 text-xs font-bold hover:bg-navy-950 transition-colors"
                    >
                      <Video className="w-4 h-4" /> Start Video Room
                    </a>
                  )}

                  {appt.status === 'REQUESTED' && (
                    <Button
                      onClick={() => handleUpdateStatus(appt.id, 'CONFIRMED')}
                      variant="primary"
                      size="sm"
                      className="text-xs"
                    >
                      Confirm
                    </Button>
                  )}

                  {appt.status === 'CONFIRMED' && (
                    <Button
                      onClick={() => handleUpdateStatus(appt.id, 'COMPLETED')}
                      variant="secondary"
                      size="sm"
                      className="text-xs text-emerald-700 border-emerald-200 hover:bg-emerald-50"
                    >
                      Mark Completed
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

export default LawyerAppointments;
