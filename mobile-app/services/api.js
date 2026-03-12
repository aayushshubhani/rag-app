/**
 * API Service
 * 
 * Handles all communication with the backend RAG server
 * Provides methods for asking questions and uploading documents
 */

import axios from 'axios';
import config from '../config';

// Get API base URL from config
const API_BASE_URL = `${config.API_URL}/api`;

console.log('🌐 API URL:', config.API_URL);
console.log('🔗 Full API Base URL:', API_BASE_URL);

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: config.API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Ask a question using RAG
 * @param {string} question - The user's question
 * @returns {Promise} - Response with answer, sources, and similarity score
 */
export const askQuestion = async (question) => {
  try {
    console.log('📤 Sending question to:', `${API_BASE_URL}/ask`);
    console.log('❓ Question:', question);
    
    const response = await api.post('/ask', { question });
    
    console.log('✅ Response received successfully');
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error('❌ Ask question error:', error.message);
    console.error('📍 Error details:', {
      code: error.code,
      message: error.message,
      url: error.config?.url,
      baseURL: error.config?.baseURL,
    });
    
    let errorMessage = 'Failed to get answer';
    
    if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT') {
      errorMessage = `Cannot connect to server at ${config.API_URL}. Please check:\n1. Backend server is running\n2. Using correct IP address for your device`;
    } else if (error.message === 'Network Error') {
      errorMessage = `Network error - cannot reach ${config.API_URL}.\n\nTroubleshooting:\n• Android Emulator: Use http://10.0.2.2:3545\n• Physical Device: Use http://10.12.48.122:3545\n• iOS Simulator: Use http://localhost:3545`;
    } else {
      errorMessage = error.response?.data?.error || error.message || errorMessage;
    }
    
    return {
      success: false,
      error: errorMessage,
    };
  }
};

/**
 * Upload a new document to the knowledge base
 * @param {string} text - Document text content
 * @param {object} metadata - Optional metadata (category, title, etc.)
 * @returns {Promise} - Response indicating success or failure
 */
export const uploadDocument = async (text, metadata = {}) => {
  try {
    const response = await api.post('/uploadDocument', { text, metadata });
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error('Upload document error:', error);
    return {
      success: false,
      error: error.response?.data?.error || error.message || 'Failed to upload document',
    };
  }
};

/**
 * Check server health
 * @returns {Promise} - Server status
 */
export const checkHealth = async () => {
  try {
    const healthUrl = config.API_URL + '/health';
    const response = await axios.get(healthUrl, { timeout: 5000 });
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: 'Server is not reachable',
    };
  }
};

export default {
  askQuestion,
  uploadDocument,
  checkHealth,
};
