import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { qrAPI } from '../services/api';

const QRCode = () => {
  const [qrCodeData, setQrCodeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchQRCode();
  }, []);

  const fetchQRCode = async () => {
    try {
      const response = await qrAPI.get();
      setQrCodeData(response.data.qrCode);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load QR code');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (qrCodeData) {
      // Get the SVG element
      const svg = document.querySelector('svg');
      if (svg) {
        // Convert SVG to canvas
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const svgData = new XMLSerializer().serializeToString(svg);
        const img = new Image();
        
        img.onload = () => {
          canvas.width = img.width;
          canvas.height = img.height;
          ctx.drawImage(img, 0, 0);
          
          // Download as PNG
          const link = document.createElement('a');
          link.download = 'medivault-qrcode.png';
          link.href = canvas.toDataURL('image/png');
          link.click();
        };
        
        img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading QR code...</div>;
  }

  if (error) {
    return (
      <div className="container">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px' }}>My QR Code</h1>

      <div className="card" style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '20px' }}>Emergency Access QR Code</h2>
        <p style={{ color: '#6b7280', marginBottom: '30px' }}>
          This QR code can be scanned by doctors or emergency personnel to quickly access your medical information.
        </p>

        {qrCodeData && (
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            marginBottom: '30px',
            padding: '20px',
            background: 'white',
            borderRadius: '10px'
          }}>
            <QRCodeSVG value={qrCodeData} size={256} />
          </div>
        )}

        <div style={{ marginBottom: '20px' }}>
          <button onClick={handleDownload} className="btn btn-primary" style={{ marginRight: '10px' }}>
            Download QR Code
          </button>
          <button onClick={fetchQRCode} className="btn btn-secondary">
            Regenerate QR Code
          </button>
        </div>

        <div className="alert alert-info" style={{ textAlign: 'left', marginTop: '20px' }}>
          <strong>Important:</strong>
          <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
            <li>Keep this QR code accessible in case of emergencies</li>
            <li>Doctors with granted access can scan this to view your full records</li>
            <li>Emergency personnel can scan this to access basic information</li>
            <li>You can regenerate a new QR code at any time</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default QRCode;

