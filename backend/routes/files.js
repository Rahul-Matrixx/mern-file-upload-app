// File Routes - Handle file upload and management endpoints
const express = require('express');
const fileController = require('../controllers/fileController');
const authMiddleware = require('../middleware/auth');
const upload = require('../config/multer');

const router = express.Router();

/**
 * @route POST /api/files/upload
 * @desc Upload a new file to Cloudinary
 * @access Private
 */
router.post(
  '/upload',
  authMiddleware,
  upload.single('file'),
  fileController.uploadFile
);

/**
 * @route GET /api/files
 * @desc Get all files for current user
 * @access Private
 * @query page - Page number for pagination
 * @query limit - Items per page
 * @query fileType - Filter by file type (image, video, document, audio, all)
 */
router.get(
  '/',
  authMiddleware,
  fileController.getFiles
);

/**
 * @route GET /api/files/:fileId
 * @desc Get specific file details
 * @access Private
 */
router.get(
  '/:fileId',
  authMiddleware,
  fileController.getFile
);

/**
 * @route DELETE /api/files/:fileId
 * @desc Delete a file
 * @access Private
 */
router.delete(
  '/:fileId',
  authMiddleware,
  fileController.deleteFile
);

/**
 * @route PATCH /api/files/:fileId/favorite
 * @desc Toggle favorite status of a file
 * @access Private
 */
router.patch(
  '/:fileId/favorite',
  authMiddleware,
  fileController.toggleFavorite
);

module.exports = router;
