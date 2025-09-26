import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import './Form.css';

const AddWorkLogForm = ({ internshipId, onWorkLogAdded }) => {
  const navigate = useNavigate();
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]); // Default to today
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [hoursSpent, setHoursSpent] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!date || !title || !description || !hoursSpent) {
      setError('All fields are required.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.post('/work-logs', {
        internship_id: internshipId,
        log_date: date,
        title,
        description,
        hours_spent: hoursSpent,
      });

      setSuccess('Work log added successfully!');
      setTitle('');
      setDescription('');
      setHoursSpent('');

      if (onWorkLogAdded) {
        onWorkLogAdded(response.data);
      }
    } catch (err) {
      console.error('Failed to add work log:', err);
      setError(err.response?.data?.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <button type="button" onClick={() => navigate(-1)} className="back-button">← Back</button>
      {error && <p className="form-error">{error}</p>}
      {success && <p className="form-success">{success}</p>}
      <div>
        <label>Date:</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} disabled={isLoading} />
      </div>
      <div>
        <label>Title / Task:</label>
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} disabled={isLoading} />
      </div>
      <div>
        <label>Hours Spent:</label>
        <input type="number" value={hoursSpent} onChange={(e) => setHoursSpent(e.target.value)} disabled={isLoading} step="0.1" min="0" />
      </div>
      <div>
        <label>Description of Work:</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={isLoading}
          rows="4"
          style={{ width: '100%', padding: '0.8rem', border: '1px solid #ccc', borderRadius: '4px' }}
        />
      </div>
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Adding...' : 'Add Log'}
      </button>
    </form>
  );
};

export default AddWorkLogForm;