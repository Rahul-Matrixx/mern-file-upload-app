// UploadForm Component - Handle file uploads
import React, { useState, useRef } from 'react';
import { uploadFile } from '../services/api';

const UploadForm = ({ onFileUploaded }) => {
  const [file, setFile] = useState(null);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);
  
  // Handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    
    if (!selectedFile) {
      setFile(null);
      setError('');
      return;
    }
    
    // Check file size (100MB limit)
    if (selectedFile.size > 100 * 1024 * 1024) {
      setError('File size exceeds 100MB limit');
      setFile(null);
      return;
    }
    
    setFile(selectedFile);
    setError('');
    setSuccess('');
  };
  
  // Handle drag and drop
  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('bg-blue-50', 'border-blue-500');
  };
  
  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('bg-blue-50', 'border-blue-500');
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('bg-blue-50', 'border-blue-500');
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileChange({ target: { files: [droppedFile] } });
    }
  };
  
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      setError('Please select a file');
      return;
    }
    
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          const next = prev + Math.random() * 30;
          return next > 90 ? 90 : next;
        });
      }, 500);
      
      const response = await uploadFile(file, description);
      
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      setSuccess(`File "${response.file.originalName}" uploaded successfully!`);
      setFile(null);
      setDescription('');
      setUploadProgress(0);
      
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      
      // Call parent callback
      setTimeout(() => {
        onFileUploaded();
      }, 1000);
    } catch (err) {
      setError(err.message || 'Upload failed. Please try again.');
      setUploadProgress(0);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="space-y-6">
      {/* Error Message */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}
      
      {/* Success Message */}
      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
          {success}
        </div>
      )}
      
      {/* Drag and Drop Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition"
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          id="file-input"
          disabled={loading}
        />
        
        <label htmlFor="file-input" className="cursor-pointer block">
          <div className="text-5xl mb-4">📤</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Drop file here or click to browse
          </h3>
          <p className="text-gray-600 mb-4">
            Supported formats: Images (JPG, PNG, GIF, WebP), Videos (MP4, WebM), Audio (MP3, WAV), Documents (PDF, Word, Excel)
          </p>
          <p className="text-sm text-gray-500">Maximum file size: 100MB</p>
        </label>
      </div>
      
      {/* Selected File Info */}
      {file && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4 flex-1">
              <div className="text-3xl">
                {file.type.startsWith('image/') && '🖼️'}
                {file.type.startsWith('video/') && '🎬'}
                {file.type.startsWith('audio/') && '🎵'}
                {file.type.includes('pdf') && '📄'}
                {file.type.includes('word') && '📝'}
                {file.type.includes('sheet') && '📊'}
                {!file.type.startsWith('image/') && !file.type.startsWith('video/') && !file.type.startsWith('audio/') && !file.type.includes('pdf') && !file.type.includes('word') && !file.type.includes('sheet') && '📁'}
              </div>
              <div>
                <p className="font-semibold text-gray-800">{file.name}</p>
                <p className="text-sm text-gray-600">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                <p className="text-sm text-gray-600">{file.type}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setFile(null);
                if (fileInputRef.current) {
                  fileInputRef.current.value = '';
                }
              }}
              className="text-red-600 hover:text-red-800 text-2xl"
            >
              ✕
            </button>
          </div>
        </div>
      )}
      
      {/* Description Field */}
      <div>
        <label className="block text-gray-700 font-semibold mb-2">File Description (Optional)</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add a description for this file..."
          maxLength="500"
          rows="3"
          disabled={loading}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        ></textarea>
        <p className="text-sm text-gray-500 mt-1">{description.length}/500 characters</p>
      </div>
      
      {/* Progress Bar */}
      {uploadProgress > 0 && (
        <div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-blue-600 h-full transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600 mt-2">{Math.round(uploadProgress)}% uploaded</p>
        </div>
      )}
      
      {/* Upload Button */}
      <button
        onClick={handleSubmit}
        disabled={!file || loading}
        className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? `Uploading... ${Math.round(uploadProgress)}%` : 'Upload File'}
      </button>
    </div>
  );
};

export default UploadForm;
