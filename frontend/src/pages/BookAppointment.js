import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { appointmentsAPI, accessAPI } from '../services/api';

const BookAppointment = () => {
  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState({
    doctorId: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: '',
    notes: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await accessAPI.searchDoctors('');
      setDoctors(response.data);
    } catch (error) {
      console.error('Error fetching doctors:', error);
      setError('Failed to load doctors');
    }
  };

  const handleSearch = async (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    try {
      const response = await accessAPI.searchDoctors(value);
      setDoctors(response.data);
    } catch (error) {
      console.error('Error searching doctors:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await appointmentsAPI.create({
        ...formData,
        status: 'pending'
      });
      
      setSuccess('Appointment request sent successfully! Waiting for doctor approval.');
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to book appointment');
    } finally {
      setLoading(false);
    }
  };

  const selectedDoctor = doctors.find(d => d._id === formData.doctorId);

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 100%)',
      padding: '40px 20px'
    }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '40px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)'
        }}>
          <h1 style={{ 
            fontSize: '32px', 
            fontWeight: 'bold', 
            color: '#1f2937',
            marginBottom: '10px'
          }}>
            📅 Book an Appointment
          </h1>
          <p style={{ color: '#6b7280', marginBottom: '30px' }}>
            Schedule a consultation with your preferred doctor
          </p>

          {error && (
            <div style={{
              padding: '15px',
              background: '#fee2e2',
              color: '#991b1b',
              borderRadius: '8px',
              marginBottom: '20px'
            }}>
              {error}
            </div>
          )}

          {success && (
            <div style={{
              padding: '15px',
              background: '#d1fae5',
              color: '#065f46',
              borderRadius: '8px',
              marginBottom: '20px'
            }}>
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Doctor Selection */}
            <div className="form-group">
              <label style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                Search Doctor
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearch}
                placeholder="Search by name, specialization, or hospital"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '16px',
                  marginTop: '5px',
                  marginBottom: '15px'
                }}
              />

              <label style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                Select Doctor *
              </label>
              <select
                name="doctorId"
                value={formData.doctorId}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '16px',
                  marginTop: '5px'
                }}
              >
                <option value="">Choose a doctor</option>
                {doctors.map(doctor => (
                  <option key={doctor._id} value={doctor._id}>
                    Dr. {doctor.name} - {doctor.specialization} ({doctor.hospital})
                  </option>
                ))}
              </select>
            </div>

            {/* Selected Doctor Info */}
            {selectedDoctor && (
              <div style={{
                padding: '20px',
                background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                borderRadius: '12px',
                marginBottom: '20px',
                borderLeft: '4px solid #667eea'
              }}>
                <h3 style={{ fontSize: '18px', color: '#1f2937', marginBottom: '10px' }}>
                  Dr. {selectedDoctor.name}
                </h3>
                <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '5px' }}>
                  🏥 {selectedDoctor.specialization}
                </p>
                <p style={{ color: '#6b7280', fontSize: '14px' }}>
                  📍 {selectedDoctor.hospital}
                </p>
              </div>
            )}

            {/* Date and Time */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="form-group">
                <label style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Appointment Date *
                </label>
                <input
                  type="date"
                  name="appointmentDate"
                  value={formData.appointmentDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '16px',
                    marginTop: '5px'
                  }}
                />
              </div>

              <div className="form-group">
                <label style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Appointment Time *
                </label>
                <input
                  type="time"
                  name="appointmentTime"
                  value={formData.appointmentTime}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '16px',
                    marginTop: '5px'
                  }}
                />
              </div>
            </div>

            {/* Reason */}
            <div className="form-group">
              <label style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                Reason for Visit *
              </label>
              <input
                type="text"
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                placeholder="e.g., Regular checkup, Follow-up, Consultation"
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '16px',
                  marginTop: '5px'
                }}
              />
            </div>

            {/* Notes */}
            <div className="form-group">
              <label style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                Additional Notes (Optional)
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Any additional information for the doctor"
                rows="4"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '16px',
                  marginTop: '5px',
                  resize: 'vertical'
                }}
              />
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}>
              <button
                type="submit"
                disabled={loading}
                style={{
                  flex: 1,
                  padding: '14px',
                  background: loading ? '#9ca3af' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: loading ? 'not-allowed' : 'pointer'
                }}
              >
                {loading ? 'Booking...' : 'Book Appointment'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                style={{
                  flex: 1,
                  padding: '14px',
                  background: 'white',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  color: '#4b5563',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;
