import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { recordsAPI } from '../services/api';
import { format } from 'date-fns';

const PatientRecords = () => {
  const { patientId } = useParams();
  const [records, setRecords] = useState([]);
  const [healthSummary, setHealthSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [patientId]);

  const fetchData = async () => {
    try {
      const [recordsRes, summaryRes] = await Promise.all([
        recordsAPI.getPatientRecords(patientId),
        recordsAPI.getHealthSummary(patientId)
      ]);
      setRecords(recordsRes.data);
      setHealthSummary(summaryRes.data);
    } catch (error) {
      console.error('Error fetching records:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading records...</div>;
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px' }}>
        {healthSummary?.patient?.name}'s Medical Records
      </h1>

      {healthSummary && (
        <div className="card">
          <h2 style={{ marginBottom: '15px' }}>Patient Summary</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            <div>
              <strong>Total Visits:</strong> {healthSummary.summary.totalVisits}
            </div>
            <div>
              <strong>Active Medications:</strong> {healthSummary.summary.activeMedications}
            </div>
            {healthSummary.patient.bloodType && (
              <div>
                <strong>Blood Type:</strong> {healthSummary.patient.bloodType}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>Medical Records</h2>
        {records.length === 0 ? (
          <p style={{ color: '#6b7280' }}>No medical records found</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {records.map((record) => (
              <div
                key={record._id}
                style={{
                  padding: '20px',
                  background: '#f9fafb',
                  borderRadius: '5px',
                  borderLeft: '4px solid #2563eb'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <div>
                    <strong style={{ fontSize: '18px' }}>
                      {format(new Date(record.visitDate), 'MMMM dd, yyyy')}
                    </strong>
                    <p style={{ color: '#6b7280', marginTop: '5px' }}>
                      Dr. {record.doctorId?.name} - {record.doctorId?.specialization}
                    </p>
                  </div>
                  <span style={{
                    padding: '5px 15px',
                    background: '#e5e7eb',
                    color: '#374151',
                    borderRadius: '5px',
                    fontSize: '12px',
                    textTransform: 'capitalize'
                  }}>
                    {record.visitType}
                  </span>
                </div>

                <div style={{ marginTop: '15px' }}>
                  <h3 style={{ marginBottom: '10px', color: '#1f2937' }}>Diagnosis</h3>
                  <p style={{ color: '#4b5563' }}>{record.diagnosis}</p>
                </div>

                {record.symptoms && record.symptoms.length > 0 && (
                  <div style={{ marginTop: '15px' }}>
                    <h3 style={{ marginBottom: '10px', color: '#1f2937' }}>Symptoms</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                      {record.symptoms.map((symptom, idx) => (
                        <span
                          key={idx}
                          style={{
                            padding: '5px 10px',
                            background: '#dbeafe',
                            color: '#1e40af',
                            borderRadius: '5px',
                            fontSize: '14px'
                          }}
                        >
                          {symptom}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {record.vitalSigns && Object.keys(record.vitalSigns).length > 0 && (
                  <div style={{ marginTop: '15px' }}>
                    <h3 style={{ marginBottom: '10px', color: '#1f2937' }}>Vital Signs</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
                      {record.vitalSigns.bloodPressure && (
                        <div><strong>BP:</strong> {record.vitalSigns.bloodPressure}</div>
                      )}
                      {record.vitalSigns.heartRate && (
                        <div><strong>Heart Rate:</strong> {record.vitalSigns.heartRate} bpm</div>
                      )}
                      {record.vitalSigns.temperature && (
                        <div><strong>Temperature:</strong> {record.vitalSigns.temperature}°F</div>
                      )}
                      {record.vitalSigns.weight && (
                        <div><strong>Weight:</strong> {record.vitalSigns.weight} lbs</div>
                      )}
                      {record.vitalSigns.oxygenSaturation && (
                        <div><strong>O2 Sat:</strong> {record.vitalSigns.oxygenSaturation}%</div>
                      )}
                    </div>
                  </div>
                )}

                {record.medications && record.medications.length > 0 && (
                  <div style={{ marginTop: '15px' }}>
                    <h3 style={{ marginBottom: '10px', color: '#1f2937' }}>Medications</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                      {record.medications.map((med, idx) => (
                        <div key={idx} style={{ fontSize: '14px', color: '#4b5563' }}>
                          <strong>{med.name}</strong> - {med.dosage} ({med.frequency})
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {record.notes && (
                  <div style={{ marginTop: '15px' }}>
                    <h3 style={{ marginBottom: '10px', color: '#1f2937' }}>Notes</h3>
                    <p style={{ color: '#4b5563' }}>{record.notes}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientRecords;

