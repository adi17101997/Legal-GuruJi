import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  FileText,
  Briefcase,
  Calendar,
  Clock,
  ArrowRight,
  ShieldCheck,
  Video,
  AlertCircle,
  Plus
} from 'lucide-react';
import { fetchRequestsRequest } from '../../store/slices/legalRequestSlice';
import { fetchCasesRequest } from '../../store/slices/caseSlice';
import { fetchAppointmentsRequest } from '../../store/slices/appointmentSlice';
import { fetchMyLawyerProfileRequest } from '../../store/slices/lawyerSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const LawyerDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { requests = [], loading: reqLoading } = useSelector((state) => state.legalRequests || state.legalRequest || {});
  const { cases = [], loading: caseLoading } = useSelector((state) => state.cases || {});
  const { appointments = [], loading: apptLoading } = useSelector((state) => state.appointments || {});
  const { myProfile, myChamberProfile } = useSelector((state) => state.lawyer || {});
  const chamberProfile = myProfile || myChamberProfile;

  useEffect(() => {
    dispatch(fetchMyLawyerProfileRequest());
    dispatch(fetchRequestsRequest());
    dispatch(fetchCasesRequest());
    dispatch(fetchAppointmentsRequest());
  }, [dispatch]);

  const activeCases = cases.filter((c) => c.status === 'ACTIVE');
  const pendingRequests = requests.filter((r) => r.status === 'LAWYER_ASSIGNED' || r.status === 'NEW');
  const todayDate = new Date().toISOString().split('T')[0];
  const todaysAppointments = appointments.filter((a) => a.appointment_date === todayDate);

  return (
    <DashboardLayout title={`Advocate Chamber • ${user?.full_name || 'Advocate'}`}>
      <div className="space-y-8">
        {/* Verification Status Banner */}
        {chamberProfile?.verification_status !== 'VERIFIED' && (
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-between text-xs text-amber-900 shadow-xs">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
              <div>
                <span className="font-bold block">Bar Council Verification Status: {chamberProfile?.verification_status || 'PENDING'}</span>
                <span>Submit your Bar Council ID and certificate to receive verified badge and public directory bookings.</span>
              </div>
            </div>
            <Link to="/advocate/profile">
              <Button variant="secondary" size="sm" className="text-xs">
                Submit Credentials
              </Button>
            </Link>
          </div>
        )}

        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-5 border-l-4 border-l-navy-900 dark:border-l-amber-500 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                New Assigned Requests
              </span>
              <p className="text-2xl font-extrabold text-navy-900 dark:text-white mt-0.5">{pendingRequests.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-navy-50 dark:bg-amber-500/15 text-navy-900 dark:text-amber-400 flex items-center justify-center">
              <FileText className="w-5 h-5 text-gold-500" />
            </div>
          </Card>

          <Card className="p-5 border-l-4 border-l-gold-500 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                Active Court Cases
              </span>
              <p className="text-2xl font-extrabold text-navy-900 dark:text-white mt-0.5">{activeCases.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gold-50 dark:bg-amber-500/15 text-gold-600 dark:text-amber-400 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-5 border-l-4 border-l-emerald-600 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                Today's Consultations
              </span>
              <p className="text-2xl font-extrabold text-navy-900 dark:text-white mt-0.5">{todaysAppointments.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-5 border-l-4 border-l-sky-600 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                Total Consultations
              </span>
              <p className="text-2xl font-extrabold text-navy-900 dark:text-white mt-0.5">{appointments.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </Card>
        </div>

        {/* 2-Column Main Desk */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Assigned Legal Requests (7 cols) */}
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
              <Card className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                No matters assigned at this time.
              </Card>
            ) : (
              <div className="space-y-3">
                {requests.slice(0, 4).map((req) => (
                  <Card key={req.id} className="p-4 flex flex-col justify-between space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="font-mono text-xs font-bold text-gold-600 dark:text-amber-400">
                          {req.request_number}
                        </span>
                        <h4 className="text-sm font-bold text-navy-900 dark:text-white mt-0.5">{req.title}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Client: <strong className="text-slate-700 dark:text-slate-200">{req.client?.user?.full_name || req.contact_name}</strong> • {req.city}, {req.state}
                        </p>
                      </div>
                      <Badge variant="navy" size="xs">
                        {req.status?.replace(/_/g, ' ')}
                      </Badge>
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

          {/* Today's & Upcoming Schedule (5 cols) */}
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
                        <span className="font-mono text-[10px] text-slate-400 font-bold">
                          {appt.appointment_number}
                        </span>
                        <h4 className="text-xs font-bold text-navy-900 dark:text-white mt-0.5">
                          Client: {appt.client?.user?.full_name}
                        </h4>
                      </div>
                      <Badge variant="success" size="xs">
                        {appt.status}
                      </Badge>
                    </div>

                    <div className="text-xs text-slate-600 dark:text-slate-300 font-semibold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> {appt.appointment_date} at {appt.start_time} - {appt.end_time}
                    </div>

                    {appt.meeting_link && (
                      <div className="pt-2">
                        <a
                          href={appt.meeting_link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-900 text-gold-400 text-xs font-bold hover:bg-navy-950 transition-colors"
                        >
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
      </div>
    </DashboardLayout>
  );
};

export default LawyerDashboard;
