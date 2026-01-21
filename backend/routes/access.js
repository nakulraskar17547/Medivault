const express = require('express');
const router = express.Router();
const {
  grantAccess,
  revokeAccess,
  getAccessGrants,
  getDoctorAccesses,
  searchDoctors
} = require('../controllers/accessController');
const { authenticate, isPatient, isDoctor } = require('../middleware/auth');

router.post('/grant', authenticate, isPatient, grantAccess);
router.delete('/revoke/:doctorId', authenticate, isPatient, revokeAccess);
router.get('/grants', authenticate, isPatient, getAccessGrants);
router.get('/doctor/accesses', authenticate, isDoctor, getDoctorAccesses);
router.get('/doctors/search', authenticate, searchDoctors); // Allow both patients and doctors to search

module.exports = router;

