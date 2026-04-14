// FilePreview Component - Display file preview in modal
import React from 'react';

const FilePreview = ({ file, onClose }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-96 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold truncate">{file.originalName}</h2>
          <button
            onClick={onClose}
            className="text-2xl hover:text-gray-300 transition"
            title="Close"
          >
            ✕
          </button>
        </div>
        
        {/* Preview Content */}
        <div className="flex-1 overflow-auto bg-gray-100 p-6 flex items-center justify-center">
          {file.fileType === 'image' && (
            <img
              src={file.fileUrl}
              alt={file.originalName}
              className="max-w-full max-h-full object-contain rounded"
            />
          )}
          
          {file.fileType === 'video' && (
            <video
              controls
              className="max-w-full max-h-full rounded"
              style={{ maxHeight: 'calc(100% - 40px)' }}
            >
              <source src={file.fileUrl} type={file.mimeType} />
              Your browser does not support the video tag.
            </video>
          )}
          
          {file.fileType === 'audio' && (
            <div className="text-center">
              <div className="text-6xl mb-4">🎵</div>
              <audio
                controls
                className="w-full"
              >
                <source src={file.fileUrl} type={file.mimeType} />
                Your browser does not support the audio element.
              </audio>
            </div>
          )}
          
          {file.fileType === 'document' && (
            <div className="text-center">
              <div className="text-6xl mb-4">📄</div>
              <p className="text-gray-600 mb-4">Document preview not available</p>
              <a
                href={file.fileUrl}
                download={file.originalName}
                className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Download Document
              </a>
            </div>
          )}
          
          {file.fileType === 'other' && (
            <div className="text-center">
              <div className="text-6xl mb-4">📁</div>
              <p className="text-gray-600 mb-4">Preview not available for this file type</p>
              <a
                href={file.fileUrl}
                download={file.originalName}
                className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Download File
              </a>
            </div>
          )}
        </div>
        
        {/* File Info */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 space-y-2 text-sm text-gray-700">
          <p><strong>Type:</strong> {file.fileType}</p>
          <p><strong>Size:</strong> {formatFileSize(file.fileSize)}</p>
          <p><strong>Uploaded:</strong> {formatDate(file.uploadedAt)}</p>
          {file.description && (
            <p><strong>Description:</strong> {file.description}</p>
          )}
          {file.metadata?.width && (
            <p><strong>Dimensions:</strong> {file.metadata.width}x{file.metadata.height}</p>
          )}
          {file.metadata?.duration && (
            <p><strong>Duration:</strong> {Math.floor(file.metadata.duration)} seconds</p>
          )}
        </div>
        
        {/* Actions */}
        <div className="bg-white px-6 py-4 flex gap-3 border-t border-gray-200">
          <a
            href={file.fileUrl}
            download={file.originalName}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition text-center font-semibold"
          >
            Download
          </a>
          <button
            onClick={onClose}
            className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-lg hover:bg-gray-400 transition font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilePreview;
