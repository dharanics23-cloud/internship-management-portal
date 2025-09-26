import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar.jsx';
import AdminSidebar from '../components/layout/AdminSidebar.jsx';
import './StudentDashboard.css'; // We can reuse the same layout CSS

const AdminLayout = () => {
  return (
    <div className="student-dashboard-layout">
      <AdminSidebar />
      <div className="main-content">
        <Navbar />
        <div className="content-area">
          <Outlet /> {/* Admin child routes will render here */}
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;