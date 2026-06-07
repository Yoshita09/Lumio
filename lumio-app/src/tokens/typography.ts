/**
 * LumioAR typography system.
 * Uses Inter for clean utility feel. Strict size scale enforced.
 */

export const fontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semiBold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  /** Fallback when Inter hasn't loaded yet */
  system: 'System',
} as const;

/** Strict font size scale — no other sizes allowed */
export const fontSize = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
} as const;

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
};

export const lineHeight = {
  xs: 16,
  sm: 20,
  base: 24,
  lg: 28,
  xl: 32,
  xxl: 40,
} as const;

export type FontSizeToken = keyof typeof fontSize;
