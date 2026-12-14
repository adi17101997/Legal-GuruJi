import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FileText, Briefcase, Calendar, GraduationCap, Clock, Plus, Video } from 'lucide-react';
import { fetchRequestsRequest } from '../../store/slices/legalRequestSlice';
import { fetchCasesRequest } from '../../store/slices/caseSlice';
import { fetchAppointmentsRequest } from '../../store/slices/appointmentSlice';
import { fetchMyLearningRequest } from '../../store/slices/courseSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import LegalAssistantChat from '../../components/client/LegalAssistantChat';
import ClientIssueCard from '../../components/client/ClientIssueCard';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const ClientDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { requests = [], loading: reqLoading } = useSelector((state) => state.legalRequests || state.legalRequest || {});
  const { cases = [] } = useSelector((state) => state.cases || {});
  const { appointments = [], loading: apptLoading } = useSelector((state) => state.appointments || {});
  const { myLearning = [] } = useSelector((state) => state.courses || {});

  useEffect(() => {
    dispatch(fetchRequestsRequest());
    dispatch(fetchCasesRequest());
    dispatch(fetchAppointmentsRequest());
    dispatch(fetchMyLearningRequest());
  }, [dispatch]);

  const activeRequests = requests.filter((r) => r.status !== 'RESOLVED' && r.status !== 'CLOSED');
  const activeCases = cases.filter((c) => c.status === 'ACTIVE');
  const upcomingAppointments = appointments.filter((a) => a.status === 'CONFIRMED' || a.status === 'REQUESTED');

  const kpis = [
    { label: 'Raised Issues', value: activeRequests.length, border: 'border-l-navy-900 dark:border-l-amber-500', bg: 'bg-navy-50 dark:bg-amber-500/15 text-navy-900 dark:text-amber-400', Icon: FileText },
    { label: 'Active Cases', value: activeCases.length, border: 'border-l-gold-500', bg: 'bg-gold-50 dark:bg-amber-500/15 text-gold-600 dark:text-amber-400', Icon: Briefcase },
    { label: 'Upcoming Consultations', value: upcomingAppointments.length, border: 'border-l-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400', Icon: Calendar },
    { label: 'Enrolled Courses', value: myLearning.length, border: 'border-l-sky-600', bg: 'bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400', Icon: GraduationCap },
  ];

  return (
    <DashboardLayout title={`Welcome back, ${user?.full_name?.split(' ')[0] || 'Client'}`}>
      <div className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map(({ label, value, border, bg, Icon }) => (
            <Card key={label} className={`p-5 border-l-4 ${border} flex items-center justify-between`}>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">{label}</span>
                <p className="text-2xl font-extrabold text-navy-900 dark:text-white mt-0.5">{value}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}><Icon className="w-5 h-5" /></div>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-navy-900 to-navy-800 text-white p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg border border-navy-700">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base font-bold text-white">Need immediate legal assistance or advocate consultation?</h3>
            <p className="text-xs text-slate-300">Raise a new legal issue to get matched with a verified advocate and receive a structured Plan of Action.</p>
          </div>
          <Link to="/legal-help">
            <Button variant="gold" size="sm" className="font-bold shadow-gold flex-shrink-0">
              <Plus className="w-4 h-4 mr-1" /> Raise New Legal Issue
            </Button>
          </Link>
        </div>

        <LegalAssistantChat />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-navy-900 dark:text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-gold-500" /> My Raised Issues &amp; Plan of Action
              </h2>
              <Link to="/app/legal-requests" className="text-xs font-semibold text-navy-900 dark:text-amber-400 hover:text-gold-600">View All Issues →</Link>
            </div>
            {reqLoading ? (
              <LoadingSpinner size="sm" />
            ) : requests.length === 0 ? (
              <Card className="p-8 text-center text-xs text-slate-500 dark:text-slate-400 space-y-2">
                <p>You have not raised any legal issues yet.</p>
                <p>Use the Legal Assistant above to classify your problem, or click &ldquo;Raise New Legal Issue&rdquo;.</p>
              </Card>
            ) : (
              <div className="space-y-4">{requests.slice(0, 4).map((req) => <ClientIssueCard key={req.id} req={req} />)}</div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-navy-900 dark:text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gold-500" /> Upcoming Consultations
              </h2>
              <Link to="/app/appointments" className="text-xs font-semibold text-navy-900 dark:text-amber-400 hover:text-gold-600">All Consultations →</Link>
            </div>
            {apptLoading ? (
              <LoadingSpinner size="sm" />
            ) : upcomingAppointments.length === 0 ? (
              <Card className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                No consultations scheduled. Book a slot directly with an advocate from our directory.
              </Card>
            ) : (
              <div className="space-y-3">
                {upcomingAppointments.slice(0, 3).map((appt) => (
                  <Card key={appt.id} className="p-4 border-l-4 border-l-emerald-600 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="font-mono text-[10px] text-slate-400 font-bold">{appt.appointment_number}</span>
                        <h4 className="text-xs font-bold text-navy-900 dark:text-white mt-0.5">
                          {appt.lawyer?.user?.full_name || appt.advocate?.user?.full_name || 'Assigned Advocate'}
                        </h4>
                      </div>
                      <Badge variant="success" size="xs">{appt.status}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300 pt-1">
                      <span className="flex items-center gap-1 font-semibold">
                        <Clock className="w-3.5 h-3.5 text-slate-400" /> {appt.appointment_date} at {appt.start_time}
                      </span>
                    </div>
                    {appt.meeting_link && (
                      <div className="pt-2">
                        <a href={appt.meeting_link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-900 text-gold-400 text-xs font-bold hover:bg-navy-950 transition-colors">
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
