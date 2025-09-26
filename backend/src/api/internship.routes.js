const express = require('express');
const router = express.Router();
const {
  getStudentInternships,
  createInternship,
  getInternshipById,
  updateInternshipStatus,
} = require('../controllers/internship.controller.js');
const { protect, authorize } = require('../middleware/auth.middleware.js');
const { upload } = require('../middleware/upload.middleware.js');

// @route   GET /api/internships
// @desc    Get all internships for the logged-in student
// @access  Private
router.get('/internships', protect, getStudentInternships);

// @route   POST /api/internships
// @desc    Create a new internship
// @access  Private (Student)
router.post('/internships', protect, upload.single('offer_letter'), createInternship);

// @route   GET /api/internships/:id
// @desc    Get a single internship by ID
// @access  Private
router.get('/internships/:id', protect, getInternshipById);

// @route   PUT /api/internships/:id/status
// @desc    Update internship status (Admin only)
// @access  Private (Admin)
router.put('/internships/:id/status', protect, authorize('admin'), updateInternshipStatus);

module.exports = router;