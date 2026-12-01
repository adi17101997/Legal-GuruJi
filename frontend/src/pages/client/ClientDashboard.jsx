import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  FileText,
  Briefcase,
  Calendar,
  FolderLock,
  GraduationCap,
  ArrowRight,
  Clock,
  Plus,
  Video,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { fetchRequestsRequest } from '../../store/slices/legalRequestSlice';
import { fetchCasesRequest } from '../../store/slices/caseSlice';
import { fetchAppointmentsRequest } from '../../store/slices/appointmentSlice';
import { fetchMyLearningRequest } from '../../store/slices/courseSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const ClientDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { requests, loading: reqLoading } = useSelector((state) => state.legalRequest);
  const { cases, loading: caseLoading } = useSelector((state) => state.cases);
  const { appointments, loading: apptLoading } = useSelector((state) => state.appointments);
  const { myLearning } = useSelector((state) => state.courses);

  useEffect(() => {
    dispatch(fetchRequestsRequest({ limit: 5 }));
    dispatch(fetchCasesRequest({ limit: 5 }));
    dispatch(fetchAppointmentsRequest({ limit: 5 }));
    dispatch(fetchMyLearningRequest());
  }, [dispatch]);

  const activeRequests = requests.filter((r) => r.status !== 'RESOLVED' && r.status !== 'CLOSED');
  const activeCases = cases.filter((c) => c.status === 'ACTIVE');
  const upcomingAppointments = appointments.filter((a) => a.status === 'CONFIRMED' || a.status === 'REQUESTED');

  return (
    <DashboardLayout title={`Welcome back, ${user?.full_name?.split(' ')[0] || 'Client'}`}>
      <div className="space-y-8">
        {/* Top Summary KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-5 border-l-4 border-l-navy-900 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                Active Requests
              </span>
              <p className="text-2xl font-extrabold text-navy-900 mt-0.5">{activeRequests.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-navy-50 text-navy-900 flex items-center justify-center">
              <FileText className="w-5 h-5 text-gold-500" />
            </div>
          </Card>

          <Card className="p-5 border-l-4 border-l-gold-500 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                Active Cases
              </span>
              <p className="text-2xl font-extrabold text-navy-900 mt-0.5">{activeCases.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gold-50 text-gold-600 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-5 border-l-4 border-l-emerald-600 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                Upcoming Consultations
              </span>
              <p className="text-2xl font-extrabold text-navy-900 mt-0.5">{upcomingAppointments.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-5 border-l-4 border-l-sky-600 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                Enrolled Courses
              </span>
              <p className="text-2xl font-extrabold text-navy-900 mt-0.5">{myLearning.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
          </Card>
        </div>

        {/* Quick Action CTA Banner */}
        <div className="bg-gradient-to-r from-navy-900 to-navy-800 text-white p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg border border-navy-700">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base font-bold text-white flex items-center justify-center sm:justify-start gap-2">
              Need immediate legal assistance or advocate consultation?
            </h3>
            <p className="text-xs text-slate-300">
              Submit a new guided matter request to get matched with an enrolled High Court / District advocate.
            </p>
          </div>
          <Link to="/legal-help">
            <Button variant="gold" size="sm" className="font-bold shadow-gold flex-shrink-0">
              <Plus className="w-4 h-4 mr-1" /> New Legal Request
            </Button>
          </Link>
        </div>

        {/* 2-Column Grid: Active Requests & Consultations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Active Legal Requests (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-navy-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-gold-500" /> Active Legal Requests
              </h2>
              <Link to="/app/legal-requests" className="text-xs font-semibold text-navy-900 hover:text-gold-600">
                View All Requests →
              </Link>
            </div>

            {reqLoading ? (
              <LoadingSpinner size="sm" />
            ) : requests.length === 0 ? (
              <Card className="p-8 text-center text-xs text-slate-500">
                No active legal assistance requests. Click "New Legal Request" to start.
              </Card>
            ) : (
              <div className="space-y-3">
                {requests.slice(0, 3).map((req) => (
                  <Card key={req.id} className="p-4 hover:border-slate-300 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <span className="font-mono text-[11px] font-bold text-gold-600">
                          {req.request_number}
                        </span>
                        <h4 className="text-sm font-bold text-navy-900 mt-0.5 line-clamp-1">{req.title}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {req.category?.name} • {req.city}, {req.state}
                        </p>
                      </div>
                      <Badge
                        variant={
                          req.status === 'RESOLVED'
                            ? 'success'
                            : req.status === 'NEW'
                            ? 'gold'
                            : req.status === 'LAWYER_ASSIGNED'
                            ? 'info'
                            : 'navy'
                        }
                        size="xs"
                      >
                        {req.status?.replace(/_/g, ' ')}
                      </Badge>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-400">
                        Submitted: {new Date(req.created_at).toLocaleDateString('en-IN')}
                      </span>
                      <Link
                        to={`/app/legal-requests/${req.id}`}
                        className="font-bold text-navy-900 hover:text-gold-600 inline-flex items-center"
                      >
                        Track Status <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Right: Upcoming Consultations (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-navy-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gold-500" /> Upcoming Consultations
              </h2>
              <Link to="/app/appointments" className="text-xs font-semibold text-navy-900 hover:text-gold-600">
                All Consultations →
              </Link>
            </div>

            {apptLoading ? (
              <LoadingSpinner size="sm" />
            ) : upcomingAppointments.length === 0 ? (
              <Card className="p-8 text-center text-xs text-slate-500">
                No consultations scheduled. Book a slot directly with an advocate from our directory.
              </Card>
            ) : (
              <div className="space-y-3">
                {upcomingAppointments.slice(0, 3).map((appt) => (
                  <Card key={appt.id} className="p-4 border-l-4 border-l-emerald-600 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="font-mono text-[10px] text-slate-400 font-bold">
                          {appt.appointment_number}
                        </span>
                        <h4 className="text-xs font-bold text-navy-900 mt-0.5">
                          {appt.lawyer?.user?.full_name}
                        </h4>
                      </div>
                      <Badge variant="success" size="xs">
                        {appt.status}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-slate-600 pt-1">
                      <span className="flex items-center gap-1 font-semibold">
                        <Clock className="w-3.5 h-3.5 text-slate-400" /> {appt.appointment_date} at {appt.start_time}
                      </span>
                    </div>

                    {appt.meeting_link && (
                      <div className="pt-2">
                        <a
                          href={appt.meeting_link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-900 text-gold-400 text-xs font-bold hover:bg-navy-950 transition-colors"
                        >
                          <Video className="w-3.5 h-3.5" /> Join Video Consultation
                        </a>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ClientDashboard;
