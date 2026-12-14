import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FileText, Briefcase, Calendar, Clock, AlertCircle } from 'lucide-react';
import { fetchRequestsRequest } from '../../store/slices/legalRequestSlice';
import { fetchCasesRequest } from '../../store/slices/caseSlice';
import { fetchAppointmentsRequest } from '../../store/slices/appointmentSlice';
import { fetchMyLawyerProfileRequest } from '../../store/slices/lawyerSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LawyerDashboardPanels from '../../components/lawyer/LawyerDashboardPanels';

const LawyerDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { requests = [], loading: reqLoading } = useSelector((state) => state.legalRequests || state.legalRequest || {});
  const { cases = [] } = useSelector((state) => state.cases || {});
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

  const kpis = [
    { label: 'New Assigned Requests', value: pendingRequests.length, border: 'border-l-navy-900 dark:border-l-amber-500', bg: 'bg-navy-50 dark:bg-amber-500/15 text-navy-900 dark:text-amber-400', Icon: FileText },
    { label: 'Active Court Cases', value: activeCases.length, border: 'border-l-gold-500', bg: 'bg-gold-50 dark:bg-amber-500/15 text-gold-600 dark:text-amber-400', Icon: Briefcase },
    { label: "Today's Consultations", value: todaysAppointments.length, border: 'border-l-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400', Icon: Calendar },
    { label: 'Total Consultations', value: appointments.length, border: 'border-l-sky-600', bg: 'bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400', Icon: Clock },
  ];

  return (
    <DashboardLayout title={`Advocate Chamber • ${user?.full_name || 'Advocate'}`}>
      <div className="space-y-8">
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
              <Button variant="secondary" size="sm" className="text-xs">Submit Credentials</Button>
            </Link>
          </div>
        )}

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

        <LawyerDashboardPanels
          requests={requests}
          reqLoading={reqLoading}
          appointments={appointments}
          apptLoading={apptLoading}
        />
      </div>
    </DashboardLayout>
  );
};

export default LawyerDashboard;
