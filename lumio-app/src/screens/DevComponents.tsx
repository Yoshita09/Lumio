import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PackageOpen, Inbox, Wifi } from 'lucide-react-native';
import { colors } from '../tokens/colors';
import { fontSize, fontWeight } from '../tokens/typography';
import { spacing } from '../tokens/spacing';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import SkeletonLoader from '../components/ui/SkeletonLoader';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import BottomSheet from '../components/ui/BottomSheet';

export default function DevComponents() {
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState(false);
  const [sheetVisible, setSheetVisible] = useState(false);

  const noop = () => Alert.alert('Pressed');

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Design System</Text>
        <Text style={styles.subheading}>Component Library</Text>

        {/* Buttons */}
        <Text style={styles.section}>Buttons</Text>
        <Button label="Primary Action" onPress={noop} />
        <View style={styles.gap} />
        <Button label="Ghost Action" onPress={noop} variant="ghost" />
        <View style={styles.gap} />
        <Button label="Danger Action" onPress={noop} variant="danger" />
        <View style={styles.gap} />
        <Button label="Loading..." onPress={noop} loading />
        <View style={styles.gap} />
        <Button label="Disabled" onPress={noop} disabled />

        {/* Badges */}
        <Text style={styles.section}>Badges</Text>
        <View style={styles.row}>
          <Badge label="Accent" color="accent" />
          <Badge label="Success" color="success" />
          <Badge label="Danger" color="danger" />
          <Badge label="Neutral" color="neutral" />
        </View>

        {/* Cards */}
        <Text style={styles.section}>Cards</Text>
        <Card>
          <Text style={styles.cardText}>
            Surface card with dark background
          </Text>
          <View style={styles.row}>
            <Badge label="furniture" />
            <Badge label="wood" color="neutral" />
          </View>
        </Card>

        {/* Skeleton */}
        <Text style={styles.section}>Skeleton Loaders</Text>
        <SkeletonLoader width="100%" height={20} />
        <View style={styles.gap} />
        <SkeletonLoader width="60%" height={16} />
        <View style={styles.gap} />
        <View style={styles.row}>
          <SkeletonLoader width={48} height={48} borderRadius={24} />
          <View style={{ flex: 1, marginLeft: spacing.sm }}>
            <SkeletonLoader width="80%" height={14} />
            <View style={styles.gap} />
            <SkeletonLoader width="50%" height={12} />
          </View>
        </View>

        {/* Empty State */}
        <Text style={styles.section}>Empty State</Text>
        <EmptyState
          icon={<Inbox size={48} color={colors.textSecondary} />}
          title="No scans yet"
          subtitle="Start scanning objects to see them here"
          action={<Button label="Start Scanning" onPress={noop} />}
        />

        {/* Error State */}
        <Text style={styles.section}>Error State</Text>
        <ErrorState
          message="Failed to load scan history. Check your connection."
          onRetry={noop}
        />

        {/* Bottom Sheet trigger */}
        <Text style={styles.section}>Bottom Sheet</Text>
        <Button
          label="Open Bottom Sheet"
          variant="ghost"
          onPress={() => setSheetVisible(true)}
        />

        <View style={{ height: spacing.xxxl }} />
      </ScrollView>

      <BottomSheet
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
      >
        <Text style={styles.sheetTitle}>Scan Result</Text>
        <Text style={styles.sheetBody}>
          Detected: chair, wood, furniture
        </Text>
        <View style={styles.gap} />
        <View style={styles.row}>
          <Badge label="furniture" />
          <Badge label="wood" color="neutral" />
          <Badge label="chair" color="success" />
        </View>
        <View style={{ height: spacing.lg }} />
        <Button
          label="View in AR"
          onPress={() => {
            setSheetVisible(false);
            Alert.alert('AR', 'AR team hooks in here');
          }}
        />
      </BottomSheet>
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
  heading: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    color: colors.accent,
    marginBottom: spacing.xxs,
  },
  subheading: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  section: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semiBold,
    color: colors.textPrimary,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.xs,
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  gap: {
    height: spacing.xs,
  },
  cardText: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  sheetTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  sheetBody: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
});
