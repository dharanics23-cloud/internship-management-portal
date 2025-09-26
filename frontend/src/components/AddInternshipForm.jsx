import React, { useState } from 'react';
import api from '../services/api.js';

import './Form.css';

const AddInternshipForm = ({ onInternshipAdded }) => {
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [offerLetter, setOfferLetter] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e) => {
    setOfferLetter(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!companyName || !role || !startDate || !endDate || !offerLetter) {
      setError('All fields, including the offer letter, are required.');
      return;
    }

    setIsLoading(true);

    const formData = new FormData();
    formData.append('company_name', companyName);
    formData.append('role', role);
    formData.append('start_date', startDate);
    formData.append('end_date', endDate);
    formData.append('offer_letter', offerLetter);

    try {
      const response = await api.post('/internships', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setSuccess('Internship added successfully!');
      // Clear the form
      setCompanyName('');
      setRole('');
      setStartDate('');
      setEndDate('');
      setOfferLetter(null);
      e.target.reset(); // Resets the file input

      // Notify the parent component that a new internship was added
      if (onInternshipAdded) {
        onInternshipAdded(response.data);
      }
    } catch (err) {
      console.error('Failed to add internship:', err);
      setError(err.response?.data?.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h3>Add New Internship</h3>
      {error && <p className="form-error">{error}</p>}
      {success && <p className="form-success">{success}</p>}
      <div>
        <label>Company Name:</label>
        <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} disabled={isLoading} />
      </div>
      <div>
        <label>Role:</label>
        <input type="text" value={role} onChange={(e) => setRole(e.target.value)} disabled={isLoading} />
      </div>
      <div>
        <label>Start Date:</label>
        <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} disabled={isLoading} />
      </div>
      <div>
        <label>End Date:</label>
        <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} disabled={isLoading} />
      </div>
      <div>
        <label>Offer Letter (PDF/Image):</label>
        <input type="file" onChange={handleFileChange} accept="image/*,application/pdf" disabled={isLoading} />
      </div>
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Submitting...' : 'Submit Internship'}
      </button>
    </form>
  );
};

export default AddInternshipForm;