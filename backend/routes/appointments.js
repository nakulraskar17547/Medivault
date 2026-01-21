const express = require('express');
const router = express.Router();
const {
  createAppointment,
  getAppointments,
  getUpcomingAppointments,
  updateAppointment,
  deleteAppointment
} = require('../controllers/appointmentsController');
const { authenticate, isPatientOrDoctor } = require('../middleware/auth');

router.post('/', authenticate, isPatientOrDoctor, createAppointment);
router.get('/upcoming', authenticate, isPatientOrDoctor, getUpcomingAppointments);
router.get('/patient/:patientId?', authenticate, isPatientOrDoctor, getAppointments);
router.get('/', authenticate, isPatientOrDoctor, getAppointments);
router.put('/:id', authenticate, isPatientOrDoctor, updateAppointment);
router.delete('/:id', authenticate, isPatientOrDoctor, deleteAppointment);

module.exports = router;

