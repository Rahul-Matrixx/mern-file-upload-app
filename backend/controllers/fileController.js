// File Controller - Handle file upload, retrieval, and deletion
const cloudinary = require('../config/cloudinary');
const File = require('../models/File');
const streamifier = require('streamifier');

/**
 * Determine file type based on MIME type
 * @param {string} mimeType - MIME type of file
 * @returns {string} - File category
 */
const getFileType = (mimeType) => {
  if (mimeType.startsWith('image/')) return 'image';
  if (mimeType.startsWith('video/')) return 'video';
  if (mimeType.startsWith('audio/')) return 'audio';
  if (mimeType.includes('pdf') || mimeType.includes('word') || mimeType.includes('sheet')) {
    return 'document';
  }
  return 'other';
};

/**
 * Upload File - Upload file to Cloudinary and save metadata to MongoDB
 * @route POST /api/files/upload
 * @private - Requires JWT token
 */
const uploadFile = async (req, res, next) => {
  try {
    // Validate file exists
    if (!req.file) {
      return res.status(400).json({ 
        success: false, 
        message: 'No file provided' 
      });
    }
    
    const { description } = req.body;
    const file = req.file;
    
    // Upload to Cloudinary from buffer
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        resource_type: 'auto',
        folder: `file-upload/${req.userId}`,
        original_filename: file.originalname,
      },
      async (error, result) => {
        if (error) {
          return next(error);
        }
        
        try {
          // Create file document in MongoDB
          const fileDoc = new File({
            userId: req.userId,
            originalName: file.originalname,
            cloudinaryPublicId: result.public_id,
            fileUrl: result.secure_url,
            fileSize: result.bytes,
            mimeType: file.mimetype,
            fileType: getFileType(file.mimetype),
            description: description || '',
            metadata: {
              width: result.width,
              height: result.height,
              duration: result.duration
            }
          });
          
          // Save to database
          await fileDoc.save();
          
          // Return success with file details
          return res.status(201).json({
            success: true,
            message: 'File uploaded successfully',
            file: {
              id: fileDoc._id,
              originalName: fileDoc.originalName,
              fileUrl: fileDoc.fileUrl,
              fileSize: fileDoc.fileSize,
              fileType: fileDoc.fileType,
              uploadedAt: fileDoc.uploadedAt
            }
          });
        } catch (dbError) {
          // Delete from Cloudinary if DB save fails
          await cloudinary.uploader.destroy(result.public_id);
          next(dbError);
        }
      }
    );
    
    // Pipe file buffer to Cloudinary
    streamifier.createReadStream(file.buffer).pipe(uploadStream);
  } catch (error) {
    next(error);
  }
};

/**
 * Get All Files - Fetch all files uploaded by current user
 * @route GET /api/files
 * @query {number} page - Page number (default: 1)
 * @query {number} limit - Items per page (default: 10)
 * @private - Requires JWT token
 */
const getFiles = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, fileType } = req.query;
    
    // Build query
    let query = { userId: req.userId };
    if (fileType && fileType !== 'all') {
      query.fileType = fileType;
    }
    
    // Calculate pagination
    const skip = (page - 1) * limit;
    
    // Fetch files
    const files = await File.find(query)
      .sort({ uploadedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    // Get total count for pagination
    const total = await File.countDocuments(query);
    
    return res.status(200).json({
      success: true,
      files: files,
      pagination: {
        total: total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get Single File - Fetch specific file details
 * @route GET /api/files/:fileId
 * @private - Requires JWT token
 */
const getFile = async (req, res, next) => {
  try {
    const { fileId } = req.params;
    
    // Find file and verify ownership
    const file = await File.findOne({
      _id: fileId,
      userId: req.userId
    });
    
    if (!file) {
      return res.status(404).json({ 
        success: false, 
        message: 'File not found' 
      });
    }
    
    return res.status(200).json({
      success: true,
      file: file
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete File - Delete file from Cloudinary and MongoDB
 * @route DELETE /api/files/:fileId
 * @private - Requires JWT token
 */
const deleteFile = async (req, res, next) => {
  try {
    const { fileId } = req.params;
    
    // Find file and verify ownership
    const file = await File.findOne({
      _id: fileId,
      userId: req.userId
    });
    
    if (!file) {
      return res.status(404).json({ 
        success: false, 
        message: 'File not found' 
      });
    }
    
    // Delete from Cloudinary
    await cloudinary.uploader.destroy(file.cloudinaryPublicId);
    
    // Delete from MongoDB
    await File.deleteOne({ _id: fileId });
    
    return res.status(200).json({
      success: true,
      message: 'File deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Toggle Favorite - Mark/unmark file as favorite
 * @route PATCH /api/files/:fileId/favorite
 * @private - Requires JWT token
 */
const toggleFavorite = async (req, res, next) => {
  try {
    const { fileId } = req.params;
    
    // Find file and verify ownership
    const file = await File.findOne({
      _id: fileId,
      userId: req.userId
    });
    
    if (!file) {
      return res.status(404).json({ 
        success: false, 
        message: 'File not found' 
      });
    }
    
    // Toggle favorite status
    file.isFavorite = !file.isFavorite;
    await file.save();
    
    return res.status(200).json({
      success: true,
      message: file.isFavorite ? 'Added to favorites' : 'Removed from favorites',
      file: file
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  uploadFile,
  getFiles,
  getFile,
  deleteFile,
  toggleFavorite
};
