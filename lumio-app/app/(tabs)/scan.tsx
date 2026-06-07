import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Camera, Image, Sparkles } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { colors } from '../../src/tokens/colors';
import { fontSize, fontWeight } from '../../src/tokens/typography';
import { spacing, borderRadius } from '../../src/tokens/spacing';
import { analyzeInput } from '../../services/api';
import AppHeader from '../../src/components/ui/AppHeader';
import Button from '../../src/components/ui/Button';

export default function ScanScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [concept, setConcept] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState<'text' | 'camera' | 'upload'>('text');

  async function handleTextAnalyze() {
    if (!concept.trim() || isAnalyzing) return;
    setIsAnalyzing(true);
    try {
      const result = await analyzeInput('text', concept.trim());
      router.push({
        pathname: '/result',
        params: {
          concept_id: result.concept_id,
          concept_name: result.concept_name,
          summary: result.summary,
          key_facts: JSON.stringify(result.key_facts),
          model_tier: String(result.model_tier),
          model_url: result.model_url ?? '',
          generation_job_id: result.generation_job_id ?? '',
        },
      });
    } catch (err) {
      Alert.alert('Error', 'Failed to analyze input. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  }

  async function processImageAnalysis(uri: string, mode: 'ocr' | 'image') {
    setIsAnalyzing(true);
    try {
      const result = await analyzeInput(mode, undefined, uri);
      router.push({
        pathname: '/result',
        params: {
          concept_id: result.concept_id,
          concept_name: result.concept_name,
          summary: result.summary,
          key_facts: JSON.stringify(result.key_facts),
          model_tier: String(result.model_tier),
          model_url: result.model_url ?? '',
          generation_job_id: result.generation_job_id ?? '',
        },
      });
    } catch (err) {
      console.error(err);
      Alert.alert('Analysis Failed', 'Could not extract concept from image. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  }

  async function handleImageUpload() {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert('Permission Denied', 'Permission to access gallery is required.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      await processImageAnalysis(result.assets[0].uri, 'image');
    }
  }

  async function handleCameraScan() {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert('Permission Denied', 'Permission to access camera is required.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      await processImageAnalysis(result.assets[0].uri, 'ocr');
    }
  }



  const handleGenerate = () => {
    const query = concept.toLowerCase().trim();

    if (
      query.includes("heart")
    ) {
      router.push("/heart-viewer");
    } else if (
      query.includes("brain")
    ) {
      router.push("/brain-viewer");
    } else if (
      query.includes("dna")
    ) {
      router.push("/dna-viewer");
    } else if (
      query.includes("solar")
    ) {
      router.push("/solar-viewer");
    } else if (
      query.includes("earth")
    ) {
      router.push("/solar-viewer");
    } else if (
      query.includes("mars")
    ) {
      router.push("/mars-viewer");
    } else if (
      query.includes("rover")
    ) {
      router.push("/mars-viewer");
    } else if (
      query.includes("perseverance")
    ) {
      router.push("/mars-viewer");
    } else {
      router.push("/result");
    }
  };

  return (
    <View style={styles.container}>
      <AppHeader title="Scan & Discover" />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.subtitle}>
          Turn images, diagrams and text into interactive AR learning.
        </Text>

        {/* Input Method Tabs */}
        <View style={styles.tabRow}>
          {(['text', 'camera', 'upload'] as const).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.tabActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabLabel, activeTab === tab && styles.tabLabelActive]}>
                {tab === 'text' ? 'Type' : tab === 'camera' ? 'Camera' : 'Upload'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Text Input Mode */}
        {activeTab === 'text' && (
          <View>
            <TouchableOpacity style={styles.card} onPress={() => {}}>
              <Sparkles size={24} color={colors.accent} />
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>Type a Concept</Text>
                <Text style={styles.cardSubtitle}>
                  Enter any topic to get an AI-powered AR experience
                </Text>
              </View>
            </TouchableOpacity>

            <TextInput
              style={styles.input}
              placeholder="Heart, Brain, DNA, Solar System..."
              placeholderTextColor={colors.textDisabled}
              value={concept}
              onChangeText={setConcept}
              autoCorrect={false}
              testID="scan-text-input"
            />

            <Button
              label={isAnalyzing ? 'Analyzing...' : 'Generate AR Experience'}
              onPress={handleTextAnalyze}
              loading={isAnalyzing}
              disabled={!concept.trim()}
              style={styles.analyzeButton}
              testID="scan-analyze-btn"
            />
          </View>
        )}

        {/* Camera Mode */}
        {activeTab === 'camera' && (
          <TouchableOpacity style={styles.card} onPress={handleCameraScan}>
            <Camera size={24} color={colors.accent} />
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Camera Scan</Text>
              <Text style={styles.cardSubtitle}>
                Scan textbook diagrams for instant AR
              </Text>
            </View>
          </TouchableOpacity>
        )}

        {/* Upload Mode */}
        {activeTab === 'upload' && (
          <TouchableOpacity style={styles.card} onPress={handleImageUpload}>
            <Image size={24} color={colors.accent} />
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Upload Image</Text>
              <Text style={styles.cardSubtitle}>
                Choose from gallery for OCR analysis
              </Text>
            </View>
          </TouchableOpacity>
        )}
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
  subtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  tabRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginBottom: spacing.lg,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: colors.accentMuted,
    borderColor: colors.accent,
  },
  tabLabel: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.textSecondary,
  },
  tabLabelActive: {
    color: colors.accent,
    fontWeight: fontWeight.semiBold,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semiBold,
    color: colors.textPrimary,
  },
  cardSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  analyzeButton: {
    marginTop: spacing.xs,
  },
});
