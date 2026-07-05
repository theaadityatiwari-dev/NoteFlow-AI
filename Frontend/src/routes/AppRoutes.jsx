import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedShell, PublicShell } from '../App';
import DashboardLayout from '../layouts/DashboardLayout';
import Dashboard from '../pages/Dashboard';
import Archive from '../pages/Archive';
import Trash from '../pages/Trash';
import Profile from '../pages/Profile';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Notes from '../pages/Notes';
import Assistant from '../pages/Assistant';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public routes — guarded by PublicShell */}
      <Route element={<PublicShell />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Protected routes — guarded by ProtectedShell */}
      <Route element={<ProtectedShell />}>
        <Route element={<DashboardLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/trash" element={<Trash />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Profile />} />
          <Route path="/assistant" element={<Assistant />} />
        </Route>
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}