const MedicalRecord = require('../models/MedicalRecord');
const AccessGrant = require('../models/AccessGrant');
const User = require('../models/User');

// Create medical record
const createRecord = async (req, res) => {
  try {
    const recordData = {
      ...req.body,
      doctorId: req.user._id
    };

    // If doctor is creating record, check access grant
    if (req.user.role === 'doctor') {
      const hasAccess = await AccessGrant.findOne({
        patientId: recordData.patientId,
        doctorId: req.user._id,
        isActive: true,
        expiresAt: { $gt: new Date() }
      });

      if (!hasAccess) {
        return res.status(403).json({ 
          message: 'Access denied. You do not have permission to create records for this patient.' 
        });
      }
    }

    const record = new MedicalRecord(recordData);
    await record.save();

    const populatedRecord = await MedicalRecord.findById(record._id)
      .populate('patientId', 'name email')
      .populate('doctorId', 'name specialization');

    res.status(201).json({
      message: 'Medical record created successfully',
      record: populatedRecord
    });
  } catch (error) {
    console.error('Create record error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get patient's medical records
const getPatientRecords = async (req, res) => {
  try {
    const patientId = req.user.role === 'patient' 
      ? req.user._id 
      : req.params.patientId;

    // If doctor is accessing, check access grant
    if (req.user.role === 'doctor' && patientId !== req.user._id.toString()) {
      const hasAccess = await AccessGrant.findOne({
        patientId,
        doctorId: req.user._id,
        isActive: true,
        expiresAt: { $gt: new Date() }
      });

      if (!hasAccess) {
        return res.status(403).json({ 
          message: 'Access denied. You do not have permission to view this patient\'s records.' 
        });
      }
    }

    const records = await MedicalRecord.find({ patientId })
      .populate('doctorId', 'name specialization hospital')
      .sort({ visitDate: -1 });

    res.json(records);
  } catch (error) {
    console.error('Get records error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single medical record
const getRecord = async (req, res) => {
  try {
    const record = await MedicalRecord.findById(req.params.id)
      .populate('patientId', 'name email dateOfBirth bloodType')
      .populate('doctorId', 'name specialization hospital');

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    // Check access
    if (req.user.role === 'doctor' && record.patientId._id.toString() !== req.user._id.toString()) {
      const hasAccess = await AccessGrant.findOne({
        patientId: record.patientId._id,
        doctorId: req.user._id,
        isActive: true,
        expiresAt: { $gt: new Date() }
      });

      if (!hasAccess) {
        return res.status(403).json({ message: 'Access denied' });
      }
    } else if (req.user.role === 'patient' && record.patientId._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(record);
  } catch (error) {
    console.error('Get record error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update medical record
const updateRecord = async (req, res) => {
  try {
    const record = await MedicalRecord.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    // Only doctor who created it can update
    if (record.doctorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    Object.assign(record, req.body);
    await record.save();

    const updatedRecord = await MedicalRecord.findById(record._id)
      .populate('patientId', 'name email')
      .populate('doctorId', 'name specialization');

    res.json({
      message: 'Record updated successfully',
      record: updatedRecord
    });
  } catch (error) {
    console.error('Update record error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get health summary
const getHealthSummary = async (req, res) => {
  try {
    const patientId = req.user.role === 'patient' 
      ? req.user._id 
      : req.params.patientId;

    // Check access if doctor
    if (req.user.role === 'doctor' && patientId !== req.user._id.toString()) {
      const hasAccess = await AccessGrant.findOne({
        patientId,
        doctorId: req.user._id,
        isActive: true,
        expiresAt: { $gt: new Date() }
      });

      if (!hasAccess) {
        return res.status(403).json({ message: 'Access denied' });
      }
    }

    const records = await MedicalRecord.find({ patientId })
      .populate('doctorId', 'name specialization')
      .sort({ visitDate: -1 });

    const patient = await User.findById(patientId).select('name dateOfBirth bloodType');

    // Calculate summary statistics
    const totalVisits = records.length;
    const recentVisits = records.slice(0, 5);
    const medications = records.flatMap(r => r.medications || []);
    const activeMedications = medications.filter(m => {
      if (!m.endDate) return true;
      return new Date(m.endDate) > new Date();
    });

    // Get latest vital signs
    const latestRecord = records[0];
    const latestVitals = latestRecord?.vitalSigns || {};

    res.json({
      patient,
      summary: {
        totalVisits,
        recentVisits,
        activeMedications: activeMedications.length,
        medications: activeMedications,
        latestVitals,
        lastVisitDate: latestRecord?.visitDate || null
      }
    });
  } catch (error) {
    console.error('Get health summary error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createRecord,
  getPatientRecords,
  getRecord,
  updateRecord,
  getHealthSummary
};

