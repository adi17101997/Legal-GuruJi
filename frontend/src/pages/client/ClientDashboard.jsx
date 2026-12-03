import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  FileText,
  Briefcase,
  Calendar,
  GraduationCap,
  ArrowRight,
  Clock,
  Plus,
  Video,
  CheckCircle2,
  UserCheck,
  ListChecks,
} from 'lucide-react';
import { fetchRequestsRequest } from '../../store/slices/legalRequestSlice';
import { fetchCasesRequest } from '../../store/slices/caseSlice';
import { fetchAppointmentsRequest } from '../../store/slices/appointmentSlice';
import { fetchMyLearningRequest } from '../../store/slices/courseSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import LegalAssistantChat from '../../components/client/LegalAssistantChat';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

/**
 * Generates a contextual Plan of Action for each raised LegalRequest
 */
function buildIssuePlanOfAction(req) {
  const steps = [];
  if (req.is_urgent) {
    steps.push('Priority Matter: Keep all original documents, ID proof, and digital evidence ready for immediate review.');
  }
  if (req.status === 'NEW' || req.status === 'UNDER_REVIEW') {
    steps.push('Awaiting advocate assignment — you can also directly book a consultation slot from the Advocates Directory.');
  } else if (req.assignedAdvocate?.user?.full_name) {
    steps.push(`Assigned to ${req.assignedAdvocate.user.full_name} — schedule your initial strategy consultation and upload supporting files.`);
  }
  if (!req.has_legal_notice && !req.has_court_case) {
    steps.push('Step 1: Discuss sending a formal Legal Notice or pre-litigation mediation before filing in court.');
  }
  if (req.has_fir) {
    steps.push('FIR Registered: Obtain a certified FIR copy and track investigation/chargesheet progress with your advocate.');
  }
  if (req.has_court_case) {
    steps.push('Active Court Case: Track next hearing date, vakalatnama filing, and written submissions in My Cases.');
  }
  return steps;
}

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

  return (
    <DashboardLayout title={`Welcome back, ${user?.full_name?.split(' ')[0] || 'Client'}`}>
      <div className="space-y-8">
        {/* Top Summary KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-5 border-l-4 border-l-navy-900 dark:border-l-amber-500 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                Raised Issues
              </span>
              <p className="text-2xl font-extrabold text-navy-900 dark:text-white mt-0.5">{activeRequests.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-navy-50 dark:bg-amber-500/15 text-navy-900 dark:text-amber-400 flex items-center justify-center">
              <FileText className="w-5 h-5 text-gold-500" />
            </div>
          </Card>

          <Card className="p-5 border-l-4 border-l-gold-500 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                Active Cases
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
                Upcoming Consultations
              </span>
              <p className="text-2xl font-extrabold text-navy-900 dark:text-white mt-0.5">{upcomingAppointments.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
          </Card>

          <Card className="p-5 border-l-4 border-l-sky-600 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                Enrolled Courses
              </span>
              <p className="text-2xl font-extrabold text-navy-900 dark:text-white mt-0.5">{myLearning.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center">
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
              Raise a new legal issue to get matched with a verified advocate and receive a structured Plan of Action.
            </p>
          </div>
          <Link to="/legal-help">
            <Button variant="gold" size="sm" className="font-bold shadow-gold flex-shrink-0">
              <Plus className="w-4 h-4 mr-1" /> Raise New Legal Issue
            </Button>
          </Link>
        </div>

        {/* Layman Legal Assistant & Issue Classifier Chatbot */}
        <LegalAssistantChat />

        {/* 2-Column Grid: My Raised Issues + Assigned Lawyer + Plan of Action | Consultations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: My Raised Issues, Assigned Lawyer & Plan of Action (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-navy-900 dark:text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-gold-500" /> My Raised Issues &amp; Plan of Action
              </h2>
              <Link to="/app/legal-requests" className="text-xs font-semibold text-navy-900 dark:text-amber-400 hover:text-gold-600">
                View All Issues →
              </Link>
            </div>

            {reqLoading ? (
              <LoadingSpinner size="sm" />
            ) : requests.length === 0 ? (
              <Card className="p-8 text-center text-xs text-slate-500 dark:text-slate-400 space-y-2">
                <p>You have not raised any legal issues yet.</p>
                <p>Use the Legal Assistant above to classify your problem, or click &ldquo;Raise New Legal Issue&rdquo;.</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {requests.slice(0, 4).map((req) => {
                  const lawyerName = req.assignedAdvocate?.user?.full_name;
                  const planSteps = buildIssuePlanOfAction(req);
                  return (
                    <Card key={req.id} className="p-5 hover:border-slate-300 dark:hover:border-slate-700 space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] font-bold text-gold-600 dark:text-amber-400">
                              {req.request_number}
                            </span>
                            {req.category?.name && (
                              <Badge variant="info" size="xs">{req.category.name}</Badge>
                            )}
                          </div>
                          <h4 className="text-sm font-bold text-navy-900 dark:text-white mt-1">{req.title}</h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            Jurisdiction: {req.city}, {req.state}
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

                      {/* Assigned Lawyer Box */}
                      <div className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                          <UserCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>
                            <strong>Assigned Lawyer:</strong>{' '}
                            {lawyerName ? (
                              <span className="text-navy-900 dark:text-white font-semibold">{lawyerName}</span>
                            ) : (
                              <span className="text-amber-700 dark:text-amber-300 font-medium">Pending Assignment (Legal Team Reviewing)</span>
                            )}
                          </span>
                        </div>
                        {!lawyerName && (
                          <Link to="/advocates" className="text-navy-900 dark:text-amber-400 font-bold hover:text-gold-600 shrink-0">
                            Browse Lawyers
                          </Link>
                        )}
                      </div>

                      {/* Plan of Action for this Issue */}
                      <div className="px-3.5 py-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 space-y-1.5">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
                          <ListChecks className="w-3.5 h-3.5 text-emerald-500" />
                          Plan of Action
                        </div>
                        <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                          {planSteps.map((step, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                        <span className="text-slate-400">
                          Submitted: {(req.created_at || req.createdAt) ? new Date(req.created_at || req.createdAt).toLocaleDateString('en-IN') : '-'}
                        </span>
                        <Link
                          to={`/app/legal-requests/${req.id}`}
                          className="font-bold text-navy-900 dark:text-amber-400 hover:text-gold-600 inline-flex items-center"
                        >
                          Track Full Timeline <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </Link>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Upcoming Consultations (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-navy-900 dark:text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gold-500" /> Upcoming Consultations
              </h2>
              <Link to="/app/appointments" className="text-xs font-semibold text-navy-900 dark:text-amber-400 hover:text-gold-600">
                All Consultations →
              </Link>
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
                        <span className="font-mono text-[10px] text-slate-400 font-bold">
                          {appt.appointment_number}
                        </span>
                        <h4 className="text-xs font-bold text-navy-900 dark:text-white mt-0.5">
                          {appt.lawyer?.user?.full_name || appt.advocate?.user?.full_name || 'Assigned Advocate'}
                        </h4>
                      </div>
                      <Badge variant="success" size="xs">
                        {appt.status}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300 pt-1">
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
