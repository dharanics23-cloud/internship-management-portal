const { Certificate, Internship } = require('../models');
const fs = require('fs');

// @desc      Upload a completion certificate for an internship
// @route     POST /api/internships/:internshipId/certificate
// @access    Private (Student)
const uploadCertificate = async (req, res) => {
  const { internshipId } = req.params;
  const student_id = req.user.id;

  // Check if a file was uploaded
  if (!req.file) {
    return res.status(400).json({ message: 'Please upload a file.' });
  }
  
  try {
    // 1. Find the internship to ensure it exists and belongs to the student
    const internship = await Internship.findOne({ where: { id: internshipId, student_id } });
    
    // 2. Verify internship exists and ownership
    if (!internship) {
      fs.unlinkSync(req.file.path);
      return res.status(404).json({ message: 'Internship not found or you are not authorized.' });
    }

    // 3. Verify the internship has been approved
    if (internship.status !== 'approved') {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: 'You can only upload a certificate for an approved internship.' });
    }
    
    // 4. Check if a certificate already exists for this internship
    const existingCertificate = await Certificate.findOne({ where: { internship_id: internshipId } });
    if (existingCertificate) {
        fs.unlinkSync(req.file.path);
        return res.status(400).json({ message: 'A certificate for this internship has already been uploaded.' });
    }
    
    // 5. Create a new record in the Certificate table
    const certificate = await Certificate.create({
      internship_id: internshipId,
      file_path: req.file.path,
      file_name: req.file.filename,
    });
    
    // To keep the frontend simple, we can refetch the internship with its certificate
    const updatedInternship = await Internship.findByPk(internshipId, {
        include: { model: Certificate, as: 'Certificate' }
    });
    
    res.status(201).json(updatedInternship);
  } catch (error) {
    // If there's an error after file upload, delete the file
    fs.unlinkSync(req.file.path);
    console.error('Certificate upload error:', error);
    res.status(500).json({ message: 'Server error during certificate upload.' });
  }
};

module.exports = {
  uploadCertificate,
};