import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { colors } from '../src/tokens/colors';
import { fontSize, fontWeight } from '../src/tokens/typography';
import { spacing, borderRadius } from '../src/tokens/spacing';
import { mockConcepts } from '../src/mocks/conceptMocks';
import { ScanAnalyzeResponse } from '../src/types/api';
import { analyzeInput, fetchGenerationStatus } from '../services/api';
import AppHeader from '../src/components/ui/AppHeader';
import Badge from '../src/components/ui/Badge';
import Button from '../src/components/ui/Button';
import SkeletonLoader from '../src/components/ui/SkeletonLoader';

export default function ResultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    concept_id: string;
    concept_name?: string;
    summary?: string;
    key_facts?: string;
    model_tier?: string;
    model_url?: string;
    generation_job_id?: string;
  }>();

  const [data, setData] = useState<ScanAnalyzeResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (!data || data.model_url || !data.generation_job_id) return;

    const intervalId = setInterval(async () => {
      try {
        const statusResponse = await fetchGenerationStatus(data.generation_job_id!);
        setProgress(statusResponse.progress_percent);
        if (statusResponse.status === 'complete' && statusResponse.model_url) {
          setData(prev => prev ? {
            ...prev,
            model_url: statusResponse.model_url
          } : null);
          clearInterval(intervalId);
        } else if (statusResponse.status === 'failed') {
          Alert.alert('Generation Failed', 'Could not generate 3D model for this concept.');
          clearInterval(intervalId);
        }
      } catch (err) {
        console.error('Error polling status', err);
      }
    }, 3000);

    return () => clearInterval(intervalId);
  }, [data?.generation_job_id, data?.model_url]);

  async function loadData() {
    // If full data was passed via params (from scan screen)
    if (params.summary && params.key_facts) {
      const initialData: ScanAnalyzeResponse = {
        concept_id: params.concept_id,
        concept_name: params.concept_name ?? '',
        user_input_normalized: '',
        summary: params.summary,
        key_facts: JSON.parse(params.key_facts),
        model_tier: Number(params.model_tier ?? 1) as 1 | 2,
        model_url: params.model_url || null,
        generation_job_id: params.generation_job_id || null,
      };
      setData(initialData);
      if (initialData.model_tier === 2 && !initialData.model_url) {
        setProgress(10);
      }
      setLoading(false);
      return;
    }

    // Otherwise, fetch from backend API by concept_id (from home screen tap)
    try {
      const result = await analyzeInput('text', params.concept_id);
      setData(result);
      if (result.model_tier === 2 && !result.model_url) {
        setProgress(10);
      }
    } catch (err) {
      console.error('Error loading result data', err);
      Alert.alert('Error', 'Failed to load concept details.');
    } finally {
      setLoading(false);
    }
  }

  function handleOpenAR() {
    if (!data) return;
    router.push({
      pathname: '/ar',
      params: {
        concept_id: data.concept_id,
        model_url: data.model_url ?? '',
      },
    });
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <AppHeader title="Loading..." showBack />
        <View style={styles.skeletonContainer}>
          <SkeletonLoader width="40%" height={24} />
          <View style={styles.gap} />
          <SkeletonLoader width="100%" height={80} />
          <View style={styles.gap} />
          <SkeletonLoader width="100%" height={16} />
          <View style={styles.gapSm} />
          <SkeletonLoader width="90%" height={16} />
          <View style={styles.gapSm} />
          <SkeletonLoader width="80%" height={16} />
        </View>
      </View>
    );
  }

  if (!data) return null;

  const categoryName =
    mockConcepts.find(c => c.concept_id === data.concept_id)?.category ?? 'Science';

  return (
    <View style={styles.container}>
      <AppHeader title={data.concept_name} showBack />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Header badges */}
        <View style={styles.badgeRow}>
          <Badge label={categoryName} color="accent" />
          <Badge
            label={data.model_tier === 1 ? 'Preloaded' : 'AI Generated'}
            color={data.model_tier === 1 ? 'success' : 'neutral'}
          />
        </View>

        {/* AI Summary */}
        <Text style={styles.sectionTitle}>AI Summary</Text>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryText}>{data.summary}</Text>
        </View>

        {/* Key Facts */}
        <Text style={styles.sectionTitle}>Key Facts</Text>
        <View style={styles.factsCard}>
          {data.key_facts.map((fact, i) => (
            <View key={i} style={styles.factRow}>
              <View style={styles.factBullet} />
              <Text style={styles.factText}>{fact}</Text>
            </View>
          ))}
        </View>

        {/* Tier 2 generation progress */}
        {data.model_tier === 2 && !data.model_url && (
          <View style={styles.generatingCard}>
            <Text style={styles.generatingTitle}>
              Generating 3D Learning Experience... ({progress}%)
            </Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
            <Text style={styles.generatingSubtext}>
              This may take 20-60 seconds
            </Text>
          </View>
        )}

        {/* CTA */}
        <Button
          label="Open AR Experience"
          onPress={handleOpenAR}
          disabled={data.model_tier === 2 && !data.model_url}
          style={styles.ctaButton}
          testID="result-open-ar"
        />

        <View style={{ height: spacing.xxl }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semiBold,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  summaryCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  summaryText: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  factsCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  factRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  factBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.accent,
    marginTop: 7,
  },
  factText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  generatingCard: {
    backgroundColor: colors.accentMuted,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  generatingTitle: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semiBold,
    color: colors.accent,
    marginBottom: spacing.sm,
  },
  progressTrack: {
    height: 6,
    width: '100%',
    borderRadius: 3,
    backgroundColor: colors.surface,
    overflow: 'hidden',
    marginBottom: spacing.xs,
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.accent,
  },
  generatingSubtext: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  ctaButton: {
    marginTop: spacing.xl,
  },
  skeletonContainer: {
    padding: spacing.lg,
  },
  gap: {
    height: spacing.md,
  },
  gapSm: {
    height: spacing.xs,
  },
});