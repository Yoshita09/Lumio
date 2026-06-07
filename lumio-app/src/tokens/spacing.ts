/**
 * LumioAR spacing system — strict 8pt grid.
 * All spacing values must come from this file.
 */

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

/** Minimum tap target per accessibility guidelines */
export const TAP_TARGET_MIN = 44;

export type SpacingToken = keyof typeof spacing;
