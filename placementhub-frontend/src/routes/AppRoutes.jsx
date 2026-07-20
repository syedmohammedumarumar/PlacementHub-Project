import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoutes from './PrivateRoutes';
import PublicRoutes from './PublicRoutes';
import MainLayout from '../layouts/MainLayout/MainLayout';
import AuthLayout from '../layouts/AuthLayout/AuthLayout';

// Placeholder pages
const LoginPlaceholder = () => (
  <div style={{ padding: '2rem', textAlign: 'center' }}>
    <h2>Login Page</h2>
    <p style={{ color: '#64748b' }}>Will be built in Phase 2A</p>
  </div>
);
const RegisterPlaceholder = () => (
  <div style={{ padding: '2rem', textAlign: 'center' }}>
    <h2>Register Page</h2>
    <p style={{ color: '#64748b' }}>Will be built in Phase 2B</p>
  </div>
);
const ForgotPasswordPlaceholder = () => (
  <div style={{ padding: '2rem', textAlign: 'center' }}>
    <h2>Forgot Password</h2>
    <p style={{ color: '#64748b' }}>Will be built in Phase 2C</p>
  </div>
);
const DashboardPlaceholder = () => (
  <div style={{ padding: '2rem' }}>
    <h2>Dashboard</h2>
    <p style={{ color: '#64748b' }}>Will be built in Phase 3</p>
  </div>
);
const ProfileSetupPlaceholder = () => <div style={{ padding: '2rem' }}><h2>Profile Setup</h2></div>;
const ProfilePlaceholder = () => <div style={{ padding: '2rem' }}><h2>Profile</h2></div>;
const CompaniesPlaceholder = () => <div style={{ padding: '2rem' }}><h2>Companies</h2></div>;
const CompanyDetailsPlaceholder = () => <div style={{ padding: '2rem' }}><h2>Company Details</h2></div>;
const RoadmapBeginnerPlaceholder = () => <div style={{ padding: '2rem' }}><h2>Beginner Roadmap</h2></div>;
const RoadmapCompanyPlaceholder = () => <div style={{ padding: '2rem' }}><h2>Company Roadmap</h2></div>;
const ExperiencesPlaceholder = () => <div style={{ padding: '2rem' }}><h2>Interview Experiences</h2></div>;
const CalendarPlaceholder = () => <div style={{ padding: '2rem' }}><h2>Placement Calendar</h2></div>;
const ReadinessPlaceholder = () => <div style={{ padding: '2rem' }}><h2>Readiness Score</h2></div>;
const DiscussionsPlaceholder = () => <div style={{ padding: '2rem' }}><h2>Discussions</h2></div>;
const NotFoundPage = () => (
  <div style={{ padding: '3rem', textAlign: 'center' }}>
    <h2 style={{ fontSize: '4rem' }}>404</h2>
    <p style={{ color: '#64748b' }}>Page not found.</p>
  </div>
);

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes — wrapped in AuthLayout */}
      <Route element={<PublicRoutes />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPlaceholder />} />
          <Route path="/register" element={<RegisterPlaceholder />} />
          <Route path="/forgot-password" element={<ForgotPasswordPlaceholder />} />
        </Route>
      </Route>

      {/* Private Routes — wrapped in MainLayout */}
      <Route element={<PrivateRoutes />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<DashboardPlaceholder />} />
          <Route path="/profile-setup" element={<ProfileSetupPlaceholder />} />
          <Route path="/profile" element={<ProfilePlaceholder />} />
          <Route path="/companies" element={<CompaniesPlaceholder />} />
          <Route path="/companies/:id" element={<CompanyDetailsPlaceholder />} />
          <Route path="/roadmaps/beginner" element={<RoadmapBeginnerPlaceholder />} />
          <Route path="/roadmaps/company" element={<RoadmapCompanyPlaceholder />} />
          <Route path="/experiences" element={<ExperiencesPlaceholder />} />
          <Route path="/calendar" element={<CalendarPlaceholder />} />
          <Route path="/readiness" element={<ReadinessPlaceholder />} />
          <Route path="/discussions" element={<DiscussionsPlaceholder />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
