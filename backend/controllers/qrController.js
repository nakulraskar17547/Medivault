const qrcode = require('qrcode');
const User = require('../models/User');
const MedicalRecord = require('../models/MedicalRecord');

// Generate QR code for patient
const generateQRCode = async (req, res) => {
  try {
    const patientId = req.user.role === 'patient' 
      ? req.user._id 
      : req.params.patientId;

    // Check access if doctor
    if (req.user.role === 'doctor' && patientId !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const patient = await User.findById(patientId);
    if (!patient || patient.role !== 'patient') {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Generate QR code data with minimal information
    const qrData = JSON.stringify({
      patientId: patient._id.toString(),
      timestamp: new Date().toISOString()
    });

    res.json({
      qrCode: qrData,
      patient: {
        id: patient._id,
        name: patient.name,
        email: patient.email
      }
    });
  } catch (error) {
    console.error('Generate QR code error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Scan QR code and get patient info
const scanQRCode = async (req, res) => {
  try {
    const { qrData } = req.body;

    let patientData;
    try {
      patientData = JSON.parse(qrData);
    } catch (error) {
      return res.status(400).json({ message: 'Invalid QR code data' });
    }

    const patient = await User.findById(patientData.patientId);
    if (!patient || patient.role !== 'patient') {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Get basic patient info (for emergency access)
    const basicInfo = {
      id: patient._id,
      name: patient.name,
      email: patient.email,
      dateOfBirth: patient.dateOfBirth,
      bloodType: patient.bloodType,
      emergencyContact: patient.emergencyContact
    };

    // If doctor is scanning, check if they have access
    if (req.user.role === 'doctor') {
      const AccessGrant = require('../models/AccessGrant');
      const hasAccess = await AccessGrant.findOne({
        patientId: patient._id,
        doctorId: req.user._id,
        isActive: true,
        expiresAt: { $gt: new Date() }
      });

      if (hasAccess) {
        // Get full records
        const records = await MedicalRecord.find({ patientId: patient._id })
          .populate('doctorId', 'name specialization')
          .sort({ visitDate: -1 })
          .limit(10);

        return res.json({
          patient: basicInfo,
          records,
          hasFullAccess: true
        });
      }
    }

    // Emergency access - return basic info only
    res.json({
      patient: basicInfo,
      hasFullAccess: false,
      message: 'Emergency access - basic information only'
    });
  } catch (error) {
    console.error('Scan QR code error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get patient QR code
const getQRCode = async (req, res) => {
  try {
    const patientId = req.user.role === 'patient' 
      ? req.user._id 
      : req.params.patientId;

    if (req.user.role === 'doctor' && patientId !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const patient = await User.findById(patientId);
    if (!patient || patient.role !== 'patient') {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Generate QR code with minimal data (just patient ID and timestamp)
    const qrData = JSON.stringify({
      patientId: patient._id.toString(),
      timestamp: new Date().toISOString()
    });

    res.json({
      qrCode: qrData,
      patient: {
        id: patient._id,
        name: patient.name
      }
    });
  } catch (error) {
    console.error('Get QR code error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  generateQRCode,
  scanQRCode,
  getQRCode
};

