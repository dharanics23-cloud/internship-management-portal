const { WorkLog, Internship } = require('../models');

// @desc    Add a new work log for an internship
// @route   POST /api/work-logs
// @access  Private (Student)
const addWorkLog = async (req, res) => {
  const { internship_id, log_date, title, description, hours_spent } = req.body;
  const student_id = req.user.id;

  try {
    // First, verify that the internship belongs to the logged-in student
    const internship = await Internship.findOne({ where: { id: internship_id, student_id } });

    if (!internship) {
      return res.status(404).json({ message: 'Internship not found or you are not authorized to add logs to it.' });
    }

    const workLog = await WorkLog.create({
      internship_id,
      log_date,
      title,
      description,
      hours_spent,
    });

    res.status(201).json(workLog);
  } catch (error) {
    console.error('Add work log error:', error);
    res.status(500).json({ message: 'Server error while adding work log.' });
  }
};
// ... (rest of the file is correct)
// @desc    Get all work logs for a specific internship
// @route   GET /api/work-logs/internship/:internshipId
// @access  Private (Student)
const getWorkLogsForInternship = async (req, res) => {
  const { internshipId } = req.params;
  const user = req.user;

  try {
    // Security Check: Ensure the user is either an admin or the student who owns the internship.
    const internship = await Internship.findByPk(internshipId);
    if (!internship) {
      return res.status(404).json({ message: 'Internship not found.' });
    }

    if (user.role !== 'admin' && internship.student_id !== user.id) {
      return res.status(404).json({ message: 'Internship not found or unauthorized.' });
    }

    const workLogs = await WorkLog.findAll({ where: { internship_id: internshipId }, order: [['log_date', 'DESC']] });
    res.json(workLogs);
  } catch (error) {
    console.error('Get work logs error:', error);
    res.status(500).json({ message: 'Server error while fetching work logs.' });
  }
};

/**
 * @desc    Update a work log's status
 * @route   PUT /api/work-logs/:id/status
 * @access  Private (Admin)
 */
const updateWorkLogStatus = async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  const allowedStatuses = ['approved', 'rejected', 'resubmit'];
  if (!status || !allowedStatuses.includes(status)) {
    return res.status(400).json({ message: 'Invalid status provided.' });
  }

  try {
    const workLog = await WorkLog.findByPk(id);

    if (!workLog) {
      return res.status(404).json({ message: 'Work log not found.' });
    }

    workLog.status = status;
    await workLog.save();

    res.status(200).json(workLog);
  } catch (error) {
    console.error('Error updating work log status:', error);
    res.status(500).json({ message: 'Server error while updating work log status.' });
  }
};

module.exports = {
  addWorkLog,
  getWorkLogsForInternship,
  updateWorkLogStatus,
};