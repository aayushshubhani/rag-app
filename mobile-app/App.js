/**
 * Main App Component
 * 
 * Features:
 * - Load Google Fonts (Poppins)
 * - Auto-detect system theme (dark/light mode)
 * - Centralized theme management
 * - Status bar configuration
 * - App initialization
 */

import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet, useColorScheme, Text, ActivityIndicator } from 'react-native';
import { useFonts, Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold } from '@expo-google-fonts/poppins';
import * as SystemUI from 'expo-system-ui';
import HomeScreen from './screens/HomeScreen';
import { getColors } from './theme/colors';

export default function App() {
  // Detect system color scheme (dark/light)
  const systemColorScheme = useColorScheme();
  const [theme, setTheme] = useState(systemColorScheme || 'light');

  // Load Poppins fonts
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  // Update theme when system preference changes
  useEffect(() => {
    if (systemColorScheme) {
      setTheme(systemColorScheme);
      // Update system UI colors
      SystemUI.setBackgroundColorAsync(
        systemColorScheme === 'dark' ? '#0f172a' : '#f8fafc'
      );
    }
  }, [systemColorScheme]);

  // Get colors based on current theme
  const colors = getColors(theme);

  // Show loading screen while fonts are loading
  if (!fontsLoaded) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.loadingText, { color: colors.text }]}>
          Loading RAG AI Assistant...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Configure status bar based on theme */}
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      
      {/* Main Screen */}
      <HomeScreen colors={colors} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: '500',
  },
});
