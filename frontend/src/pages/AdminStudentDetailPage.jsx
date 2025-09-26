import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api.js';
import './AdminStudentDetailPage.css';

const AdminStudentDetailPage = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStudentDetails = async () => {
      try {
        setIsLoading(true);
        setError('');
        const response = await api.get(`/admin/students/${id}`);
        setStudent(response.data);
      } catch (err) {
        console.error('Failed to fetch student details:', err);
        setError(err.response?.data?.message || 'Failed to load student details.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchStudentDetails();
  }, [id]);

  if (isLoading) {
    return <p>Loading student details...</p>;
  }

  if (error) {
    return <p className="form-error">{error}</p>;
  }

  if (!student) {
    return <p>Student not found.</p>;
  }

  return (
    <div className="student-detail-page">
      <div className="student-profile-card">
        <h2>Student Profile</h2>
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>Email:</strong> {student.email}</p>
        <p><strong>USN:</strong> {student.usn}</p>
        <p><strong>Department:</strong> {student.department}</p>
        <p><strong>Semester:</strong> {student.semester}</p>
      </div>

      <div className="student-internships">
        <h3>Internship Submissions</h3>
        {student.Internships && student.Internships.length > 0 ? (
          <ul className="internship-list-admin">
            {student.Internships.map((internship) => (
              <li key={internship.id} className="internship-item-admin">
                <Link to={`/dashboard/admin/internship/${internship.id}`}>
                  <span className="internship-info-admin">{internship.company_name} - {internship.role}</span>
                  <span className={`internship-status-admin status-${internship.status.toLowerCase()}`}>{internship.status}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p>This student has not submitted any internships.</p>
        )}
      </div>
    </div>
  );
};

export default AdminStudentDetailPage;