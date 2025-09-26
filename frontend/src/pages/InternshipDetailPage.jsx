import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api, { API_BASE_URL } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import AddWorkLogForm from '../components/AddWorkLogForm.jsx';
import CertificateUploadForm from '../components/CertificateUploadForm.jsx';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './InternshipDetailPage.css';

const InternshipDetailPage = () => {
  const { id } = useParams(); // Get the internship ID from the URL
  const navigate = useNavigate();
  const { user } = useAuth();
  const [internship, setInternship] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [workLogs, setWorkLogs] = useState([]);
  const [workLogsLoading, setWorkLogsLoading] = useState(true);
  const [workLogsError, setWorkLogsError] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [updatingLogId, setUpdatingLogId] = useState(null);

  const handleCertificateUploaded = (updatedInternship) => {
    setInternship(updatedInternship);
  };

  useEffect(() => {
    const fetchInternship = async () => {
      try {
        setIsLoading(true);
        setError('');
        const response = await api.get(`/internships/${id}`);
        setInternship(response.data);
      } catch (err) {
        console.error('Failed to fetch internship details:', err);
        setError(err.response?.data?.message || 'Failed to load internship details.');
      } finally {
        setIsLoading(false);
      }
    };

    const fetchWorkLogs = async () => {
      try {
        setWorkLogsLoading(true);
        setWorkLogsError('');
        const response = await api.get(`/work-logs/internship/${id}`);
        setWorkLogs(response.data);
      } catch (err) {
        console.error('Failed to fetch work logs:', err);
        setWorkLogsError('Failed to load work logs.');
      } finally {
        setWorkLogsLoading(false);
      }
    };

    fetchInternship();
    fetchWorkLogs();
  }, [id]);

  const handleNewWorkLog = (newLog) => {
    // Add the new log to the top of the list
    setWorkLogs(prevLogs => [newLog, ...prevLogs]);
  };

  const handleStatusUpdate = async (newStatus) => {
    setIsUpdating(true);
    try {
      const response = await api.put(`/internships/${id}/status`, { status: newStatus });
      // Update the internship state locally to show the change immediately
      setInternship(response.data);
      toast.success(`Internship status updated to ${newStatus}.`);
    } catch (err) {
      console.error('Failed to update status:', err);
      toast.error(err.response?.data?.message || 'Failed to update status.');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleWorkLogStatusUpdate = async (logId, newStatus) => {
    setUpdatingLogId(logId);
    try {
      const response = await api.put(`/work-logs/${logId}/status`, { status: newStatus });
      // Update the specific work log in the state
      setWorkLogs(prevLogs =>
        prevLogs.map(log => (log.id === logId ? response.data : log))
      );
      toast.success(`Work log status updated to ${newStatus}.`);
    } catch (err) {
      console.error('Failed to update work log status:', err);
      toast.error(err.response?.data?.message || 'Failed to update work log status.');
    } finally {
      setUpdatingLogId(null);
    }
  };

  if (isLoading) {
    return <p>Loading internship details...</p>;
  }

  if (error) {
    return (
      <div>
        <p style={{ color: 'red' }}>{error}</p>
        <Link to="/dashboard">Go back to Dashboard</Link>
      </div>
    );
  }

  if (!internship) {
    return <p>Internship not found.</p>;
  }

  return (
    <div className="detail-page-container">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
      <button onClick={() => navigate(-1)} className="back-button">← Back</button> {/* Changed to a button */}
      <h2>Internship Details</h2>

      <div className="internship-card">
        <p><strong>Company:</strong> {internship.company_name}</p>
        <p><strong>Role:</strong> {internship.role}</p>
        <p><strong>Start Date:</strong> {new Date(internship.start_date).toLocaleDateString()}</p>
        <p><strong>End Date:</strong> {new Date(internship.end_date).toLocaleDateString()}</p>
        <p><strong>Status:</strong> {internship.status}</p>
        <p>
          <strong>Offer Letter:</strong>{' '}
          <a href={`${API_BASE_URL}/${internship.offer_letter_path}`} target="_blank" rel="noopener noreferrer">View Document</a>
        </p>

        {internship.Certificate && (
          <p>
            <strong>Completion Certificate:</strong>{' '}
            <a href={`${API_BASE_URL}/${internship.Certificate.file_path}`} target="_blank" rel="noopener noreferrer">View Certificate</a>
          </p>
        )}
        {/* Admin Controls */}
        {user?.role === 'admin' && (
          <div className="admin-actions">
            <h4>Admin Actions</h4>
            <p>Current Status: <strong>{internship.status}</strong></p>
            <button onClick={() => handleStatusUpdate('approved')} disabled={isUpdating || internship.status === 'approved'}>
              Approve
            </button>
            <button onClick={() => handleStatusUpdate('rejected')} disabled={isUpdating || internship.status === 'rejected'} className="button-reject">
              Reject
            </button>
            {isUpdating && <p>Updating status...</p>}
          </div>
        )}
      </div>

      {/* Student control to upload certificate */}
      {user?.role === 'student' && internship.status === 'approved' && !internship.Certificate && (
        <div className="certificate-upload">
          <h4>Upload Completion Certificate</h4>
          <CertificateUploadForm internshipId={id} onCertificateUploaded={handleCertificateUploaded} />
        </div>
      )}
      <hr />

      <AddWorkLogForm internshipId={id} onWorkLogAdded={handleNewWorkLog} />

      <hr />

      <h3>Work Logs</h3>
      {workLogsLoading && <p>Loading work logs...</p>}
      {workLogsError && <p style={{ color: 'red' }}>{workLogsError}</p>}
      {!workLogsLoading && !workLogsError && (
        workLogs.length > 0 ? (
          <ul className="work-logs-list">
            {workLogs.map(log => (
              <li key={log.id}>
                <strong>{new Date(log.log_date).toLocaleDateString()}:</strong> {log.title} ({log.hours_spent} hrs) - <em>{log.description}</em> (Status: {log.status})
                {user?.role === 'admin' && log.status === 'pending' && (
                  <div className="work-log-admin-controls">
                    <button onClick={() => handleWorkLogStatusUpdate(log.id, 'approved')} disabled={updatingLogId === log.id}>
                      {updatingLogId === log.id ? '...' : 'Approve'}
                    </button>
                    <button onClick={() => handleWorkLogStatusUpdate(log.id, 'rejected')} disabled={updatingLogId === log.id} className="button-reject">
                      {updatingLogId === log.id ? '...' : 'Reject'}
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        ) : <p>No work logs have been submitted for this internship yet.</p>
      )}
    </div>
  );
};

export default InternshipDetailPage;