import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';
import { FaTachometerAlt, FaPlusSquare } from 'react-icons/fa';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <img src="https://via.placeholder.com/150x50?text=Your+Logo" alt="Company Logo" />
            </div>
            <nav className="sidebar-nav">
                <ul>
                    <li>
                        <NavLink to="/dashboard" end className={({ isActive }) => isActive ? 'active' : ''}>
                            <FaTachometerAlt className="sidebar-icon" />
                            <span>My Internships</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/dashboard/add-internship" className={({ isActive }) => isActive ? 'active' : ''}>
                            <FaPlusSquare className="sidebar-icon" />
                            <span>Add Internship</span>
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;