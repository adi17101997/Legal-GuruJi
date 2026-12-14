import React from 'react';
import ClientDashboard from '../pages/client/ClientDashboard';
import ClientLegalRequests from '../pages/client/ClientLegalRequests';
import ClientLegalRequestDetail from '../pages/client/ClientLegalRequestDetail';
import ClientCases from '../pages/client/ClientCases';
import ClientCaseDetail from '../pages/client/ClientCaseDetail';
import ClientAppointments from '../pages/client/ClientAppointments';
import ClientDocuments from '../pages/client/ClientDocuments';
import ClientProfile from '../pages/client/ClientProfile';
import LawyerDashboard from '../pages/lawyer/LawyerDashboard';
import LawyerRequests from '../pages/lawyer/LawyerRequests';
import LawyerCases from '../pages/lawyer/LawyerCases';
import LawyerCaseDetail from '../pages/lawyer/LawyerCaseDetail';
import LawyerAppointments from '../pages/lawyer/LawyerAppointments';
import LawyerDocuments from '../pages/lawyer/LawyerDocuments';
import LawyerProfile from '../pages/lawyer/LawyerProfile';
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminUsers from '../pages/admin/AdminUsers';
import AdminLawyerVerification from '../pages/admin/AdminLawyerVerification';
import AdminLawsStudio from '../pages/admin/AdminLawsStudio';
import AdminFounderCMS from '../pages/admin/AdminFounderCMS';
import AdminLegalRequests from '../pages/admin/AdminLegalRequests';
import AdminCases from '../pages/admin/AdminCases';
import AdminCategories from '../pages/admin/AdminCategories';
import AdminArticles from '../pages/admin/AdminArticles';
import AdminCourses from '../pages/admin/AdminCourses';
import AdminAuditLogs from '../pages/admin/AdminAuditLogs';
import AdminSettings from '../pages/admin/AdminSettings';

export const clientRoutes = [
  { path: '/app/dashboard', element: <ClientDashboard /> },
  { path: '/app/legal-requests', element: <ClientLegalRequests /> },
  { path: '/app/legal-requests/:id', element: <ClientLegalRequestDetail /> },
  { path: '/app/cases', element: <ClientCases /> },
  { path: '/app/cases/:id', element: <ClientCaseDetail /> },
  { path: '/app/appointments', element: <ClientAppointments /> },
  { path: '/app/documents', element: <ClientDocuments /> },
  { path: '/app/profile', element: <ClientProfile /> },
];

export const advocateRoutes = [
  { path: '/advocate/dashboard', element: <LawyerDashboard /> },
  { path: '/advocate/requests', element: <LawyerRequests /> },
  { path: '/advocate/cases', element: <LawyerCases /> },
  { path: '/advocate/cases/:id', element: <LawyerCaseDetail /> },
  { path: '/advocate/appointments', element: <LawyerAppointments /> },
  { path: '/advocate/documents', element: <LawyerDocuments /> },
  { path: '/advocate/profile', element: <LawyerProfile /> },
];

export const adminRoutes = [
  { path: '/admin/dashboard', element: <AdminDashboard /> },
  { path: '/admin/users', element: <AdminUsers /> },
  { path: '/admin/lawyer-verification', element: <AdminLawyerVerification /> },
  { path: '/admin/laws', element: <AdminLawsStudio /> },
  { path: '/admin/founder', element: <AdminFounderCMS /> },
  { path: '/admin/requests', element: <AdminLegalRequests /> },
  { path: '/admin/cases', element: <AdminCases /> },
  { path: '/admin/categories', element: <AdminCategories /> },
  { path: '/admin/articles', element: <AdminArticles /> },
  { path: '/admin/courses', element: <AdminCourses /> },
  { path: '/admin/audit-logs', element: <AdminAuditLogs /> },
  { path: '/admin/settings', element: <AdminSettings /> },
];
