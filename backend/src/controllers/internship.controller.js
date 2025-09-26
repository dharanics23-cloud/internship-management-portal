const { Internship } = require('../models');
const fs = require('fs');

/**
 * @desc    Get all internships for the logged-in student
 * @route   GET /api/internships
 * @access  Private (Student)
 */
const getStudentInternships = async (req, res) => {
  try {
    // The user's ID is attached to the request object by the auth middleware
    const userId = req.user.id;

    // Admins should not use this route, but as a safeguard:
    if (req.user.role === 'admin') {
      return res.status(403).json({ message: 'Admins should use admin-specific routes.' });
    }

    const internships = await Internship.findAll({
      where: { student_id: userId },
      order: [['created_at', 'DESC']], // Show the newest internships first
    });

    res.status(200).json(internships);
  } catch (error) {
    console.error('Error fetching student internships:', error);
    res.status(500).json({ message: 'Server error while fetching internships.' });
  }
};

/**
 * @desc    Create a new internship
 * @route   POST /api/internships
 * @access  Private (Student)
 */
const createInternship = async (req, res) => {
  const { company_name, role, start_date, end_date } = req.body;
  const student_id = req.user.id;

  if (!req.file) {
    return res.status(400).json({ message: 'Offer letter file is required.' });
  }

  try {
    const newInternship = await Internship.create({
      student_id,
      company_name,
      role,
      start_date,
      end_date,
      offer_letter_path: req.file.path,
    });

    res.status(201).json(newInternship);
  } catch (error) {
    // If a file was uploaded but the database operation failed, delete the orphaned file.
    if (req.file && req.file.path) {
      fs.unlinkSync(req.file.path);
    }
    console.error('Error creating internship:', error);
    res.status(500).json({ message: 'Server error while creating internship.' });
  }
};

/**
 * @desc    Get a single internship by ID
 * @route   GET /api/internships/:id
 * @access  Private
 */
const getInternshipById = async (req, res) => {
  try {
    const internship = await Internship.findByPk(req.params.id, {
      include: 'Certificate' // Eager load the Certificate
    });

    if (!internship) {
      return res.status(404).json({ message: 'Internship not found.' });
    }

    // Security check: Ensure the user is either the student who owns the internship or an admin.
    if (req.user.role !== 'admin' && internship.student_id !== req.user.id) {
      return res.status(403).json({ message: 'User not authorized to view this internship.' });
    }

    res.status(200).json(internship);
  } catch (error) {
    console.error('Error fetching internship by ID:', error);
    res.status(500).json({ message: 'Server error while fetching internship.' });
  }
};

/**
 * @desc    Update internship status by Admin
 * @route   PUT /api/internships/:id/status
 * @access  Private (Admin)
 */
const updateInternshipStatus = async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  // Basic validation for the status field
  const allowedStatuses = ['pending', 'approved', 'rejected', 'completed'];
  if (!status || !allowedStatuses.includes(status)) {
    return res.status(400).json({ message: 'Invalid status provided.' });
  }

  try {
    const internship = await Internship.findByPk(id);

    if (!internship) {
      return res.status(404).json({ message: 'Internship not found.' });
    }

    internship.status = status;
    await internship.save();

    res.status(200).json(internship);
  } catch (error) {
    console.error('Error updating internship status:', error);
    res.status(500).json({ message: 'Server error while updating status.' });
  }
};

module.exports = {
  getStudentInternships,
  createInternship,
  getInternshipById,
  updateInternshipStatus,
};