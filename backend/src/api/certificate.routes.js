const express = require('express');
const { uploadCertificate } = require('../controllers/certificate.controller');
const { protect, authorize } = require('../middleware/auth.middleware');
const { upload } = require('../middleware/upload.middleware');

const router = express.Router();

// It's better to associate the certificate with a specific internship
// This makes it clear which internship the certificate belongs to.
router.post('/internships/:internshipId/certificate',
    protect,
    authorize('student'),
    upload.single('certificate'),
    uploadCertificate);

module.exports = router;