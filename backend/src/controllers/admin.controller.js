const { User, Internship } = require('../models');

/**
 * @desc    Get all users with the 'student' role
 * @route   GET /api/admin/students
 * @access  Private (Admin)
 */
const getAllStudents = async (req, res) => {
  try {
    const students = await User.findAll({
      where: { role: 'student' },
      attributes: ['id', 'name', 'email'], // Don't send password hash
      include: {
        model: Internship,
        attributes: ['id'], // Just need the count
      },
    });
    res.json(students);
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ message: 'Server error while fetching students.' });
  }
};

/**
 * @desc    Get a single student by ID with their internships
 * @route   GET /api/admin/students/:id
 * @access  Private (Admin)
 */
const getStudentById = async (req, res) => {
  try {
    const student = await User.findByPk(req.params.id, {
      attributes: ['id', 'name', 'email', 'role'],
      include: [{
        model: Internship,
        order: [['created_at', 'DESC']]
      }],
    });

    // This route is specifically for students.
    // If an admin tries to view another admin, or a non-existent user, it should be a 404.
    if (!student || student.role !== 'student') {
      return res.status(404).json({ message: 'Student not found.' });
    }
    res.json(student);
  } catch (error) {
    console.error('Error fetching student details:', error);
    res.status(500).json({ message: 'Server error while fetching student details.' });
  }
};

module.exports = { getAllStudents, getStudentById };