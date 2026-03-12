/**
 * ResultCard Component
 * 
 * Clean, Gemini-style answer display
 * - Just the answer, no clutter
 * - Beautiful card design
 * - Theme-aware styling
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { typography } from '../theme/typography';

const ResultCard = ({ result, colors }) => {
  if (!result) return null;

  const { answer } = result;

  return (
    <View style={[
      styles.card,
      {
        backgroundColor: colors.cardBackground,
        borderColor: colors.cardBorder,
        shadowColor: colors.shadow,
      }
    ]}>
      {/* Simple Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.aiIcon}>✨</Text>
          <Text style={[
            styles.headerTitle,
            { 
              color: colors.text,
              fontFamily: typography.fonts.semiBold,
            }
          ]}>
            Answer
          </Text>
        </View>
      </View>

      {/* Answer Text - Clean and Simple */}
      <View style={styles.answerContainer}>
        <Text style={[
          styles.answerText,
          {
            color: colors.text,
            fontFamily: typography.fonts.regular,
            lineHeight: typography.lineHeights.relaxed * typography.sizes.base,
          }
        ]}>
          {answer}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: typography.spacing.lg,
    marginBottom: typography.spacing.md,
    // Shadow for iOS
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    // Elevation for Android
    elevation: 6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: typography.spacing.md,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aiIcon: {
    fontSize: 24,
    marginRight: typography.spacing.sm,
  },
  headerTitle: {
    fontSize: typography.sizes.lg,
  },
  answerContainer: {
    // Clean, spacious layout
  },
  answerText: {
    fontSize: typography.sizes.base,
  },
});

export default ResultCard;
