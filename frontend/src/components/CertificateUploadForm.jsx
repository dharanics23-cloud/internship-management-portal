import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';

const CertificateUploadForm = ({ internshipId, onCertificateUploaded }) => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a file to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('certificate', file);

    setIsUploading(true);
    setError('');

    try {
      const response = await api.post(`/internships/${internshipId}/certificate`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      onCertificateUploaded(response.data); // Pass the updated internship back to the parent
    } catch (err) {
      console.error('Certificate upload failed:', err);
      setError(err.response?.data?.message || 'Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <button type="button" onClick={() => navigate(-1)} className="back-button">← Back</button>
      <div>
        <input type="file" onChange={handleFileChange} accept=".pdf,.doc,.docx,.jpg,.png" required />
      </div>
      <button type="submit" disabled={isUploading}>
        {isUploading ? 'Uploading...' : 'Upload Certificate'}
      </button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
};

export default CertificateUploadForm;