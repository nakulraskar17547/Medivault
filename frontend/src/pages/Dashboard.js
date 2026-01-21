import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { recordsAPI, appointmentsAPI, alertsAPI } from '../services/api';
import { format } from 'date-fns';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [healthSummary, setHealthSummary] = useState(null);
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [alerts, setAlerts] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryRes, appointmentsRes, alertsRes] = await Promise.all([
          recordsAPI.getHealthSummary(),
          appointmentsAPI.getUpcoming(),
          alertsAPI.getHealthAlerts()
        ]);

        setHealthSummary(summaryRes.data);
        setUpcomingAppointments(appointmentsRes.data);
        setAlerts(alertsRes.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [user]);

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 100%)',
      padding: '40px 20px'
    }}>
      <div className="container">
        {/* Welcome Header */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '40px',
          marginBottom: '30px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h1 style={{ 
              fontSize: '36px', 
              fontWeight: 'bold', 
              color: '#1f2937',
              marginBottom: '10px'
            }}>
              Welcome back, {user?.name}! 👋
            </h1>
            <p style={{ color: '#6b7280', fontSize: '16px' }}>
              {user?.role === 'patient' 
                ? 'Here\'s your health overview for today' 
                : 'Here\'s your patient overview for today'}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '15px' }}>
            {user?.role === 'patient' && (
              <a href="/book-appointment" style={{ textDecoration: 'none' }}>
                <button style={{
                  padding: '14px 28px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
                  transition: 'all 0.3s'
                }}>
                  📅 Book Appointment
                </button>
              </a>
            )}
            {user?.role === 'doctor' && (
              <a href="/manage-appointments" style={{ textDecoration: 'none' }}>
                <button style={{
                  padding: '14px 28px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
                  transition: 'all 0.3s',
                  position: 'relative'
                }}>
                  📋 Manage Appointments
                  {upcomingAppointments.filter(apt => apt.status === 'pending').length > 0 && (
                    <span style={{
                      position: 'absolute',
                      top: '-8px',
                      right: '-8px',
                      background: '#dc2626',
                      color: 'white',
                      borderRadius: '50%',
                      width: '24px',
                      height: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      {upcomingAppointments.filter(apt => apt.status === 'pending').length}
                    </span>
                  )}
                </button>
              </a>
            )}
          </div>
        </div>

        {/* Health Alerts */}
        {alerts && alerts.recentAlerts && alerts.recentAlerts.length > 0 && (
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '30px',
            marginBottom: '30px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)'
          }}>
            <h2 style={{ 
              fontSize: '24px', 
              fontWeight: 'bold', 
              color: '#dc2626',
              marginBottom: '20px'
            }}>
              🚨 Health Alerts
            </h2>
            {alerts.recentAlerts.slice(0, 5).map((alert, index) => (
              <div 
                key={index} 
                style={{
                  padding: '20px',
                  background: alert.severity === 'high' ? '#fee2e2' : alert.severity === 'medium' ? '#fef3c7' : '#dbeafe',
                  borderRadius: '12px',
                  marginBottom: '15px',
                  borderLeft: `4px solid ${alert.severity === 'high' ? '#dc2626' : alert.severity === 'medium' ? '#f59e0b' : '#2563eb'}`
                }}
              >
                <strong style={{ fontSize: '16px', color: '#1f2937' }}>{alert.title}</strong>
                <p style={{ marginTop: '8px', marginBottom: '8px', color: '#4b5563' }}>{alert.message}</p>
                {alert.recommendation && (
                  <small style={{ color: '#6b7280' }}>{alert.recommendation}</small>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Health Summary Cards */}
        {user?.role === 'patient' && healthSummary && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px',
            marginBottom: '30px'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '20px',
              padding: '30px',
              color: 'white',
              boxShadow: '0 10px 40px rgba(102, 126, 234, 0.3)'
            }}>
              <div style={{ fontSize: '40px', marginBottom: '10px' }}>📊</div>
              <h3 style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>Total Visits</h3>
              <p style={{ fontSize: '36px', fontWeight: 'bold' }}>
                {healthSummary.summary.totalVisits}
              </p>
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              borderRadius: '20px',
              padding: '30px',
              color: 'white',
              boxShadow: '0 10px 40px rgba(240, 147, 251, 0.3)'
            }}>
              <div style={{ fontSize: '40px', marginBottom: '10px' }}>💊</div>
              <h3 style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>Active Medications</h3>
              <p style={{ fontSize: '36px', fontWeight: 'bold' }}>
                {healthSummary.summary.activeMedications}
              </p>
            </div>

            {healthSummary.summary.latestVitals && Object.keys(healthSummary.summary.latestVitals).length > 0 && (
              <div style={{
                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                borderRadius: '20px',
                padding: '30px',
                color: 'white',
                boxShadow: '0 10px 40px rgba(79, 172, 254, 0.3)'
              }}>
                <div style={{ fontSize: '40px', marginBottom: '10px' }}>❤️</div>
                <h3 style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>Latest Vitals</h3>
                <div style={{ fontSize: '14px', lineHeight: '1.8' }}>
                  {healthSummary.summary.latestVitals.bloodPressure && (
                    <p>BP: {healthSummary.summary.latestVitals.bloodPressure}</p>
                  )}
                  {healthSummary.summary.latestVitals.heartRate && (
                    <p>HR: {healthSummary.summary.latestVitals.heartRate} bpm</p>
                  )}
                  {healthSummary.summary.latestVitals.temperature && (
                    <p>Temp: {healthSummary.summary.latestVitals.temperature}°F</p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Upcoming Appointments */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '30px',
          marginBottom: '30px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)'
        }}>
          <h2 style={{ 
            fontSize: '24px', 
            fontWeight: 'bold', 
            color: '#1f2937',
            marginBottom: '20px'
          }}>
            📅 Upcoming Appointments
          </h2>
          {upcomingAppointments.length === 0 ? (
            <p style={{ color: '#6b7280', textAlign: 'center', padding: '20px' }}>
              No upcoming appointments
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {upcomingAppointments.map((appointment) => (
                <div 
                  key={appointment._id} 
                  style={{ 
                    padding: '20px', 
                    background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)', 
                    borderRadius: '12px',
                    borderLeft: '4px solid #667eea',
                    transition: 'transform 0.2s',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(5px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <strong style={{ fontSize: '18px', color: '#1f2937' }}>
                        {user?.role === 'patient' 
                          ? `Dr. ${appointment.doctorId?.name}` 
                          : appointment.patientId?.name}
                      </strong>
                      <p style={{ marginTop: '8px', color: '#6b7280', fontSize: '14px' }}>
                        📆 {format(new Date(appointment.appointmentDate), 'MMMM dd, yyyy')} at {appointment.appointmentTime}
                      </p>
                      <p style={{ color: '#4b5563', marginTop: '5px' }}>{appointment.reason}</p>
                    </div>
                    <span style={{ 
                      padding: '8px 16px', 
                      background: '#dbeafe', 
                      color: '#1e40af',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      {appointment.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Visits */}
        {user?.role === 'patient' && healthSummary && healthSummary.summary.recentVisits && (
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '30px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)'
          }}>
            <h2 style={{ 
              fontSize: '24px', 
              fontWeight: 'bold', 
              color: '#1f2937',
              marginBottom: '20px'
            }}>
              🏥 Recent Visits
            </h2>
            {healthSummary.summary.recentVisits.length === 0 ? (
              <p style={{ color: '#6b7280', textAlign: 'center', padding: '20px' }}>
                No recent visits
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {healthSummary.summary.recentVisits.map((visit) => (
                  <div 
                    key={visit._id} 
                    style={{ 
                      padding: '20px', 
                      background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)', 
                      borderRadius: '12px',
                      transition: 'transform 0.2s',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(5px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <div>
                        <strong style={{ fontSize: '18px', color: '#1f2937' }}>
                          Dr. {visit.doctorId?.name}
                        </strong>
                        <p style={{ marginTop: '8px', color: '#6b7280', fontSize: '14px' }}>
                          📆 {format(new Date(visit.visitDate), 'MMMM dd, yyyy')}
                        </p>
                        <p style={{ color: '#4b5563', marginTop: '8px' }}>{visit.diagnosis}</p>
                      </div>
                      <span style={{ 
                        padding: '8px 16px', 
                        background: '#e5e7eb', 
                        color: '#374151',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600',
                        height: 'fit-content'
                      }}>
                        {visit.visitType}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

