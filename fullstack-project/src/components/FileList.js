// FileList Component - Display uploaded files in a grid
import React, { useState } from 'react';
import { deleteFile, toggleFileFavorite } from '../services/api';
import FilePreview from './FilePreview';

const FileList = ({ files, onFileDeleted }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loadingDelete, setLoadingDelete] = useState({});
  const [favorites, setFavorites] = useState(
    files.reduce((acc, file) => ({
      ...acc,
      [file._id]: file.isFavorite
    }), {})
  );
  
  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };
  
  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  // Get file icon based on type
  const getFileIcon = (fileType, mimeType) => {
    if (fileType === 'image') return '🖼️';
    if (fileType === 'video') return '🎬';
    if (fileType === 'audio') return '🎵';
    if (fileType === 'document') return '📄';
    return '📁';
  };
  
  // Handle delete file
  const handleDeleteFile = async (fileId) => {
    if (!window.confirm('Are you sure you want to delete this file?')) {
      return;
    }
    
    setLoadingDelete(prev => ({ ...prev, [fileId]: true }));
    
    try {
      await deleteFile(fileId);
      onFileDeleted();
    } catch (error) {
      alert(error.message || 'Failed to delete file');
    } finally {
      setLoadingDelete(prev => ({ ...prev, [fileId]: false }));
    }
  };
  
  // Handle toggle favorite
  const handleToggleFavorite = async (fileId) => {
    try {
      await toggleFileFavorite(fileId);
      setFavorites(prev => ({
        ...prev,
        [fileId]: !prev[fileId]
      }));
    } catch (error) {
      alert(error.message || 'Failed to update favorite');
    }
  };
  
  if (!files || files.length === 0) {
    return null;
  }
  
  return (
    <>
      {/* File Preview Modal */}
      {selectedFile && (
        <FilePreview 
          file={selectedFile} 
          onClose={() => setSelectedFile(null)} 
        />
      )}
      
      {/* Files Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {files.map((file) => (
          <div
            key={file._id}
            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
          >
            {/* File Thumbnail */}
            <div
              className="bg-gray-100 h-40 flex items-center justify-center cursor-pointer group relative overflow-hidden"
              onClick={() => setSelectedFile(file)}
            >
              {/* Display thumbnail for images/videos */}
              {(file.fileType === 'image' || file.fileType === 'video') && (
                <img
                  src={file.fileUrl}
                  alt={file.originalName}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
              )}
              
              {/* Icon for other file types */}
              {file.fileType !== 'image' && file.fileType !== 'video' && (
                <div className="text-6xl">{getFileIcon(file.fileType, file.mimeType)}</div>
              )}
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
                <button className="bg-white text-gray-800 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
                  Preview
                </button>
              </div>
            </div>
            
            {/* File Info */}
            <div className="p-4">
              {/* File Name */}
              <h3 className="font-bold text-gray-800 truncate mb-2 text-sm">
                {file.originalName}
              </h3>
              
              {/* File Meta */}
              <div className="space-y-1 text-xs text-gray-600 mb-4">
                <p>Size: {formatFileSize(file.fileSize)}</p>
                <p>Type: {file.fileType}</p>
                <p>Uploaded: {formatDate(file.uploadedAt)}</p>
              </div>
              
              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleToggleFavorite(file._id)}
                  className={`flex-1 py-2 rounded-lg font-semibold transition text-sm ${
                    favorites[file._id]
                      ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  title={favorites[file._id] ? 'Remove from favorites' : 'Add to favorites'}
                >
                  {favorites[file._id] ? '⭐' : '☆'}
                </button>
                
                <a
                  href={file.fileUrl}
                  download={file.originalName}
                  className="flex-1 py-2 bg-blue-100 text-blue-700 rounded-lg font-semibold hover:bg-blue-200 transition text-sm text-center"
                  title="Download file"
                >
                  ⬇️ Download
                </a>
                
                <button
                  onClick={() => handleDeleteFile(file._id)}
                  disabled={loadingDelete[file._id]}
                  className="flex-1 py-2 bg-red-100 text-red-700 rounded-lg font-semibold hover:bg-red-200 transition disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  title="Delete file"
                >
                  {loadingDelete[file._id] ? '⏳' : '🗑️'}
                </button>
              </div>
              
              {/* Description */}
              {file.description && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-600">{file.description}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default FileList;
