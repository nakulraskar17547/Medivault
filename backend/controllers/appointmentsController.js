const Appointment = require('../models/Appointment');
const AccessGrant = require('../models/AccessGrant');

// Create appointment
const createAppointment = async (req, res) => {
  try {
    const appointmentData = {
      ...req.body,
      patientId: req.user.role === 'patient' ? req.user._id : req.body.patientId,
      doctorId: req.user.role === 'doctor' ? req.user._id : req.body.doctorId
    };

    const appointment = new Appointment(appointmentData);
    await appointment.save();

    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate('patientId', 'name email')
      .populate('doctorId', 'name specialization hospital');

    res.status(201).json({
      message: 'Appointment created successfully',
      appointment: populatedAppointment
    });
  } catch (error) {
    console.error('Create appointment error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get appointments
const getAppointments = async (req, res) => {
  try {
    let query = {};

    if (req.user.role === 'patient') {
      query.patientId = req.user._id;
    } else if (req.user.role === 'doctor') {
      query.doctorId = req.user._id;
      
      // If accessing specific patient's appointments, check access
      if (req.params.patientId) {
        const hasAccess = await AccessGrant.findOne({
          patientId: req.params.patientId,
          doctorId: req.user._id,
          isActive: true,
          expiresAt: { $gt: new Date() }
        });

        if (!hasAccess) {
          return res.status(403).json({ message: 'Access denied' });
        }
        query.patientId = req.params.patientId;
      }
    }

    const appointments = await Appointment.find(query)
      .populate('patientId', 'name email')
      .populate('doctorId', 'name specialization hospital')
      .sort({ appointmentDate: 1, appointmentTime: 1 });

    res.json(appointments);
  } catch (error) {
    console.error('Get appointments error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get upcoming appointments
const getUpcomingAppointments = async (req, res) => {
  try {
    let query = {
      status: 'scheduled',
      appointmentDate: { $gte: new Date() }
    };

    if (req.user.role === 'patient') {
      query.patientId = req.user._id;
    } else if (req.user.role === 'doctor') {
      query.doctorId = req.user._id;
    }

    const appointments = await Appointment.find(query)
      .populate('patientId', 'name email')
      .populate('doctorId', 'name specialization hospital')
      .sort({ appointmentDate: 1, appointmentTime: 1 })
      .limit(10);

    res.json(appointments);
  } catch (error) {
    console.error('Get upcoming appointments error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update appointment
const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check permissions
    const isOwner = appointment.patientId.toString() === req.user._id.toString() ||
                    appointment.doctorId.toString() === req.user._id.toString();

    if (!isOwner) {
      return res.status(403).json({ message: 'Access denied' });
    }

    Object.assign(appointment, req.body);
    await appointment.save();

    const updatedAppointment = await Appointment.findById(appointment._id)
      .populate('patientId', 'name email')
      .populate('doctorId', 'name specialization hospital');

    res.json({
      message: 'Appointment updated successfully',
      appointment: updatedAppointment
    });
  } catch (error) {
    console.error('Update appointment error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete appointment
const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check permissions
    const isOwner = appointment.patientId.toString() === req.user._id.toString() ||
                    appointment.doctorId.toString() === req.user._id.toString();

    if (!isOwner) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await Appointment.findByIdAndDelete(req.params.id);

    res.json({ message: 'Appointment deleted successfully' });
  } catch (error) {
    console.error('Delete appointment error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createAppointment,
  getAppointments,
  getUpcomingAppointments,
  updateAppointment,
  deleteAppointment
};

