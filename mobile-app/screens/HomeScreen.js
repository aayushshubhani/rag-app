/**
 * Home Screen
 * 
 * Main screen of the RAG application
 * Features:
 * - Search interface
 * - Results display
 * - Loading states
 * - Error handling
 * - Empty state
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import SearchBar from '../components/SearchBar';
import ResultCard from '../components/ResultCard';
import { typography } from '../theme/typography';
import { askQuestion, checkHealth } from '../services/api';

const HomeScreen = ({ colors }) => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [serverStatus, setServerStatus] = useState(null);

  // Check server health on mount
  useEffect(() => {
    checkServerHealth();
  }, []);

  const checkServerHealth = async () => {
    const response = await checkHealth();
    setServerStatus(response.success ? 'online' : 'offline');
  };

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Call RAG API
      const response = await askQuestion(query);

      if (response.success) {
        setResult(response.data);
      } else {
        setError(response.error || 'Failed to get answer');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    setResult(null);
    setError(null);
  };

  // Example questions for empty state - More conversational like Gemini
  const exampleQuestions = [
    "Explain React Native in simple terms",
    "How does RAG improve AI responses?",
    "What's the difference between REST APIs and GraphQL?",
    "Tell me about vector databases and why they're useful",
    "How do React Hooks make development easier?",
    "What makes mobile apps secure?",
  ];

  const handleExampleClick = (question) => {
    setQuery(question);
    // Auto-submit
    setTimeout(() => {
      handleSearch();
    }, 100);
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: colors.divider }]}>
          <View style={styles.headerContent}>
            <Text style={styles.headerIcon}>✨</Text>
            <View style={styles.headerTextContainer}>
              <Text style={[
                styles.headerTitle,
                { 
                  color: colors.text,
                  fontFamily: typography.fonts.bold,
                }
              ]}>
                AI Assistant
              </Text>
              <Text style={[
                styles.headerSubtitle,
                { 
                  color: colors.textSecondary,
                  fontFamily: typography.fonts.regular,
                }
              ]}>
                Powered by Gemini AI
              </Text>
            </View>
          </View>
          
          {/* Server Status Indicator */}
          <View style={styles.statusContainer}>
            <View style={[
              styles.statusDot,
              { backgroundColor: serverStatus === 'online' ? colors.success : colors.error }
            ]} />
            <Text style={[
              styles.statusText,
              { 
                color: colors.textTertiary,
                fontFamily: typography.fonts.regular,
              }
            ]}>
              {serverStatus === 'online' ? 'Online' : 'Offline'}
            </Text>
          </View>
        </View>

        {/* Main Content */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Search Bar */}
          <View style={styles.searchSection}>
            <SearchBar
              value={query}
              onChangeText={setQuery}
              onSubmit={handleSearch}
              colors={colors}
              loading={loading}
              autoFocus={false}
            />
            
            {query.length > 0 && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={handleClear}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.clearButtonText,
                  { 
                    color: colors.textSecondary,
                    fontFamily: typography.fonts.medium,
                  }
                ]}>
                  Clear ✕
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Loading State */}
          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={[
                styles.loadingText,
                { 
                  color: colors.textSecondary,
                  fontFamily: typography.fonts.medium,
                }
              ]}>
                Thinking...
              </Text>
            </View>
          )}

          {/* Error State */}
          {error && !loading && (
            <View style={[
              styles.errorContainer,
              { 
                backgroundColor: `${colors.error}15`,
                borderColor: colors.error,
              }
            ]}>
              <Text style={styles.errorIcon}>⚠️</Text>
              <Text style={[
                styles.errorText,
                { 
                  color: colors.error,
                  fontFamily: typography.fonts.medium,
                }
              ]}>
                {error}
              </Text>
              <TouchableOpacity
                style={[styles.retryButton, { backgroundColor: colors.error }]}
                onPress={handleSearch}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.retryButtonText,
                  { fontFamily: typography.fonts.semiBold }
                ]}>
                  Retry
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Result */}
          {result && !loading && !error && (
            <ResultCard result={result} colors={colors} />
          )}

          {/* Empty State with Example Questions */}
          {!result && !loading && !error && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateIcon}>✨</Text>
              <Text style={[
                styles.emptyStateTitle,
                { 
                  color: colors.text,
                  fontFamily: typography.fonts.semiBold,
                }
              ]}>
                Hi! I'm your AI Assistant 👋
              </Text>
              <Text style={[
                styles.emptyStateSubtitle,
                { 
                  color: colors.textSecondary,
                  fontFamily: typography.fonts.regular,
                }
              ]}>
                Ask me anything about technology, development, or any topic in my knowledge base. I'm here to help!
              </Text>

              {/* Example Questions */}
              <View style={styles.examplesContainer}>
                <Text style={[
                  styles.examplesLabel,
                  { 
                    color: colors.textTertiary,
                    fontFamily: typography.fonts.medium,
                  }
                ]}>
                  Suggested prompts:
                </Text>
                {exampleQuestions.map((question, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.exampleButton,
                      { 
                        backgroundColor: colors.surfaceAlt,
                        borderColor: colors.border,
                      }
                    ]}
                    onPress={() => {
                      setQuery(question);
                      setTimeout(() => handleSearch(), 100);
                    }}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.exampleIcon}>→</Text>
                    <Text style={[
                      styles.exampleText,
                      { 
                        color: colors.text,
                        fontFamily: typography.fonts.regular,
                      }
                    ]}>
                      {question}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: typography.spacing.lg,
    paddingVertical: typography.spacing.md,
    borderBottomWidth: 1,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 32,
    marginRight: typography.spacing.md,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: typography.sizes['2xl'],
  },
  headerSubtitle: {
    fontSize: typography.sizes.sm,
    marginTop: 2,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: typography.spacing.sm,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: typography.spacing.xs,
  },
  statusText: {
    fontSize: typography.sizes.xs,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: typography.spacing.lg,
  },
  searchSection: {
    marginBottom: typography.spacing.md,
  },
  clearButton: {
    alignSelf: 'flex-end',
    marginTop: typography.spacing.xs,
  },
  clearButtonText: {
    fontSize: typography.sizes.sm,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: typography.spacing['2xl'],
  },
  loadingText: {
    marginTop: typography.spacing.md,
    fontSize: typography.sizes.base,
  },
  errorContainer: {
    padding: typography.spacing.lg,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: typography.spacing.md,
  },
  errorIcon: {
    fontSize: 40,
    marginBottom: typography.spacing.sm,
  },
  errorText: {
    fontSize: typography.sizes.base,
    textAlign: 'center',
    marginBottom: typography.spacing.md,
  },
  retryButton: {
    paddingHorizontal: typography.spacing.lg,
    paddingVertical: typography.spacing.sm,
    borderRadius: 12,
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: typography.sizes.base,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: typography.spacing['2xl'],
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: typography.spacing.md,
  },
  emptyStateTitle: {
    fontSize: typography.sizes['2xl'],
    marginBottom: typography.spacing.sm,
  },
  emptyStateSubtitle: {
    fontSize: typography.sizes.base,
    textAlign: 'center',
    marginBottom: typography.spacing.xl,
    paddingHorizontal: typography.spacing.lg,
  },
  examplesContainer: {
    width: '100%',
  },
  examplesLabel: {
    fontSize: typography.sizes.sm,
    marginBottom: typography.spacing.md,
  },
  exampleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: typography.spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: typography.spacing.sm,
  },
  exampleIcon: {
    fontSize: 20,
    marginRight: typography.spacing.md,
  },
  exampleText: {
    flex: 1,
    fontSize: typography.sizes.base,
  },
});

export default HomeScreen;
