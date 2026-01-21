import React from 'react';
import { Link } from 'react-router-dom';

const LoginSelect = () => {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 100%)'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '60px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
        maxWidth: '600px',
        width: '90%'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '28px',
            margin: '0 auto 20px'
          }}>
            M
          </div>
          <h1 style={{ fontSize: '32px', color: '#1f2937', marginBottom: '10px' }}>
            Welcome to MediVault
          </h1>
          <p style={{ color: '#6b7280', fontSize: '16px' }}>
            Select your login type to continue
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <Link to="/login/patient" style={{ textDecoration: 'none' }}>
            <div style={{
              padding: '30px',
              border: '2px solid #e5e7eb',
              borderRadius: '15px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              background: 'white'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#667eea';
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#e5e7eb';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '28px'
                }}>
                  👤
                </div>
                <div>
                  <h3 style={{ fontSize: '20px', color: '#1f2937', marginBottom: '5px' }}>
                    Patient Login
                  </h3>
                  <p style={{ color: '#6b7280', fontSize: '14px' }}>
                    Access your medical records and appointments
                  </p>
                </div>
              </div>
            </div>
          </Link>

          <Link to="/login/doctor" style={{ textDecoration: 'none' }}>
            <div style={{
              padding: '30px',
              border: '2px solid #e5e7eb',
              borderRadius: '15px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              background: 'white'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#764ba2';
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(118, 75, 162, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#e5e7eb';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '28px'
                }}>
                  🩺
                </div>
                <div>
                  <h3 style={{ fontSize: '20px', color: '#1f2937', marginBottom: '5px' }}>
                    Doctor Login
                  </h3>
                  <p style={{ color: '#6b7280', fontSize: '14px' }}>
                    Manage patients and medical records
                  </p>
                </div>
              </div>
            </div>
          </Link>
        </div>

        <p style={{ textAlign: 'center', marginTop: '30px', color: '#6b7280' }}>
          Don't have an account? <Link to="/register" style={{ color: '#667eea', fontWeight: '600' }}>Sign up here</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginSelect;
