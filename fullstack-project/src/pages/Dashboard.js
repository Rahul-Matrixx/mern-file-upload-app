// Dashboard Page - Main application interface for file management
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getFiles, logoutUser } from '../services/api';
import NewUploadForm from '../components/NewUploadForm';
import FileList from '../components/FileList';

const Dashboard = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fileType, setFileType] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [uploadView, setUploadView] = useState('list'); // 'list' or 'upload'
  
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
  // Fetch files when page or fileType changes
  useEffect(() => {
    fetchFiles();
  }, [page, fileType, refreshTrigger]);
  
  // Fetch files from backend
  const fetchFiles = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await getFiles(page, 10, fileType);
      setFiles(response.files);
      setTotalPages(response.pagination.pages);
    } catch (err) {
      setError(err.message || 'Failed to load files');
    } finally {
      setLoading(false);
    }
  };
  
  // Handle logout
  const handleLogout = () => {
    logoutUser();
    logout();
    navigate('/login');
  };
  
  // Trigger file list refresh
  const handleFileUploaded = () => {
    setRefreshTrigger(prev => prev + 1);
    setUploadView('list');
  };
  
  // Handle file deleted
  const handleFileDeleted = () => {
    setRefreshTrigger(prev => prev + 1);
  };
  
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <h1 className="text-3xl font-bold text-blue-600">📁 FileVault Dashboard</h1>
            <p className="text-gray-600">Welcome, {user?.name}!</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* View Toggle Buttons */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setUploadView('list')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              uploadView === 'list'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            My Files
          </button>
          <button
            onClick={() => setUploadView('upload')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              uploadView === 'upload'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Upload New File
          </button>
        </div>

        {/* Upload Form View */}
        {uploadView === 'upload' && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Upload Files</h2>
            <NewUploadForm onFileUploaded={handleFileUploaded} />
          </div>
        )}

        {/* Files List View */}
        {uploadView === 'list' && (
          <>
            {/* Filter Bar */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <div className="flex flex-wrap gap-4 items-center">
                <span className="text-gray-700 font-semibold">Filter by type:</span>
                {['all', 'image', 'video', 'document', 'audio'].map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setFileType(type);
                      setPage(1);
                    }}
                    className={`px-4 py-2 rounded-lg font-medium transition capitalize ${
                      fileType === type
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {type === 'all' ? 'All Files' : type}
                  </button>
                ))}
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p className="text-gray-600 mt-4">Loading files...</p>
              </div>
            )}

            {/* Files Grid */}
            {!loading && files.length > 0 && (
              <>
                <FileList files={files} onFileDeleted={handleFileDeleted} />
                
                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center gap-2 mt-8">
                    <button
                      onClick={() => setPage(Math.max(1, page - 1))}
                      disabled={page === 1}
                      className="px-4 py-2 rounded-lg bg-gray-300 text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-400"
                    >
                      Previous
                    </button>
                    
                    <div className="flex items-center gap-2">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                        <button
                          key={p}
                          onClick={() => setPage(p)}
                          className={`px-3 py-2 rounded-lg ${
                            p === page
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                    
                    <button
                      onClick={() => setPage(Math.min(totalPages, page + 1))}
                      disabled={page === totalPages}
                      className="px-4 py-2 rounded-lg bg-gray-300 text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-400"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Empty State */}
            {!loading && files.length === 0 && (
              <div className="text-center py-12 bg-white rounded-lg shadow">
                <div className="text-6xl mb-4">📁</div>
                <p className="text-gray-600 text-lg">No files found</p>
                <p className="text-gray-500 mb-6">Upload your first file to get started!</p>
                <button
                  onClick={() => setUploadView('upload')}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Upload File
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
