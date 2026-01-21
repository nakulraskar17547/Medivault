import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const EnhancedLoginDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [activeFeature, setActiveFeature] = useState(0);

  // If user is already logged in, redirect to dashboard
  React.useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const features = [
    {
      icon: '🔒',
      title: 'Blockchain Security',
      description: 'Your medical data is secured using advanced blockchain technology, ensuring immutable and tamper-proof records.',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      icon: '👥',
      title: 'Patient Control',
      description: 'You have complete control over who can access your medical records with granular permission management.',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      icon: '📱',
      title: 'QR Code Access',
      description: 'Quick and secure access to medical records through QR codes for emergency situations and appointments.',
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    }
  ];

  const stats = [
    { number: '10,000+', label: 'Patients Protected', icon: '👥' },
    { number: '500+', label: 'Healthcare Providers', icon: '🏥' },
    { number: '99.9%', label: 'Uptime Guarantee', icon: '⚡' },
    { number: '256-bit', label: 'Encryption Standard', icon: '🔐' }
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [features.length]);

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '10%',
        width: '200px',
        height: '200px',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite'
      }}></div>
      <div style={{
        position: 'absolute',
        top: '60%',
        right: '15%',
        width: '150px',
        height: '150px',
        background: 'rgba(255, 255, 255, 0.08)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite reverse'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '20%',
        left: '20%',
        width: '100px',
        height: '100px',
        background: 'rgba(255, 255, 255, 0.06)',
        borderRadius: '50%',
        animation: 'float 10s ease-in-out infinite'
      }}></div>

      {/* Navigation */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 60px',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(20px)',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{
            width: '50px',
            height: '50px',
            background: 'white',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#667eea',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
          }}>
            M
          </div>
          <span style={{ fontSize: '28px', fontWeight: 'bold', color: 'white' }}>
            MediVault
          </span>
        </div>
        
        <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
          <a href="#features" style={{ color: 'rgba(255, 255, 255, 0.9)', textDecoration: 'none', fontWeight: '500' }}>Features</a>
          <a href="#about" style={{ color: 'rgba(255, 255, 255, 0.9)', textDecoration: 'none', fontWeight: '500' }}>About</a>
          <a href="#contact" style={{ color: 'rgba(255, 255, 255, 0.9)', textDecoration: 'none', fontWeight: '500' }}>Contact</a>
        </div>

        <div style={{ display: 'flex', gap: '15px' }}>
          <Link to="/login-select">
            <button style={{
              padding: '12px 30px',
              background: 'rgba(255, 255, 255, 0.2)',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '25px',
              color: 'white',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '16px',
              transition: 'all 0.3s',
              backdropFilter: 'blur(10px)'
            }}>
              Login
            </button>
          </Link>
          <Link to="/register">
            <button style={{
              padding: '12px 30px',
              background: 'white',
              border: 'none',
              borderRadius: '25px',
              color: '#667eea',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '16px',
              transition: 'all 0.3s',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
            }}>
              Sign Up
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        minHeight: 'calc(100vh - 100px)',
        padding: '0 60px',
        position: 'relative',
        zIndex: 5
      }}>
        <div style={{ flex: 1, maxWidth: '600px' }}>
          <div style={{
            display: 'inline-block',
            padding: '8px 20px',
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '20px',
            color: 'white',
            fontSize: '14px',
            fontWeight: '600',
            marginBottom: '30px',
            backdropFilter: 'blur(10px)'
          }}>
            🚀 Next-Gen Healthcare Platform
          </div>
          
          <h1 style={{
            fontSize: '64px',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '20px',
            lineHeight: '1.1',
            textShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
          }}>
            Secure. Smart.
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #f0f4ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Simplified.
            </span>
          </h1>
          
          <p style={{
            fontSize: '22px',
            color: 'rgba(255, 255, 255, 0.9)',
            marginBottom: '40px',
            lineHeight: '1.6'
          }}>
            Revolutionizing Medical Records with Blockchain Security & Advanced Technology
          </p>

          <div style={{ display: 'flex', gap: '20px', marginBottom: '50px' }}>
            <Link to="/register">
              <button style={{
                padding: '18px 40px',
                background: 'white',
                border: 'none',
                borderRadius: '30px',
                color: '#667eea',
                fontWeight: '700',
                cursor: 'pointer',
                fontSize: '18px',
                boxShadow: '0 15px 40px rgba(0, 0, 0, 0.2)',
                transition: 'all 0.3s'
              }}>
                Get Started Free
              </button>
            </Link>
          </div>

          {/* Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '30px',
            marginTop: '60px'
          }}>
            {stats.map((stat, index) => (
              <div key={index} style={{
                textAlign: 'center',
                padding: '20px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '15px',
                backdropFilter: 'blur(10px)'
              }}>
                <div style={{ fontSize: '24px', marginBottom: '10px' }}>{stat.icon}</div>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'white', marginBottom: '5px' }}>
                  {stat.number}
                </div>
                <div style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.8)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Showcase */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{
            width: '500px',
            height: '500px',
            position: 'relative'
          }}>
            {/* Central Circle */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '200px',
              height: '200px',
              background: 'white',
              borderRadius: '50%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
              zIndex: 10
            }}>
              <div style={{ fontSize: '48px', marginBottom: '10px' }}>
                {features[activeFeature].icon}
              </div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#1f2937', textAlign: 'center' }}>
                {features[activeFeature].title}
              </div>
            </div>

            {/* Orbiting Feature Cards */}
            {features.map((feature, index) => {
              const angle = (index * 90) - 90; // Start from top
              const radius = 180;
              const x = Math.cos(angle * Math.PI / 180) * radius;
              const y = Math.sin(angle * Math.PI / 180) * radius;
              
              return (
                <div
                  key={index}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '120px',
                    height: '120px',
                    background: activeFeature === index ? feature.color : 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.5s ease',
                    cursor: 'pointer',
                    boxShadow: activeFeature === index ? '0 15px 40px rgba(0, 0, 0, 0.3)' : '0 5px 20px rgba(0, 0, 0, 0.1)',
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) ${activeFeature === index ? 'scale(1.1)' : 'scale(1)'}`
                  }}
                  onClick={() => setActiveFeature(index)}
                >
                  <div style={{ 
                    fontSize: '32px', 
                    marginBottom: '8px',
                    filter: activeFeature === index ? 'none' : 'grayscale(1)'
                  }}>
                    {feature.icon}
                  </div>
                  <div style={{ 
                    fontSize: '12px', 
                    fontWeight: '600', 
                    color: activeFeature === index ? 'white' : 'rgba(255, 255, 255, 0.8)',
                    textAlign: 'center',
                    lineHeight: '1.2'
                  }}>
                    {feature.title.split(' ').map((word, i) => (
                      <div key={i}>{word}</div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Feature Description */}
      <div style={{
        position: 'fixed',
        bottom: '40px',
        left: '50%',
        transform: 'translateX(-50%)',
        maxWidth: '600px',
        padding: '25px 35px',
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '20px',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
        zIndex: 20
      }}>
        <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '10px' }}>
          {features[activeFeature].title}
        </h3>
        <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '16px' }}>
          {features[activeFeature].description}
        </p>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        button:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3) !important;
        }
        
        .feature-card:hover {
          transform: scale(1.05);
        }
      `}</style>
    </div>
  );
};

export default EnhancedLoginDashboard;