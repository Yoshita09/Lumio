import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { X, AlertTriangle } from 'lucide-react-native';
import { colors } from '../src/tokens/colors';
import { fontSize, fontWeight } from '../src/tokens/typography';
import { spacing, borderRadius } from '../src/tokens/spacing';
import { onUnityMessage, loadConceptInAR } from '../services/unity';
import { UnityMessageFromUnity } from '../src/types/api';
import Button from '../src/components/ui/Button';
import { launchAR } from '../services/api';

type ARState = 'loading' | 'ready' | 'error';

export default function ARScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{
    concept_id: string;
    model_url?: string;
  }>();

  const [arState, setArState] = useState<ARState>('loading');
  const [errorMsg, setErrorMsg] = useState('');
  const [hotspotLabel, setHotspotLabel] = useState<string | null>(null);

  useEffect(() => {
    // Register Unity message handler
    const unsubscribe = onUnityMessage((msg: UnityMessageFromUnity) => {
      switch (msg.type) {
        case 'AR_READY':
          setArState('ready');
          break;
        case 'AR_ERROR':
          setArState('error');
          setErrorMsg(msg.message);
          break;
        case 'AR_EXIT':
          router.back();
          break;
        case 'HOTSPOT_TAPPED':
          setHotspotLabel(msg.label);
          break;
      }
    });

    async function launchExperience() {
      if (!params.concept_id) {
        setArState('error');
        setErrorMsg('No concept ID provided.');
        return;
      }

      try {
        const launchData = await launchAR(params.concept_id);
        loadConceptInAR(
          launchData.concept_id,
          launchData.model_url,
          launchData.hotspots,
          launchData.voice_script,
        );
      } catch (err) {
        console.error('Error launching AR', err);
        setArState('error');
        setErrorMsg('Failed to launch AR experience.');
      }
    }

    launchExperience();

    return unsubscribe;
  }, []);

  function handleExit() {
    router.back();
  }

  return (
    <View style={styles.container}>
      {/* Unity NativeView would be embedded here by the AR team */}
      <View style={styles.unityPlaceholder}>
        <Text style={styles.placeholderTitle}>Unity AR View</Text>
        <Text style={styles.placeholderText}>
          Unity AR module renders here{'\n'}
          Concept: {params.concept_id}
        </Text>
      </View>

      {/* Loading overlay */}
      {arState === 'loading' && (
        <View style={styles.overlay}>
          <ActivityIndicator size="large" color={colors.accent} />
          <Text style={styles.loadingText}>
            Initializing AR Experience...
          </Text>
          <Text style={styles.loadingSubtext}>
            Point your device at a flat surface
          </Text>
        </View>
      )}

      {/* Error overlay */}
      {arState === 'error' && (
        <View style={styles.overlay}>
          <AlertTriangle size={48} color={colors.danger} />
          <Text style={styles.errorTitle}>AR Failed to Load</Text>
          <Text style={styles.errorText}>{errorMsg}</Text>
          <Button
            label="Go Back"
            onPress={handleExit}
            variant="ghost"
            style={styles.errorButton}
          />
        </View>
      )}

      {/* Hotspot label popup */}
      {hotspotLabel && (
        <TouchableOpacity
          style={[styles.hotspotPopup, { bottom: insets.bottom + 100 }]}
          onPress={() => setHotspotLabel(null)}
          activeOpacity={0.9}
        >
          <Text style={styles.hotspotLabel}>{hotspotLabel}</Text>
          <Text style={styles.hotspotHint}>Tap to dismiss</Text>
        </TouchableOpacity>
      )}

      {/* Exit button */}
      <TouchableOpacity
        style={[styles.exitButton, { top: insets.top + spacing.sm }]}
        onPress={handleExit}
      >
        <X size={24} color={colors.textPrimary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  unityPlaceholder: {
    flex: 1,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.textDisabled,
    marginBottom: spacing.xs,
  },
  placeholderText: {
    fontSize: fontSize.sm,
    color: colors.textDisabled,
    textAlign: 'center',
    opacity: 0.6,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(13, 13, 13, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  loadingText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semiBold,
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  loadingSubtext: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  errorTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.danger,
    marginTop: spacing.md,
  },
  errorText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  errorButton: {
    marginTop: spacing.lg,
  },
  exitButton: {
    position: 'absolute',
    right: spacing.md,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(26, 26, 26, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  hotspotPopup: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.accent,
    zIndex: 10,
  },
  hotspotLabel: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: colors.accent,
  },
  hotspotHint: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xxs,
  },
});