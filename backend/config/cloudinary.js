// Cloudinary Configuration - Setup cloud file storage
const cloudinary = require('cloudinary').v2;

/**
 * Configure Cloudinary with API credentials
 * All credentials come from environment variables
 */
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

// Verify configuration is complete
if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY) {
  console.warn('⚠ Cloudinary configuration incomplete - check environment variables');
}

module.exports = cloudinary;
