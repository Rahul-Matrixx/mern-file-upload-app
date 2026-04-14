// Home Page - Landing page for application
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated, user } = useAuth();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-blue-600">📁 FileVault</div>
          </div>
          <div className="flex gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-gray-700">Welcome, {user?.name}!</span>
                <Link
                  to="/dashboard"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-blue-600 px-6 py-2 border border-blue-600 rounded-lg hover:bg-blue-50 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-5xl font-bold text-gray-900">
              Secure Cloud File Management
            </h1>
            <p className="text-xl text-gray-600">
              Upload, manage, and share your files securely in the cloud with FileVault. 
              Experience fast, reliable cloud storage with advanced security features.
            </p>
            
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center gap-3">
                <span className="text-2xl">🔒</span> Secure file encryption
              </li>
              <li className="flex items-center gap-3">
                <span className="text-2xl">☁️</span> Cloud-based storage via Cloudinary
              </li>
              <li className="flex items-center gap-3">
                <span className="text-2xl">⚡</span> Fast uploads and downloads
              </li>
              <li className="flex items-center gap-3">
                <span className="text-2xl">📱</span> View images, videos, and documents
              </li>
            </ul>
            
            {!isAuthenticated && (
              <Link
                to="/register"
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
              >
                Get Started Free
              </Link>
            )}
          </div>
          
          {/* Right Image */}
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="text-8xl mb-4">📊</div>
            <p className="text-gray-600 text-lg">
              Manage all your files in one place
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-6 border-2 border-blue-100 rounded-lg hover:shadow-lg transition">
              <div className="text-5xl mb-4">📤</div>
              <h3 className="text-xl font-bold mb-3">Easy Upload</h3>
              <p className="text-gray-600">
                Drag and drop or click to upload files. Support for images, videos, 
                documents, and audio files.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="p-6 border-2 border-blue-100 rounded-lg hover:shadow-lg transition">
              <div className="text-5xl mb-4">🔐</div>
              <h3 className="text-xl font-bold mb-3">JWT Security</h3>
              <p className="text-gray-600">
                Your data is protected with JWT authentication and secure API endpoints.
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className="p-6 border-2 border-blue-100 rounded-lg hover:shadow-lg transition">
              <div className="text-5xl mb-4">👁️</div>
              <h3 className="text-xl font-bold mb-3">File Preview</h3>
              <p className="text-gray-600">
                Preview images and videos directly from your dashboard without downloading.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p>&copy; 2024 FileVault. All rights reserved. Secure cloud file management system.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
