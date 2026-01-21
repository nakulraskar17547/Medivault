import React, { useState, useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { qrAPI } from '../services/api';
import { format } from 'date-fns';

const QRScanner = () => {
  const [scanning, setScanning] = useState(false);
  const [scannedData, setScannedData] = useState(null);
  const [patientInfo, setPatientInfo] = useState(null);
  const [error, setError] = useState('');
  const scannerRef = useRef(null);
  const html5QrCodeRef = useRef(null);

  useEffect(() => {
    return () => {
      if (html5QrCodeRef.current && scanning) {
        html5QrCodeRef.current.stop().catch(() => {});
      }
    };
  }, [scanning]);

  const handleScan = async (decodedText) => {
    if (decodedText) {
      setScanning(false);
      if (html5QrCodeRef.current) {
        html5QrCodeRef.current.stop().catch(() => {});
      }
      try {
        const response = await qrAPI.scan(decodedText);
        setScannedData(decodedText);
        setPatientInfo(response.data);
        setError('');
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to process QR code');
        setPatientInfo(null);
      }
    }
  };

  const startScanning = async () => {
    try {
      setError('');
      setScanning(true);
      
      const html5QrCode = new Html5Qrcode("qr-reader");
      html5QrCodeRef.current = html5QrCode;

      await html5QrCode.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 }
        },
        (decodedText) => {
          handleScan(decodedText);
        },
        (errorMessage) => {
          // Ignore errors, just keep scanning
        }
      );
    } catch (err) {
      console.error('Error starting scanner:', err);
      setError('Failed to start camera. Please check permissions.');
      setScanning(false);
    }
  };

  const stopScanning = () => {
    if (html5QrCodeRef.current) {
      html5QrCodeRef.current.stop().catch(() => {});
      html5QrCodeRef.current.clear();
    }
    setScanning(false);
    setScannedData(null);
    setPatientInfo(null);
  };

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px' }}>QR Code Scanner</h1>

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {!scanning && !patientInfo && (
        <div className="card">
          <button 
            onClick={startScanning} 
            className="btn btn-primary"
            style={{ width: '100%', padding: '15px', fontSize: '18px' }}
          >
            Start Scanning QR Code
          </button>
        </div>
      )}

      {scanning && (
        <div className="card">
          <h2 style={{ marginBottom: '20px' }}>Scan QR Code</h2>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center',
            marginBottom: '20px'
          }}>
            <div id="qr-reader" style={{ width: '100%', maxWidth: '500px' }}></div>
          </div>
          <button 
            onClick={stopScanning} 
            className="btn btn-secondary"
          >
            Cancel
          </button>
        </div>
      )}

      {patientInfo && (
        <div>
          <div className="card">
            <h2 style={{ marginBottom: '20px' }}>Patient Information</h2>
            <div style={{ display: 'grid', gap: '15px' }}>
              <div>
                <strong>Name:</strong> {patientInfo.patient.name}
              </div>
              <div>
                <strong>Email:</strong> {patientInfo.patient.email}
              </div>
              {patientInfo.patient.dateOfBirth && (
                <div>
                  <strong>Date of Birth:</strong> {format(new Date(patientInfo.patient.dateOfBirth), 'MMMM dd, yyyy')}
                </div>
              )}
              {patientInfo.patient.bloodType && (
                <div>
                  <strong>Blood Type:</strong> {patientInfo.patient.bloodType}
                </div>
              )}
              {patientInfo.patient.emergencyContact && (
                <div>
                  <strong>Emergency Contact:</strong> {patientInfo.patient.emergencyContact.name} - {patientInfo.patient.emergencyContact.phone}
                </div>
              )}
            </div>

            {!patientInfo.hasFullAccess && (
              <div className="alert alert-warning" style={{ marginTop: '20px' }}>
                <strong>Limited Access:</strong> You do not have full access to this patient's records. 
                Only basic information is available. Request access from the patient to view full medical history.
              </div>
            )}
          </div>

          {patientInfo.hasFullAccess && patientInfo.records && patientInfo.records.length > 0 && (
            <div className="card">
              <h2 style={{ marginBottom: '20px' }}>Recent Medical Records</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {patientInfo.records.map((record) => (
                  <div
                    key={record._id}
                    style={{
                      padding: '15px',
                      background: '#f9fafb',
                      borderRadius: '5px'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <div>
                        <strong>{format(new Date(record.visitDate), 'MMMM dd, yyyy')}</strong>
                        <p style={{ marginTop: '5px', color: '#6b7280' }}>
                          {record.diagnosis}
                        </p>
                        {record.vitalSigns && (
                          <div style={{ marginTop: '10px', fontSize: '14px', color: '#4b5563' }}>
                            {record.vitalSigns.bloodPressure && <span>BP: {record.vitalSigns.bloodPressure} </span>}
                            {record.vitalSigns.heartRate && <span>HR: {record.vitalSigns.heartRate} bpm </span>}
                            {record.vitalSigns.temperature && <span>Temp: {record.vitalSigns.temperature}°F</span>}
                          </div>
                        )}
                      </div>
                      <span style={{
                        padding: '5px 10px',
                        background: '#e5e7eb',
                        color: '#374151',
                        borderRadius: '5px',
                        fontSize: '12px'
                      }}>
                        {record.visitType}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button 
            onClick={stopScanning} 
            className="btn btn-secondary"
            style={{ marginTop: '20px' }}
          >
            Scan Another QR Code
          </button>
        </div>
      )}
    </div>
  );
};

export default QRScanner;
