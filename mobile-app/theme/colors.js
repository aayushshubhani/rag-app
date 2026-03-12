/**
 * Color Theme System
 * Supports both Dark and Light modes
 * Auto-detects system theme preference
 */

export const lightColors = {
  // Primary Brand Colors
  primary: '#6366f1',      // Indigo
  primaryLight: '#818cf8',
  primaryDark: '#4f46e5',
  
  // Background Colors
  background: '#f8fafc',   // Light gray-blue
  surface: '#ffffff',
  surfaceAlt: '#f1f5f9',
  
  // Text Colors
  text: '#0f172a',         // Near black
  textSecondary: '#475569',
  textTertiary: '#94a3b8',
  
  // Accent Colors
  accent: '#ec4899',       // Pink accent
  success: '#10b981',      // Green
  warning: '#f59e0b',      // Orange
  error: '#ef4444',        // Red
  info: '#3b82f6',         // Blue
  
  // UI Elements
  border: '#e2e8f0',
  divider: '#cbd5e1',
  shadow: 'rgba(0, 0, 0, 0.08)',
  
  // Search Bar
  searchBackground: '#ffffff',
  searchBorder: '#e2e8f0',
  searchPlaceholder: '#94a3b8',
  
  // Cards
  cardBackground: '#ffffff',
  cardBorder: '#e2e8f0',
};

export const darkColors = {
  // Primary Brand Colors
  primary: '#818cf8',      // Lighter indigo for dark mode
  primaryLight: '#a5b4fc',
  primaryDark: '#6366f1',
  
  // Background Colors
  background: '#0f172a',   // Dark blue-black
  surface: '#1e293b',
  surfaceAlt: '#334155',
  
  // Text Colors
  text: '#f8fafc',         // Near white
  textSecondary: '#cbd5e1',
  textTertiary: '#64748b',
  
  // Accent Colors
  accent: '#f472b6',       // Pink accent (lighter for dark)
  success: '#34d399',      // Green
  warning: '#fbbf24',      // Orange
  error: '#f87171',        // Red
  info: '#60a5fa',         // Blue
  
  // UI Elements
  border: '#334155',
  divider: '#475569',
  shadow: 'rgba(0, 0, 0, 0.4)',
  
  // Search Bar
  searchBackground: '#1e293b',
  searchBorder: '#334155',
  searchPlaceholder: '#64748b',
  
  // Cards
  cardBackground: '#1e293b',
  cardBorder: '#334155',
};

/**
 * Get colors based on theme
 * @param {string} theme - 'light' or 'dark'
 * @returns {object} Color scheme
 */
export const getColors = (theme) => {
  return theme === 'dark' ? darkColors : lightColors;
};
