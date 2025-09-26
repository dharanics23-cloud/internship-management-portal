import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar.jsx';
import Sidebar from '../components/layout/Sidebar.jsx';
import './StudentDashboard.css';

const StudentLayout = () => {
  return (
    <div className="student-dashboard-layout">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content-area">
          <Outlet /> {/* Child routes will be rendered here */}
        </div>
      </div>
    </div>
  );
};

export default StudentLayout;