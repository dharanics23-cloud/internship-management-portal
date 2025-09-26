import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import StudentDashboard from './StudentDashboard.jsx';
import AdminDashboard from './AdminDashboard.jsx';

const DashboardPage = () => {
  const { user } = useAuth();

  if (!user) {
    // This should technically not be reached due to ProtectedRoute, but it's good practice
    return <p>Loading...</p>;
  }

  // Render the appropriate dashboard based on the user's role
  return user.role === 'admin' ? <AdminDashboard /> : <StudentDashboard />;
};

export default DashboardPage;