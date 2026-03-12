/**
 * SearchBar Component
 * 
 * Features:
 * - Elegant design with rounded corners and shadow
 * - Auto-focus capability
 * - Theme-aware (dark/light mode)
 * - Animated interactions
 * - Search icon
 */

import React, { useRef, useEffect } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import { typography } from '../theme/typography';

const SearchBar = ({ 
  value, 
  onChangeText, 
  onSubmit, 
  colors, 
  placeholder = "What would you like to know?",
  autoFocus = true,
  loading = false 
}) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      // Auto-focus input on mount
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [autoFocus]);

  const handleSubmit = () => {
    if (value.trim() && !loading) {
      onSubmit();
    }
  };

  return (
    <View style={styles.container}>
      {/* Search Input */}
      <View style={[
        styles.searchContainer, 
        { 
          backgroundColor: colors.searchBackground,
          borderColor: colors.searchBorder,
          shadowColor: colors.shadow,
        }
      ]}>
        {/* Search Icon */}
        <View style={styles.iconContainer}>
          <Text style={styles.searchIcon}>✨</Text>
        </View>

        {/* Input Field */}
        <TextInput
          ref={inputRef}
          style={[
            styles.input,
            {
              color: colors.text,
              fontFamily: typography.fonts.regular,
            }
          ]}
          placeholder={placeholder}
          placeholderTextColor={colors.searchPlaceholder}
          value={value}
          onChangeText={onChangeText}
          onSubmitEditing={handleSubmit}
          returnKeyType="search"
          multiline={false}
          autoCapitalize="none"
          autoCorrect={true}
          editable={!loading}
        />

        {/* Submit Button */}
        {value.trim().length > 0 && (
          <TouchableOpacity
            style={[
              styles.submitButton,
              { backgroundColor: colors.primary },
              loading && styles.submitButtonDisabled
            ]}
            onPress={handleSubmit}
            activeOpacity={0.7}
            disabled={loading}
          >
            <Text style={styles.submitButtonText}>
              {loading ? '⏳' : '➤'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Character Counter (optional) */}
      {value.length > 0 && (
        <Text style={[styles.charCount, { color: colors.textTertiary }]}>
          {value.length} characters
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: typography.spacing.md,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 2,
    paddingHorizontal: typography.spacing.md,
    paddingVertical: typography.spacing.sm,
    // Shadow for iOS
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    // Elevation for Android
    elevation: 4,
  },
  iconContainer: {
    marginRight: typography.spacing.sm,
  },
  searchIcon: {
    fontSize: 20,
  },
  input: {
    flex: 1,
    fontSize: typography.sizes.base,
    paddingVertical: typography.spacing.sm,
    minHeight: 24,
  },
  submitButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: typography.spacing.sm,
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    fontSize: 18,
    color: '#ffffff',
  },
  charCount: {
    fontSize: typography.sizes.xs,
    fontFamily: typography.fonts.regular,
    marginTop: typography.spacing.xs,
    marginLeft: typography.spacing.md,
  },
});

export default SearchBar;
