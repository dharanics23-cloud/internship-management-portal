import React from 'react';
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from 'react-router-dom';
import './App.css';
import LoginPage from './pages/LoginPage.jsx';
import InternshipDetailPage from './pages/InternshipDetailPage.jsx';
import AdminStudentDetailPage from './pages/AdminStudentDetailPage.jsx';
import { useAuth } from './context/AuthContext.jsx';
import StudentLayout from './pages/StudentLayout.jsx';
import MyInternshipsPage from './pages/MyInternshipsPage.jsx';
import AddInternshipForm from './components/AddInternshipForm.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import AdminLayout from './pages/AdminLayout.jsx';

const App = () => {
  const { user } = useAuth();

  const router = createBrowserRouter([
    {
      path: '/',
      element: user ? (
        user.role === 'admin' ? (
          <Navigate to="/dashboard/admin" />
        ) : (
          <Navigate to="/dashboard" />
        )
      ) : (
        <Navigate to="/login" />
      ),
    },
    {
      path: '/login',
      element: user ? <Navigate to="/" /> : <LoginPage />,
    },
    {
      path: '/dashboard',
      element: user && user.role === 'student' ? <StudentLayout /> : <Navigate to="/login" />,
      children: [
        { index: true, element: <MyInternshipsPage /> },
        { path: 'add-internship', element: <AddInternshipForm /> },
        { path: 'internship/:id', element: <InternshipDetailPage /> },
      ],
    },
    {
      path: '/dashboard/admin',
      element: user && user.role === 'admin' ? <AdminLayout /> : <Navigate to="/login" />,
      children: [
        { index: true, element: <AdminDashboard /> },
        { path: 'student/:id', element: <AdminStudentDetailPage /> },
        { path: 'internship/:id', element: <InternshipDetailPage /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;