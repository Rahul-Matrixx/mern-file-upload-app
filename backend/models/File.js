// File Model - Stores metadata about uploaded files
const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema(
  {
    // Reference to the user who uploaded the file
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    
    // Original filename
    originalName: {
      type: String,
      required: [true, 'Please provide file name'],
      trim: true
    },
    
    // Cloudinary public ID for identification
    cloudinaryPublicId: {
      type: String,
      required: true,
      unique: true
    },
    
    // Secure URL to access the file
    fileUrl: {
      type: String,
      required: [true, 'Please provide file URL']
    },
    
    // File size in bytes
    fileSize: {
      type: Number,
      required: true
    },
    
    // MIME type (image/png, video/mp4, etc.)
    mimeType: {
      type: String,
      required: true
    },
    
    // File type category (image, video, document, etc.)
    fileType: {
      type: String,
      enum: ['image', 'video', 'document', 'audio', 'other'],
      required: true
    },
    
    // Dimensions for images/videos
    metadata: {
      width: Number,
      height: Number,
      duration: Number // For videos
    },
    
    // When file was uploaded
    uploadedAt: {
      type: Date,
      default: Date.now
    },
    
    // User-provided description
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters']
    },
    
    // Is file marked as favorite
    isFavorite: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

// Index for faster queries
fileSchema.index({ userId: 1, uploadedAt: -1 });

module.exports = mongoose.model('File', fileSchema);
