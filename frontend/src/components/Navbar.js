import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 2px 20px rgba(0, 0, 0, 0.08)',
      padding: '15px 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <Link to="/dashboard" style={{ 
        color: '#1f2937', 
        textDecoration: 'none', 
        display: 'flex', 
        alignItems: 'center', 
        gap: '10px' 
      }}>
        <div style={{
          width: '35px',
          height: '35px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '18px'
        }}>
          M
        </div>
        <span style={{ fontSize: '20px', fontWeight: 'bold' }}>MediVault</span>
      </Link>
      
      <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
        <Link to="/dashboard" style={{ 
          color: '#4b5563', 
          textDecoration: 'none',
          fontWeight: '500',
          transition: 'color 0.3s'
        }}>
          Dashboard
        </Link>
        {user?.role === 'patient' && (
          <>
            <Link to="/book-appointment" style={{ 
              color: '#4b5563', 
              textDecoration: 'none',
              fontWeight: '500',
              transition: 'color 0.3s'
            }}>
              Book Appointment
            </Link>
            <Link to="/access" style={{ 
              color: '#4b5563', 
              textDecoration: 'none',
              fontWeight: '500',
              transition: 'color 0.3s'
            }}>
              Access Control
            </Link>
            <Link to="/ai-chatbot" style={{ 
              color: '#4b5563', 
              textDecoration: 'none',
              fontWeight: '500',
              transition: 'color 0.3s'
            }}>
              AI Assistant
            </Link>
          </>
        )}
        {user?.role === 'doctor' && (
          <>
            <Link to="/manage-appointments" style={{ 
              color: '#4b5563', 
              textDecoration: 'none',
              fontWeight: '500',
              transition: 'color 0.3s'
            }}>
              Appointments
            </Link>
            <Link to="/patients" style={{ 
              color: '#4b5563', 
              textDecoration: 'none',
              fontWeight: '500',
              transition: 'color 0.3s'
            }}>
              Patients
            </Link>
            <Link to="/ai-chatbot" style={{ 
              color: '#4b5563', 
              textDecoration: 'none',
              fontWeight: '500',
              transition: 'color 0.3s'
            }}>
              AI Assistant
            </Link>
          </>
        )}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          paddingLeft: '20px',
          borderLeft: '1px solid #e5e7eb'
        }}>
          <span style={{ color: '#6b7280', fontSize: '14px' }}>
            {user?.name}
          </span>
          <button 
            onClick={handleLogout} 
            style={{
              padding: '8px 20px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '20px',
              color: 'white',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '14px',
              transition: 'all 0.3s'
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

