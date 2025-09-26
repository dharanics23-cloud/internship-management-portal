import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';
import { FaUsers } from 'react-icons/fa';

const AdminSidebar = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <img src="https://via.placeholder.com/150x50?text=Admin+Panel" alt="Admin Panel Logo" />
            </div>
            <nav className="sidebar-nav">
                <ul>
                    <li>
                        <NavLink to="/dashboard/admin" end className={({ isActive }) => isActive ? 'active' : ''}>
                            <FaUsers className="sidebar-icon" />
                            <span>All Students</span>
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </aside>
    );
};

export default AdminSidebar;