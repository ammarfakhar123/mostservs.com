import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/common/ScrollToTop';
import ErrorBoundary from './components/common/ErrorBoundary';
import FloatingSocialDock from './components/common/FloatingSocialDock';
import DailyLimitModal from './components/common/DailyLimitModal';

// Global Animation Architecture
import {
  AnimationProvider,
  ScrollProgress,
  ToastProvider,
} from './components/animation';

// Home loads eagerly for instant First Contentful Paint; inner routes are lazy-loaded
import HomePage from './pages/HomePage';
const QualificationsHubPage = lazy(() => import('./pages/QualificationsHubPage'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const CourseDetailPage = lazy(() => import('./pages/CourseDetailPage'));
const CustomizedCoursesPage = lazy(() => import('./pages/workplace/CustomizedCoursesPage'));
const ConsultationServicesPage = lazy(() => import('./pages/workplace/ConsultationServicesPage'));
const WorkplaceFAQsPage = lazy(() => import('./pages/workplace/WorkplaceFAQsPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const TaxSecpPage = lazy(() => import('./pages/TaxSecpPage'));
const CertificateVerificationPage = lazy(() => import('./pages/CertificateVerificationPage'));
const AboutUsPage = lazy(() => import('./pages/AboutUsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function RouteLoader() {
  return (
    <div
      className="min-h-[60vh] flex items-center justify-center bg-white opacity-0"
      style={{ animation: 'mostDelayShow 0.18s ease 0.22s forwards' }}
      role="status"
      aria-label="Loading page"
    >
      <svg
        className="w-9 h-9 animate-spin"
        style={{ animationDuration: '0.75s' }}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="mostRouteLoaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F7BFF" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="16" stroke="#E2E8F0" strokeWidth="3" />
        <path
          d="M20 4 A16 16 0 0 1 36 20"
          stroke="url(#mostRouteLoaderGrad)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function AnimatedAppRoutes() {
  const location = useLocation();
  const navigate = useNavigate();
  const onOpenEnquiry = () => navigate('/contact');

  return (
    <div key={location.pathname} className="animate-fade-in flex-1 flex flex-col">
      <Suspense fallback={<RouteLoader />}>
        <Routes location={location}>
        {/* 1. Preserved Finished Homepage */}
        <Route path="/" element={<HomePage onOpenEnquiry={onOpenEnquiry} />} />

        {/* 2. Qualifications Directory & Hub */}
        <Route
          path="/qualifications"
          element={<QualificationsHubPage onOpenEnquiry={onOpenEnquiry} />}
        />

        {/* 3. Category Landing Pages (/qualifications/hse, /qualifications/cyber-security, etc.) */}
        <Route
          path="/qualifications/:categorySlug"
          element={<CategoryPage onOpenEnquiry={onOpenEnquiry} />}
        />

        {/* 4. Course Detail Pages (/qualifications/:categorySlug/:courseSlug) */}
        <Route
          path="/qualifications/:categorySlug/:courseSlug"
          element={<CourseDetailPage onOpenEnquiry={onOpenEnquiry} />}
        />

        {/* Direct convenience course route */}
        <Route
          path="/course/:courseSlug"
          element={<CourseDetailPage onOpenEnquiry={onOpenEnquiry} />}
        />

        {/* 5. Workplace Training Routes */}
        <Route
          path="/workplace-training"
          element={<CustomizedCoursesPage onOpenEnquiry={onOpenEnquiry} />}
        />
        <Route
          path="/workplace-training/customized-courses"
          element={<CustomizedCoursesPage onOpenEnquiry={onOpenEnquiry} />}
        />
        <Route
          path="/workplace-training/customize-courses"
          element={<CustomizedCoursesPage onOpenEnquiry={onOpenEnquiry} />}
        />
        <Route
          path="/workplace-training/consultation-services"
          element={<ConsultationServicesPage onOpenEnquiry={onOpenEnquiry} />}
        />
        <Route
          path="/workplace-training/faqs"
          element={<WorkplaceFAQsPage onOpenEnquiry={onOpenEnquiry} />}
        />

        {/* 6. Corporate Services */}
        <Route
          path="/services"
          element={<ServicesPage onOpenEnquiry={onOpenEnquiry} />}
        />

        {/* 7. Tax & SECP Advisory */}
        <Route
          path="/tax-secp"
          element={<TaxSecpPage onOpenEnquiry={onOpenEnquiry} />}
        />

        {/* 8. Certificate Verification Registry */}
        <Route
          path="/certificate-verification"
          element={<CertificateVerificationPage onOpenEnquiry={onOpenEnquiry} />}
        />

        {/* 9. About Us Profile */}
        <Route
          path="/about-us"
          element={<AboutUsPage onOpenEnquiry={onOpenEnquiry} />}
        />

        {/* 10. Contact Page */}
        <Route path="/contact" element={<ContactPage />} />

        {/* Fallback wildcard */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimationProvider>
        <ScrollToTop />
        <ScrollProgress />
        <ToastProvider />

        <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans selection:bg-[#0F7BFF]/20 selection:text-[#0F7BFF]">
          {/* Persistent Global Header with Mega Menu */}
          <Header />

          {/* Dynamic Route Pages with Smooth Entrance Transitions */}
          <main className="flex-1 flex flex-col">
            <ErrorBoundary>
              <AnimatedAppRoutes />
            </ErrorBoundary>
          </main>

          {/* Persistent 5-Column Agency Footer */}
          <Footer />

          {/* Floating Social Dock (Right) & Standalone WhatsApp Button (Left) */}
          <FloatingSocialDock />

          {/* Global Daily IP Rate-Limit Popup (3 enquiries/day) */}
          <DailyLimitModal />
        </div>
      </AnimationProvider>
    </BrowserRouter>
  );
}
