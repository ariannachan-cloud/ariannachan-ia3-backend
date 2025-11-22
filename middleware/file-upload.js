const multer = require('multer');
const { v4: uuidv4 } = require('uuid');

// Define the allowed MIME types for image uploads
const MIME_TYPE_MAP = {
  'image/png': 'png',
  'image/jpeg': 'jpeg',
  'image/jpg': 'jpg'
};

// Create and export the Multer instance directly
module.exports = multer({
  // Set a maximum file size limit (e.g., 500kb)
  limits: 500000, 
  
  // Set storage location and file naming logic
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      // The destination folder where Multer saves the file
      cb(null, 'uploads/images'); 
    },
    filename: (req, file, cb) => {
      // Get the extension (e.g., 'png', 'jpeg') from the file's MIME type
      const ext = MIME_TYPE_MAP[file.mimetype];
      // Create a unique file name: UUID + '.' + extension
      cb(null, uuidv4() + '.' + ext); 
    }
  }),
  
  // File filtering function to ensure only allowed image types are uploaded
  fileFilter: (req, file, cb) => {
    // Check if the file's MIME type is in our allowed map
    const isValid = !!MIME_TYPE_MAP[file.mimetype]; 
    let error = isValid ? null : new Error('Invalid mime type!');
    // Pass the error (or null) and the validity boolean
    cb(error, isValid); 
  }
});