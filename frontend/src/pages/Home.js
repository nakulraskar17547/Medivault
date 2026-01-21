import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 100%)' }}>
      {/* Navigation */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 60px',
        background: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '20px'
          }}>
            M
          </div>
          <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>
            Medivault
          </span>
        </div>
        
        <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
          <a href="#home" style={{ color: '#4b5563', textDecoration: 'none', fontWeight: '500' }}>Home</a>
          <a href="#about" style={{ color: '#4b5563', textDecoration: 'none', fontWeight: '500' }}>About Us</a>
          <a href="#contact" style={{ color: '#4b5563', textDecoration: 'none', fontWeight: '500' }}>Contact Us</a>
        </div>

        <div style={{ display: 'flex', gap: '15px' }}>
          <Link to="/login-select">
            <button style={{
              padding: '10px 30px',
              background: 'white',
              border: '2px solid #667eea',
              borderRadius: '25px',
              color: '#667eea',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '16px',
              transition: 'all 0.3s'
            }}>
              Login
            </button>
          </Link>
          <Link to="/register">
            <button style={{
              padding: '10px 30px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '25px',
              color: 'white',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '16px',
              transition: 'all 0.3s'
            }}>
              Sign Up
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div style={{
        textAlign: 'center',
        padding: '100px 20px',
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        <h1 style={{
          fontSize: '64px',
          fontWeight: 'bold',
          color: '#1f2937',
          marginBottom: '20px',
          lineHeight: '1.2'
        }}>
          Secure. Smart. Simplified.
        </h1>
        
        <p style={{
          fontSize: '24px',
          color: '#6b7280',
          marginBottom: '40px'
        }}>
          Revolutionizing Medical Records with Blockchain & Advanced Technology
        </p>

        <Link to="/register">
          <button style={{
            padding: '15px 40px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            borderRadius: '30px',
            color: 'white',
            fontWeight: '600',
            cursor: 'pointer',
            fontSize: '18px',
            boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
            transition: 'all 0.3s'
          }}>
            Get Started
          </button>
        </Link>

        {/* Features */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '40px',
          marginTop: '60px',
          flexWrap: 'wrap'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '12px',
              height: '12px',
              background: '#667eea',
              borderRadius: '50%'
            }}></div>
            <span style={{ color: '#4b5563', fontSize: '16px' }}>Blockchain Security</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '12px',
              height: '12px',
              background: '#a78bfa',
              borderRadius: '50%'
            }}></div>
            <span style={{ color: '#4b5563', fontSize: '16px' }}>Advanced Analytics</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '12px',
              height: '12px',
              background: '#60a5fa',
              borderRadius: '50%'
            }}></div>
            <span style={{ color: '#4b5563', fontSize: '16px' }}>Patient Control</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
