const AccessGrant = require('../models/AccessGrant');
const User = require('../models/User');

// Grant access to doctor
const grantAccess = async (req, res) => {
  try {
    const { doctorId, durationHours } = req.body;
    const patientId = req.user._id;

    // Verify doctor exists
    const doctor = await User.findById(doctorId);
    if (!doctor || doctor.role !== 'doctor') {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    // Calculate expiration date
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + (durationHours || 24));

    // Check if access already exists
    let accessGrant = await AccessGrant.findOne({
      patientId,
      doctorId,
      isActive: true
    });

    if (accessGrant) {
      // Update expiration
      accessGrant.expiresAt = expiresAt;
      accessGrant.grantedAt = new Date();
      await accessGrant.save();
    } else {
      // Create new access grant
      accessGrant = new AccessGrant({
        patientId,
        doctorId,
        expiresAt
      });
      await accessGrant.save();
    }

    const populatedGrant = await AccessGrant.findById(accessGrant._id)
      .populate('doctorId', 'name specialization hospital email');

    res.status(201).json({
      message: 'Access granted successfully',
      accessGrant: populatedGrant
    });
  } catch (error) {
    console.error('Grant access error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Revoke access
const revokeAccess = async (req, res) => {
  try {
    const { doctorId } = req.params;
    const patientId = req.user._id;

    const accessGrant = await AccessGrant.findOne({
      patientId,
      doctorId,
      isActive: true
    });

    if (!accessGrant) {
      return res.status(404).json({ message: 'Access grant not found' });
    }

    accessGrant.isActive = false;
    await accessGrant.save();

    res.json({ message: 'Access revoked successfully' });
  } catch (error) {
    console.error('Revoke access error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all access grants for patient
const getAccessGrants = async (req, res) => {
  try {
    const patientId = req.user._id;

    const accessGrants = await AccessGrant.find({
      patientId,
      isActive: true
    })
      .populate('doctorId', 'name specialization hospital email')
      .sort({ expiresAt: 1 });

    res.json(accessGrants);
  } catch (error) {
    console.error('Get access grants error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all patients a doctor has access to
const getDoctorAccesses = async (req, res) => {
  try {
    const doctorId = req.user._id;

    const accessGrants = await AccessGrant.find({
      doctorId,
      isActive: true,
      expiresAt: { $gt: new Date() }
    })
      .populate('patientId', 'name email dateOfBirth bloodType')
      .sort({ expiresAt: 1 });

    res.json(accessGrants);
  } catch (error) {
    console.error('Get doctor accesses error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Search doctors
const searchDoctors = async (req, res) => {
  try {
    const { search } = req.query;
    const query = {
      role: 'doctor'
    };

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { specialization: { $regex: search, $options: 'i' } },
        { hospital: { $regex: search, $options: 'i' } }
      ];
    }

    const doctors = await User.find(query)
      .select('name email specialization hospital licenseNumber')
      .limit(20);

    res.json(doctors);
  } catch (error) {
    console.error('Search doctors error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  grantAccess,
  revokeAccess,
  getAccessGrants,
  getDoctorAccesses,
  searchDoctors
};

