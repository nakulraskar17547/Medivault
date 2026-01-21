const express = require('express');
const router = express.Router();
const { 
  createRecord, 
  getPatientRecords, 
  getRecord, 
  updateRecord,
  getHealthSummary 
} = require('../controllers/recordsController');
const { authenticate, isPatientOrDoctor } = require('../middleware/auth');

router.post('/', authenticate, isPatientOrDoctor, createRecord);
router.get('/patient/:patientId?', authenticate, isPatientOrDoctor, getPatientRecords);
router.get('/summary/:patientId?', authenticate, isPatientOrDoctor, getHealthSummary);
router.get('/:id', authenticate, isPatientOrDoctor, getRecord);
router.put('/:id', authenticate, isPatientOrDoctor, updateRecord);

module.exports = router;

