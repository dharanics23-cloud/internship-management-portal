import React, { useState, useEffect } from 'react';
import api from '../services/api.js';
import { Link } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setIsLoading(true);
        setError('');
        // This endpoint is protected by admin-only authorization on the backend
        const response = await api.get('/admin/students');
        setStudents(response.data);
      } catch (err) {
        console.error('Failed to fetch students:', err);
        setError(err.response?.data?.message || 'Failed to load student data.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchStudents();
  }, []);

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard-header">
        <h1>Student Overview</h1>
      </div>
      {isLoading && <p>Loading students...</p>}
      {error && <p className="form-error">{error}</p>}
      {!isLoading && !error && ( 
        <div className="student-card-grid">
          {students.length > 0 ? (
            students.map((student) => (
              <div key={student.id} className="student-card">
                <Link to={`/dashboard/admin/student/${student.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'contents' }}>
                  <div className="student-info">
                    <h4>{student.name}</h4>
                    <p>{student.email}</p>
                  </div>
                  <div className="student-stats">
                    <p>{student.Internships.length} Internship(s) Submitted</p>
                  </div>
                </Link>
              </div>
            ))
          ) : (
            <p>No students have registered yet.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;