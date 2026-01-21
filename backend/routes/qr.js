const express = require('express');
const router = express.Router();
const { generateQRCode, scanQRCode, getQRCode } = require('../controllers/qrController');
const { authenticate, isPatientOrDoctor } = require('../middleware/auth');

router.get('/generate/:patientId?', authenticate, isPatientOrDoctor, generateQRCode);
router.get('/:patientId?', authenticate, isPatientOrDoctor, getQRCode);
router.post('/scan', authenticate, isPatientOrDoctor, scanQRCode);

module.exports = router;

