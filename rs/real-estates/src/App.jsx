import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import PanelLayout from './components/dashboard/PanelLayout';
import { GuestRoute, ProtectedRoute } from './components/auth/RouteGuards';

const Home = lazy(() => import('./pages/Home'));
const Properties = lazy(() => import('./pages/Properties'));
const PropertyDetails = lazy(() => import('./pages/PropertyDetails'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));

const UserOverview = lazy(() => import('./pages/user/Overview'));
const SavedProperties = lazy(() => import('./pages/user/SavedProperties'));
const MyEnquiries = lazy(() => import('./pages/user/MyEnquiries'));
const MyVisits = lazy(() => import('./pages/user/MyVisits'));
const Profile = lazy(() => import('./pages/user/Profile'));

const AdminStats = lazy(() => import('./pages/admin/AdminStats'));
const AdminProperties = lazy(() => import('./pages/admin/AdminProperties'));
const AdminPropertyForm = lazy(() => import('./pages/admin/AdminPropertyForm'));
const AdminProjects = lazy(() => import('./pages/admin/AdminProjects'));
const AdminProjectForm = lazy(() => import('./pages/admin/AdminProjectForm'));
const AdminEnquiries = lazy(() => import('./pages/admin/AdminEnquiries'));
const AdminBookings = lazy(() => import('./pages/admin/AdminBookings'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="properties" element={<Properties />} />
        <Route path="properties/:slug" element={<PropertyDetails />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectDetails />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />

        <Route path="login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="register" element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="forgot-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />
        <Route path="reset-password/:token" element={<GuestRoute><ResetPassword /></GuestRoute>} />
        <Route path="profile" element={<Navigate to="/dashboard/profile" replace />} />

        <Route path="dashboard" element={<ProtectedRoute><PanelLayout kind="user" /></ProtectedRoute>}>
          <Route index element={<UserOverview />} />
          <Route path="saved" element={<SavedProperties kind="saved" />} />
          <Route path="wishlist" element={<SavedProperties kind="wishlist" />} />
          <Route path="enquiries" element={<MyEnquiries />} />
          <Route path="visits" element={<MyVisits />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        <Route path="admin" element={<ProtectedRoute role="admin"><PanelLayout kind="admin" /></ProtectedRoute>}>
          <Route index element={<AdminStats />} />
          <Route path="properties" element={<AdminProperties />} />
          <Route path="properties/new" element={<AdminPropertyForm />} />
          <Route path="properties/:id/edit" element={<AdminPropertyForm />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="projects/new" element={<AdminProjectForm />} />
          <Route path="projects/:id/edit" element={<AdminProjectForm />} />
          <Route path="enquiries" element={<AdminEnquiries />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="users" element={<AdminUsers />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
