import React from 'react';
import { Navigate } from 'react-router-dom';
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

export const publicRoutes = [
  { path: '/', element: <HomePage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/founder', element: <FounderPage /> },
  { path: '/advocate/register', element: <AdvocateRegisterPage /> },
  { path: '/advocates', element: <AdvocatesPage /> },
  { path: '/advocates/:id', element: <AdvocateDetailPage /> },
  { path: '/lawyers', element: <Navigate to="/advocates" replace /> },
  { path: '/lawyers/:id', element: <Navigate to="/advocates" replace /> },
  { path: '/laws', element: <LawsPage /> },
  { path: '/laws/:id', element: <LawDetailPage /> },
  { path: '/laws/:lawId/sections/:sectionId', element: <SectionDetailPage /> },
  { path: '/sections/:sectionId', element: <SectionDetailPage /> },
  { path: '/articles', element: <ArticlesPage /> },
  { path: '/articles/:slug', element: <ArticleDetailPage /> },
  { path: '/search', element: <LegalSearchPage /> },
  { path: '/legal-search', element: <Navigate to="/search" replace /> },
  { path: '/legal-help', element: <LegalHelpPage /> },
  { path: '/categories', element: <CategoriesPage /> },
  { path: '/categories/:slug', element: <CategoryDetailPage /> },
  { path: '/legal-categories', element: <Navigate to="/categories" replace /> },
  { path: '/legal-categories/:slug', element: <Navigate to="/categories" replace /> },
  { path: '/courses', element: <CoursesPage /> },
  { path: '/courses/:id', element: <CourseDetailPage /> },
  { path: '/courses/:courseId/lessons/:lessonId', element: <LessonPage /> },
  { path: '/learning', element: <Navigate to="/courses" replace /> },
  { path: '/contact', element: <ContactPage /> },
];
