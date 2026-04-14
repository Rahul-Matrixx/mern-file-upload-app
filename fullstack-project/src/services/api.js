// API Service - Centralized HTTP client for backend communication
import axios from 'axios';

// Create axios instance with base URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to every request if it exists
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors globally
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // If token expired, logout user
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ============ AUTHENTICATION APIS ============

/**
 * Register new user
 * @param {string} name - User's name
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @param {string} confirmPassword - Confirm password
 */
export const registerUser = async (name, email, password, confirmPassword) => {
  try {
    const response = await apiClient.post('/auth/register', {
      name,
      email,
      password,
      confirmPassword
    });
    
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Registration failed' };
  }
};

/**
 * Login user
 * @param {string} email - User's email
 * @param {string} password - User's password
 */
export const loginUser = async (email, password) => {
  try {
    const response = await apiClient.post('/auth/login', {
      email,
      password
    });
    
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Login failed' };
  }
};

/**
 * Get current user profile
 */
export const getCurrentUser = async () => {
  try {
    const response = await apiClient.get('/auth/me');
    return response.data.user;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch user' };
  }
};

/**
 * Logout user
 */
export const logoutUser = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// ============ FILE MANAGEMENT APIS ============

/**
 * Upload file to Cloudinary
 * @param {FormData} formData - Form data with file
 * @param {string} description - File description
 */
export const uploadFile = async (file, description = '') => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('description', description);
    
    const response = await apiClient.post('/files/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'File upload failed' };
  }
};

/**
 * Get all files for current user
 * @param {number} page - Page number
 * @param {number} limit - Items per page
 * @param {string} fileType - Filter by file type
 */
export const getFiles = async (page = 1, limit = 10, fileType = 'all') => {
  try {
    const response = await apiClient.get('/files', {
      params: {
        page,
        limit,
        fileType
      }
    });
    
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch files' };
  }
};

/**
 * Get single file details
 * @param {string} fileId - File ID
 */
export const getFile = async (fileId) => {
  try {
    const response = await apiClient.get(`/files/${fileId}`);
    return response.data.file;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch file' };
  }
};

/**
 * Delete file
 * @param {string} fileId - File ID
 */
export const deleteFile = async (fileId) => {
  try {
    const response = await apiClient.delete(`/files/${fileId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to delete file' };
  }
};

/**
 * Toggle file favorite status
 * @param {string} fileId - File ID
 */
export const toggleFileFavorite = async (fileId) => {
  try {
    const response = await apiClient.patch(`/files/${fileId}/favorite`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to update favorite' };
  }
};

export default apiClient;
