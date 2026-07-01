const express = require('express');
const router = express.Router();
const analyzeController = require('../controllers/analyzeController');

router.get('/health', analyzeController.healthCheck);
router.post('/analyze', analyzeController.analyzeSequence);

module.exports = router;
