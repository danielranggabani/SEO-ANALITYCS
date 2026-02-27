const express = require('express');
const router = express.Router();
const analysisController = require('../controllers/analysisController');
const pdfController = require('../controllers/pdfController');

router.post('/analyze', analysisController.analyze);
router.get('/status/:jobId', analysisController.getStatus);
router.post('/export-pdf', pdfController.exportPDF);

module.exports = router;
