import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../tokens/colors';
import { fontSize, fontWeight } from '../../tokens/typography';
import { spacing, borderRadius } from '../../tokens/spacing';

type BadgeColor = 'accent' | 'success' | 'danger' | 'neutral';

interface BadgeProps {
  label: string;
  color?: BadgeColor;
  testID?: string;
}

const badgeColors: Record<BadgeColor, { bg: string; text: string }> = {
  accent: { bg: colors.accentMuted, text: colors.accent },
  success: { bg: colors.successMuted, text: colors.success },
  danger: { bg: colors.dangerMuted, text: colors.danger },
  neutral: { bg: colors.neutralMuted, text: colors.neutral },
};

export default function Badge({ label, color = 'accent', testID }: BadgeProps) {
  const c = badgeColors[color];

  return (
    <View testID={testID} style={[styles.badge, { backgroundColor: c.bg }]}>
      <Text style={[styles.label, { color: c.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: borderRadius.full,
  },
  label: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semiBold,
  },
});
