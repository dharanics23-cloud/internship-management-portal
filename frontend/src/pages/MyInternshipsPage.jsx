import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';
import './MyInternshipsPage.css';

const MyInternshipsPage = () => {
  const [internships, setInternships] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        setError('');
        setIsLoading(true);
        const response = await api.get('/internships');
        setInternships(response.data);
      } catch (err) {
        console.error('Failed to fetch internships:', err);
        setError('Failed to load your internships. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchInternships();
  }, []);

  return (
    <div>
      <h3>My Internships</h3>
      {isLoading && <p>Loading internships...</p>}
      {error && <p className="form-error">{error}</p>}
      {!isLoading && !error && (
        internships.length > 0 ? (
          <ul className="internship-list">
            {internships.map((internship) => (
              <li key={internship.id} className="internship-item">
                <Link to={`/dashboard/internship/${internship.id}`}>{internship.company_name} - {internship.role} <span>({internship.status})</span></Link>
              </li>
            ))}
          </ul>
        ) : (<p>You have not submitted any internships yet.</p>)
      )}
    </div>
  );
};

export default MyInternshipsPage;