/**
 * Typography System
 * Using Poppins font family with different weights
 * Following Material Design type scale principles
 */

export const typography = {
  // Font Families
  fonts: {
    regular: 'Poppins_400Regular',
    medium: 'Poppins_500Medium',
    semiBold: 'Poppins_600SemiBold',
    bold: 'Poppins_700Bold',
  },
  
  // Font Sizes
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },
  
  // Line Heights
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
  
  // Text Styles (Pre-defined combinations)
  styles: {
    // Display text (large headers)
    h1: {
      fontSize: 36,
      lineHeight: 36 * 1.2,
      fontFamily: 'Poppins_700Bold',
    },
    h2: {
      fontSize: 30,
      lineHeight: 30 * 1.2,
      fontFamily: 'Poppins_700Bold',
    },
    h3: {
      fontSize: 24,
      lineHeight: 24 * 1.2,
      fontFamily: 'Poppins_600SemiBold',
    },
    
    // Titles
    title: {
      fontSize: 20,
      lineHeight: 20 * 1.5,
      fontFamily: 'Poppins_600SemiBold',
    },
    subtitle: {
      fontSize: 18,
      lineHeight: 18 * 1.5,
      fontFamily: 'Poppins_500Medium',
    },
    
    // Body text
    body: {
      fontSize: 16,
      lineHeight: 16 * 1.5,
      fontFamily: 'Poppins_400Regular',
    },
    bodyMedium: {
      fontSize: 16,
      lineHeight: 16 * 1.5,
      fontFamily: 'Poppins_500Medium',
    },
    bodySmall: {
      fontSize: 14,
      lineHeight: 14 * 1.5,
      fontFamily: 'Poppins_400Regular',
    },
    
    // Labels and captions
    label: {
      fontSize: 14,
      lineHeight: 14 * 1.5,
      fontFamily: 'Poppins_500Medium',
    },
    caption: {
      fontSize: 12,
      lineHeight: 12 * 1.5,
      fontFamily: 'Poppins_400Regular',
    },
    
    // Buttons
    button: {
      fontSize: 16,
      lineHeight: 16 * 1.5,
      fontFamily: 'Poppins_600SemiBold',
    },
  },
  
  // Spacing
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    '2xl': 48,
  },
};
