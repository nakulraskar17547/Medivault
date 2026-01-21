import React, { useState, useEffect } from 'react';
import { appointmentsAPI } from '../services/api';
import { format } from 'date-fns';

const ManageAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [filter, setFilter] = useState('all'); // all, pending, scheduled, completed, cancelled
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await appointmentsAPI.getAll();
      setAppointments(response.data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      setError('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (appointmentId, newStatus) => {
    try {
      await appointmentsAPI.update(appointmentId, { status: newStatus });
      setSuccess(`Appointment ${newStatus} successfully!`);
      fetchAppointments();
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Error updating appointment:', error);
      setError('Failed to update appointment');
      setTimeout(() => setError(''), 3000);
    }
  };

  const filteredAppointments = appointments.filter(apt => {
    if (filter === 'all') return true;
    return apt.status === filter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return { bg: '#fef3c7', color: '#92400e', border: '#f59e0b' };
      case 'scheduled':
        return { bg: '#dbeafe', color: '#1e40af', border: '#2563eb' };
      case 'completed':
        return { bg: '#d1fae5', color: '#065f46', border: '#16a34a' };
      case 'cancelled':
        return { bg: '#fee2e2', color: '#991b1b', border: '#dc2626' };
      default:
        return { bg: '#f3f4f6', color: '#374151', border: '#9ca3af' };
    }
  };

  const getFilterCount = (status) => {
    if (status === 'all') return appointments.length;
    return appointments.filter(apt => apt.status === status).length;
  };

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ color: '#6b7280', fontSize: '18px' }}>Loading appointments...</div>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 100%)',
      padding: '40px 20px'
    }}>
      <div className="container">
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '40px',
          marginBottom: '30px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)'
        }}>
          <h1 style={{ 
            fontSize: '32px', 
            fontWeight: 'bold', 
            color: '#1f2937',
            marginBottom: '10px'
          }}>
            📋 Manage Appointments
          </h1>
          <p style={{ color: '#6b7280', marginBottom: '30px' }}>
            Review and manage your patient appointments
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

          {/* Filter Tabs */}
          <div style={{
            display: 'flex',
            gap: '10px',
            marginBottom: '30px',
            flexWrap: 'wrap'
          }}>
            {['all', 'pending', 'scheduled', 'completed', 'cancelled'].map(status => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                style={{
                  padding: '10px 20px',
                  background: filter === status 
                    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                    : 'white',
                  color: filter === status ? 'white' : '#4b5563',
                  border: filter === status ? 'none' : '2px solid #e5e7eb',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '14px',
                  transition: 'all 0.3s'
                }}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)} ({getFilterCount(status)})
              </button>
            ))}
          </div>

          {/* Appointments List */}
          {filteredAppointments.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              color: '#6b7280'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>📅</div>
              <p style={{ fontSize: '18px' }}>No {filter !== 'all' ? filter : ''} appointments found</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {filteredAppointments.map(appointment => {
                const statusStyle = getStatusColor(appointment.status);
                return (
                  <div
                    key={appointment._id}
                    style={{
                      padding: '25px',
                      background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                      borderRadius: '15px',
                      borderLeft: `4px solid ${statusStyle.border}`,
                      transition: 'transform 0.2s',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(5px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '15px' }}>
                      <div>
                        <h3 style={{ fontSize: '20px', color: '#1f2937', marginBottom: '8px' }}>
                          {appointment.patientId?.name}
                        </h3>
                        <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '5px' }}>
                          📧 {appointment.patientId?.email}
                        </p>
                        <p style={{ color: '#4b5563', fontSize: '16px', marginTop: '10px' }}>
                          <strong>Reason:</strong> {appointment.reason}
                        </p>
                        {appointment.notes && (
                          <p style={{ color: '#6b7280', fontSize: '14px', marginTop: '8px' }}>
                            <strong>Notes:</strong> {appointment.notes}
                          </p>
                        )}
                      </div>
                      <span style={{
                        padding: '8px 16px',
                        background: statusStyle.bg,
                        color: statusStyle.color,
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {appointment.status}
                      </span>
                    </div>

                    <div style={{
                      display: 'flex',
                      gap: '20px',
                      padding: '15px',
                      background: 'white',
                      borderRadius: '10px',
                      marginBottom: '15px'
                    }}>
                      <div>
                        <p style={{ color: '#6b7280', fontSize: '12px', marginBottom: '5px' }}>Date</p>
                        <p style={{ color: '#1f2937', fontSize: '16px', fontWeight: '600' }}>
                          📅 {format(new Date(appointment.appointmentDate), 'MMM dd, yyyy')}
                        </p>
                      </div>
                      <div>
                        <p style={{ color: '#6b7280', fontSize: '12px', marginBottom: '5px' }}>Time</p>
                        <p style={{ color: '#1f2937', fontSize: '16px', fontWeight: '600' }}>
                          🕐 {appointment.appointmentTime}
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    {appointment.status === 'pending' && (
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                          onClick={() => handleStatusUpdate(appointment._id, 'scheduled')}
                          style={{
                            flex: 1,
                            padding: '10px',
                            background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                            border: 'none',
                            borderRadius: '8px',
                            color: 'white',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: 'pointer'
                          }}
                        >
                          ✓ Accept
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(appointment._id, 'cancelled')}
                          style={{
                            flex: 1,
                            padding: '10px',
                            background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
                            border: 'none',
                            borderRadius: '8px',
                            color: 'white',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: 'pointer'
                          }}
                        >
                          ✗ Decline
                        </button>
                      </div>
                    )}

                    {appointment.status === 'scheduled' && (
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                          onClick={() => handleStatusUpdate(appointment._id, 'completed')}
                          style={{
                            flex: 1,
                            padding: '10px',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            border: 'none',
                            borderRadius: '8px',
                            color: 'white',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: 'pointer'
                          }}
                        >
                          Mark as Completed
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(appointment._id, 'cancelled')}
                          style={{
                            flex: 1,
                            padding: '10px',
                            background: 'white',
                            border: '2px solid #e5e7eb',
                            borderRadius: '8px',
                            color: '#4b5563',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: 'pointer'
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageAppointments;
