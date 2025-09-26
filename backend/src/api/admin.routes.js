const express = require('express');
const router = express.Router();
const { getAllStudents, getStudentById } = require('../controllers/admin.controller.js');
const { protect, authorize } = require('../middleware/auth.middleware.js');

// All routes in this file are protected and for admins only
router.use(protect, authorize('admin'));

router.get('/admin/students', getAllStudents);
router.get('/admin/students/:id', getStudentById);

module.exports = router;