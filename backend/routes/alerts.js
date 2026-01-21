const express = require('express');
const router = express.Router();
const { getHealthAlerts } = require('../controllers/alertsController');
const { authenticate, isPatientOrDoctor } = require('../middleware/auth');

router.get('/:patientId?', authenticate, isPatientOrDoctor, getHealthAlerts);

module.exports = router;

