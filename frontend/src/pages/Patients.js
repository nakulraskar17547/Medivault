import React, { useState, useEffect } from 'react';
import { accessAPI, recordsAPI } from '../services/api';
import { format } from 'date-fns';
import { useNavigate } from 'react-router-dom';

const Patients = () => {
  const [accesses, setAccesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAccesses();
  }, []);

  const fetchAccesses = async () => {
    try {
      const response = await accessAPI.getDoctorAccesses();
      setAccesses(response.data);
    } catch (error) {
      console.error('Error fetching accesses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewRecords = (patientId) => {
    navigate(`/patient-records/${patientId}`);
  };

  if (loading) {
    return <div className="loading">Loading patients...</div>;
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px' }}>My Patients</h1>

      {accesses.length === 0 ? (
        <div className="card">
          <p style={{ color: '#6b7280' }}>
            You don't have access to any patients yet. Patients need to grant you access to view their records.
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '20px' }}>
          {accesses.map((access) => {
            const isExpired = new Date(access.expiresAt) < new Date();
            const hoursRemaining = Math.ceil((new Date(access.expiresAt) - new Date()) / (1000 * 60 * 60));

            return (
              <div key={access._id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div style={{ flex: 1 }}>
                    <h2 style={{ marginBottom: '10px' }}>{access.patientId?.name}</h2>
                    <div style={{ display: 'grid', gap: '5px', color: '#6b7280' }}>
                      <div>Email: {access.patientId?.email}</div>
                      {access.patientId?.dateOfBirth && (
                        <div>
                          Date of Birth: {format(new Date(access.patientId.dateOfBirth), 'MMMM dd, yyyy')}
                        </div>
                      )}
                      {access.patientId?.bloodType && (
                        <div>Blood Type: {access.patientId.bloodType}</div>
                      )}
                      <div>
                        Access Expires: {format(new Date(access.expiresAt), 'MMM dd, yyyy HH:mm')}
                        {!isExpired && (
                          <span style={{ color: '#16a34a', marginLeft: '10px' }}>
                            ({hoursRemaining} hours remaining)
                          </span>
                        )}
                        {isExpired && (
                          <span style={{ color: '#dc2626', marginLeft: '10px' }}>
                            (Expired)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div>
                    {!isExpired && (
                      <button
                        onClick={() => handleViewRecords(access.patientId._id)}
                        className="btn btn-primary"
                      >
                        View Records
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Patients;

