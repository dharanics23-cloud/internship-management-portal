const express = require('express');
const router = express.Router();
const {
  addWorkLog,
  getWorkLogsForInternship,
  updateWorkLogStatus,
} = require('../controllers/work_log.controller.js');
const { protect, authorize } = require('../middleware/auth.middleware.js');

// Student routes
router.post('/work-logs', protect, authorize('student'), addWorkLog);

// Routes accessible by both student (for their own) and admin
router.get('/work-logs/internship/:internshipId', protect, getWorkLogsForInternship);

// Admin-only routes
router.put('/work-logs/:id/status', protect, authorize('admin'), updateWorkLogStatus);

module.exports = router;