const express = require('express');
const multer = require('multer');
const { cloudinary, storage } = require('../config/cloudinary');

const router = express.Router();

const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only images and PDFs are allowed.'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

router.post('/upload', upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded.' });
    }

    const { title, description } = req.body;

    return res.status(201).json({
      message: 'Upload successful',
      fileUrl: req.file.path,
      publicId: req.file.filename,
      title: title || null,
      description: description || null,
    });
  } catch (error) {
    next(error);
  }
});

router.delete('/delete/:id', async (req, res, next) => {
  try {
    const publicId = req.params.id;

    if (!publicId) {
      return res.status(400).json({ message: 'Missing public_id parameter.' });
    }

    const result = await cloudinary.uploader.destroy(publicId, { resource_type: 'auto' });

    if (result.result !== 'ok' && result.result !== 'not found') {
      return res.status(500).json({ message: 'Could not delete file from Cloudinary.', details: result });
    }

    return res.status(200).json({ message: 'Delete successful', result });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
