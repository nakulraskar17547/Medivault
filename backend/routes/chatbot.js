const express = require('express');
const router = express.Router();
const { chatWithAI, getHealthInsights } = require('../controllers/chatbotController');
const { authenticate } = require('../middleware/auth');

router.post('/chat', authenticate, chatWithAI);
router.get('/insights', authenticate, getHealthInsights);

module.exports = router;
