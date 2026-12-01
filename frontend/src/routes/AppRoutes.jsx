import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layout
import PublicLayout from '../components/layout/PublicLayout';

// Public Pages
import HomePage from '../pages/public/HomePage';
import AboutPage from '../pages/public/AboutPage';
import FounderPage from '../pages/public/FounderPage';
import AdvocateRegisterPage from '../pages/public/AdvocateRegisterPage';
import AdvocatesPage from '../pages/public/AdvocatesPage';
import AdvocateDetailPage from '../pages/public/AdvocateDetailPage';
import LawsPage from '../pages/public/LawsPage';
import LawDetailPage from '../pages/public/LawDetailPage';
import SectionDetailPage from '../pages/public/SectionDetailPage';
import ArticlesPage from '../pages/public/ArticlesPage';
import ArticleDetailPage from '../pages/public/ArticleDetailPage';
import LegalSearchPage from '../pages/public/LegalSearchPage';
import LegalHelpPage from '../pages/public/LegalHelpPage';
import CategoriesPage from '../pages/public/CategoriesPage';
import CategoryDetailPage from '../pages/public/CategoryDetailPage';
import CoursesPage from '../pages/public/CoursesPage';
import CourseDetailPage from '../pages/public/CourseDetailPage';
import LessonPage from '../pages/public/LessonPage';
import ContactPage from '../pages/public/ContactPage';
import LoginPage from '../pages/public/LoginPage';
import RegisterPage from '../pages/public/RegisterPage';

// Auth Guard
import ProtectedRoute from '../components/auth/ProtectedRoute';

// Client Pages
import ClientDashboard from '../pages/client/ClientDashboard';
import ClientLegalRequests from '../pages/client/ClientLegalRequests';
import ClientLegalRequestDetail from '../pages/client/ClientLegalRequestDetail';
import ClientCases from '../pages/client/ClientCases';
import ClientCaseDetail from '../pages/client/ClientCaseDetail';
import ClientAppointments from '../pages/client/ClientAppointments';
import ClientDocuments from '../pages/client/ClientDocuments';
import ClientProfile from '../pages/client/ClientProfile';

// Advocate Chamber Pages
import LawyerDashboard from '../pages/lawyer/LawyerDashboard';
import LawyerRequests from '../pages/lawyer/LawyerRequests';
import LawyerCases from '../pages/lawyer/LawyerCases';
import LawyerCaseDetail from '../pages/lawyer/LawyerCaseDetail';
import LawyerAppointments from '../pages/lawyer/LawyerAppointments';
import LawyerAvailability from '../pages/lawyer/LawyerAvailability';
import LawyerDocuments from '../pages/lawyer/LawyerDocuments';
import LawyerProfile from '../pages/lawyer/LawyerProfile';

