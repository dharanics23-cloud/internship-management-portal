const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Set up storage engine
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Determine upload directory based on the field name ('offer_letter' or 'certificate')
    const field = file.fieldname;
    let uploadDir = 'uploads/';

    if (field === 'offer_letter') {
      uploadDir += 'offers';
    } else if (field === 'certificate') {
      uploadDir += 'certificates';
    } else {
      uploadDir += 'other';
    }

    // Ensure the directory exists
    fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Create a unique filename to avoid overwrites
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const prefix = file.fieldname === 'offer_letter' ? 'offer' : 'cert'; // Use 'cert' prefix for certificates
    cb(null, `${prefix}-${uniqueSuffix}${path.extname(file.originalname)}`);
  },
});

// Initialize multer with storage configuration
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB file size limit
});

module.exports = { upload };