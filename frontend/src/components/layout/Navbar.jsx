import React from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                Internship Portal
            </div>
            <div className="navbar-profile">
                <span>Welcome, {user?.name}</span>
                <button onClick={logout} className="logout-button">Logout</button>
            </div>
        </nav>
    );
};

export default Navbar;