import { Navigate, Route, Routes } from 'react-router-dom';
import AdminLayout from '../Layout/AdminLayout';
import Blogs from '../Pages/Blogs';
import Clients from '../Pages/Clients';
import Dashboard from '../Pages/Dashboard';
import Gallery from '../Pages/Gallery';
import Inquiries from '../Pages/Inquiries';
import Login from '../Pages/Login';
import Projects from '../Pages/Projects';
import Settings from '../Pages/Settings';

export default function MainRoute() {
  return (
    <Routes>
      {/* Public Auth Route */}
      <Route path="/login" element={<Login />} />

      {/* Protected Admin Layout using React Router Outlet */}
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="projects" element={<Projects />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="blogs" element={<Blogs />} />
        <Route path="clients" element={<Clients />} />
        <Route path="inquiries" element={<Inquiries />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
