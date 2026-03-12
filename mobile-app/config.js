/**
 * Configuration File
 * 
 * Centralized configuration for the mobile app
 * Update API_URL based on your environment
 */

// IMPORTANT: Update this based on your environment
// For iOS simulator: use 'localhost'
// For Android emulator: use '10.0.2.2'
// For physical device: use your computer's local IP address (e.g., '192.168.1.XXX')

// To find your IP address:
// - macOS/Linux: Run 'ifconfig | grep inet' or 'ipconfig getifaddr en0'
// - Windows: Run 'ipconfig' and look for IPv4 Address

// Your computer's local IP: 10.12.43.190

const config = {
  // API Configuration - Try these in order if one doesn't work:
  
  // For physical device on same WiFi - CURRENTLY ACTIVE
  API_URL: 'http://10.12.43.190:3545',
  
  // Option 2: For Android Emulator (uncomment if using emulator)
  // API_URL: 'http://10.0.2.2:3545',
  
  // Option 3: For iOS Simulator (uncomment if needed)
  // API_URL: 'http://localhost:3545',
  
  // Request timeout
  API_TIMEOUT: 30000,
  
  // App Configuration
  APP_NAME: 'RAG AI Assistant',
  APP_VERSION: '1.0.0',
  
  // Feature Flags
  ENABLE_DEBUG_LOGS: __DEV__, // Only in development
};

export default config;
