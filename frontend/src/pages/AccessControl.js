import React, { useState, useEffect } from 'react';
import { accessAPI } from '../services/api';
import { format } from 'date-fns';

const AccessControl = () => {
  const [grants, setGrants] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [durationHours, setDurationHours] = useState(24);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchGrants();
  }, []);

  useEffect(() => {
    if (searchTerm.length > 2) {
      searchDoctors();
    } else {
      setDoctors([]);
    }
  }, [searchTerm]);

  const fetchGrants = async () => {
    try {
      const response = await accessAPI.getAccessGrants();
      setGrants(response.data);
    } catch (error) {
      console.error('Error fetching grants:', error);
    } finally {
      setLoading(false);
    }
  };

  const searchDoctors = async () => {
    try {
      const response = await accessAPI.searchDoctors(searchTerm);
      setDoctors(response.data);
    } catch (error) {
      console.error('Error searching doctors:', error);
    }
  };

  const handleGrantAccess = async (e) => {
    e.preventDefault();
    if (!selectedDoctor) {
      setMessage('Please select a doctor');
      return;
    }

    try {
      await accessAPI.grantAccess({
        doctorId: selectedDoctor,
        durationHours: parseInt(durationHours)
      });
      setMessage('Access granted successfully');
      setSelectedDoctor('');
      setDurationHours(24);
      fetchGrants();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to grant access');
    }
  };

  const handleRevokeAccess = async (doctorId) => {
    if (window.confirm('Are you sure you want to revoke access?')) {
      try {
        await accessAPI.revokeAccess(doctorId);
        setMessage('Access revoked successfully');
        fetchGrants();
      } catch (error) {
        setMessage(error.response?.data?.message || 'Failed to revoke access');
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px' }}>Access Control</h1>

      {message && (
        <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'}`}>
          {message}
        </div>
      )}

      {/* Grant Access Form */}
      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>Grant Access to Doctor</h2>
        <form onSubmit={handleGrantAccess}>
          <div className="form-group">
            <label>Search Doctor</label>
            <input
              type="text"
              placeholder="Search by name, specialization, or hospital"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {doctors.length > 0 && (
              <div style={{ 
                marginTop: '10px', 
                border: '1px solid #d1d5db', 
                borderRadius: '5px',
                maxHeight: '200px',
                overflowY: 'auto'
              }}>
                {doctors.map((doctor) => (
                  <div
                    key={doctor._id}
                    onClick={() => {
                      setSelectedDoctor(doctor._id);
                      setSearchTerm(`${doctor.name} - ${doctor.specialization}`);
                      setDoctors([]);
                    }}
                    style={{
                      padding: '10px',
                      cursor: 'pointer',
                      borderBottom: '1px solid #e5e7eb'
                    }}
                    onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}
                    onMouseLeave={(e) => e.target.style.background = 'white'}
                  >
                    <strong>{doctor.name}</strong>
                    <p style={{ margin: '5px 0', color: '#6b7280', fontSize: '14px' }}>
                      {doctor.specialization} - {doctor.hospital}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Access Duration (hours)</label>
            <input
              type="number"
              min="1"
              max="720"
              value={durationHours}
              onChange={(e) => setDurationHours(e.target.value)}
              required
            />
            <small style={{ color: '#6b7280' }}>
              Access will expire after {durationHours} hour(s)
            </small>
          </div>

          <button type="submit" className="btn btn-primary">
            Grant Access
          </button>
        </form>
      </div>

      {/* Active Grants */}
      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>Active Access Grants</h2>
        {grants.length === 0 ? (
          <p style={{ color: '#6b7280' }}>No active access grants</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {grants.map((grant) => {
              const isExpired = new Date(grant.expiresAt) < new Date();
              const hoursRemaining = Math.ceil((new Date(grant.expiresAt) - new Date()) / (1000 * 60 * 60));

              return (
                <div
                  key={grant._id}
                  style={{
                    padding: '15px',
                    background: isExpired ? '#fee2e2' : '#f9fafb',
                    borderRadius: '5px',
                    borderLeft: `4px solid ${isExpired ? '#dc2626' : '#16a34a'}`
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <strong>{grant.doctorId?.name}</strong>
                      <p style={{ marginTop: '5px', color: '#6b7280' }}>
                        {grant.doctorId?.specialization} - {grant.doctorId?.hospital}
                      </p>
                      <p style={{ marginTop: '5px', color: '#4b5563', fontSize: '14px' }}>
                        Expires: {format(new Date(grant.expiresAt), 'MMM dd, yyyy HH:mm')}
                        {!isExpired && ` (${hoursRemaining} hours remaining)`}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRevokeAccess(grant.doctorId._id)}
                      className="btn btn-danger"
                      style={{ padding: '5px 15px' }}
                    >
                      Revoke
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AccessControl;