// Admin Pages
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

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Pages with PublicLayout (Navbar + Footer) */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/founder" element={<FounderPage />} />
        <Route path="/advocate/register" element={<AdvocateRegisterPage />} />
        <Route path="/advocates" element={<AdvocatesPage />} />
        <Route path="/advocates/:id" element={<AdvocateDetailPage />} />
        <Route path="/lawyers" element={<Navigate to="/advocates" replace />} />
        <Route path="/lawyers/:id" element={<Navigate to="/advocates" replace />} />
        <Route path="/laws" element={<LawsPage />} />
        <Route path="/laws/:id" element={<LawDetailPage />} />
        <Route path="/laws/:lawId/sections/:sectionId" element={<SectionDetailPage />} />
        <Route path="/sections/:sectionId" element={<SectionDetailPage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/articles/:slug" element={<ArticleDetailPage />} />
        <Route path="/search" element={<LegalSearchPage />} />
        <Route path="/legal-search" element={<Navigate to="/search" replace />} />
        <Route path="/legal-help" element={<LegalHelpPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/categories/:slug" element={<CategoryDetailPage />} />
        <Route path="/legal-categories" element={<Navigate to="/categories" replace />} />
        <Route path="/legal-categories/:slug" element={<Navigate to="/categories" replace />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:id" element={<CourseDetailPage />} />
        <Route path="/courses/:courseId/lessons/:lessonId" element={<LessonPage />} />
        <Route path="/learning" element={<Navigate to="/courses" replace />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>

      {/* Standalone Auth Pages */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Client Protected Routes */}
      <Route
        path="/app/dashboard"
        element={
          <ProtectedRoute allowedRoles={['CLIENT']}>
            <ClientDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/app/legal-requests"
        element={
          <ProtectedRoute allowedRoles={['CLIENT']}>
            <ClientLegalRequests />
          </ProtectedRoute>
        }
      />
      <Route
        path="/app/legal-requests/:id"
        element={
          <ProtectedRoute allowedRoles={['CLIENT']}>
            <ClientLegalRequestDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/app/cases"
        element={
          <ProtectedRoute allowedRoles={['CLIENT']}>
            <ClientCases />
          </ProtectedRoute>
        }
      />
      <Route
        path="/app/cases/:id"
        element={
          <ProtectedRoute allowedRoles={['CLIENT']}>
            <ClientCaseDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/app/appointments"
        element={
          <ProtectedRoute allowedRoles={['CLIENT']}>
            <ClientAppointments />
          </ProtectedRoute>
        }
      />
      <Route
        path="/app/documents"
        element={
          <ProtectedRoute allowedRoles={['CLIENT']}>
            <ClientDocuments />
          </ProtectedRoute>
        }
      />
      <Route
        path="/app/profile"
        element={
          <ProtectedRoute allowedRoles={['CLIENT']}>
            <ClientProfile />
          </ProtectedRoute>
        }
      />

      {/* Advocate Chamber Protected Routes (supports /advocate/* and /lawyer/*) */}
      <Route
        path="/advocate/dashboard"
        element={
          <ProtectedRoute allowedRoles={['ADVOCATE', 'LAWYER']}>
            <LawyerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/advocate/requests"
        element={
          <ProtectedRoute allowedRoles={['ADVOCATE', 'LAWYER']}>
            <LawyerRequests />
          </ProtectedRoute>
        }
      />
      <Route
        path="/advocate/cases"
        element={
          <ProtectedRoute allowedRoles={['ADVOCATE', 'LAWYER']}>
            <LawyerCases />
          </ProtectedRoute>
        }
      />
      <Route
        path="/advocate/cases/:id"
        element={
          <ProtectedRoute allowedRoles={['ADVOCATE', 'LAWYER']}>
            <LawyerCaseDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/advocate/appointments"
        element={
          <ProtectedRoute allowedRoles={['ADVOCATE', 'LAWYER']}>
            <LawyerAppointments />
          </ProtectedRoute>
        }
      />
      <Route
        path="/advocate/availability"
        element={
          <ProtectedRoute allowedRoles={['ADVOCATE', 'LAWYER']}>
            <LawyerAvailability />
          </ProtectedRoute>
        }
      />
      <Route
        path="/advocate/documents"
        element={
          <ProtectedRoute allowedRoles={['ADVOCATE', 'LAWYER']}>
            <LawyerDocuments />
          </ProtectedRoute>
        }
      />
      <Route
        path="/advocate/profile"
        element={
          <ProtectedRoute allowedRoles={['ADVOCATE', 'LAWYER']}>
            <LawyerProfile />
          </ProtectedRoute>
        }
      />

      {/* Aliases for lawyer routes */}
      <Route path="/lawyer/*" element={<Navigate to="/advocate/dashboard" replace />} />

      {/* Admin / Owner Protected Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <AdminUsers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/lawyer-verification"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <AdminLawyerVerification />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/laws"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <AdminLawsStudio />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/founder"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <AdminFounderCMS />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/requests"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <AdminLegalRequests />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/cases"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <AdminCases />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/categories"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <AdminCategories />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/articles"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <AdminArticles />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/courses"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <AdminCourses />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/audit-logs"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <AdminAuditLogs />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <AdminSettings />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
