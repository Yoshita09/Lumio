/**
 * LumioAR color system — dark, immersive AR companion theme.
 * Single accent: electric cyan for AR/tech aesthetic.
 */

export const colors = {
  /** Primary backgrounds */
  background: '#0D0D0D',
  surface: '#1A1A1A',
  surfaceLight: '#252525',

  /** Accent — electric cyan, used for all primary interactive elements */
  accent: '#00E5FF',
  accentMuted: 'rgba(0, 229, 255, 0.15)',
  accentPressed: '#00B8D4',

  /** Text hierarchy */
  textPrimary: '#F5F5F5',
  textSecondary: '#9E9E9E',
  textDisabled: '#616161',

  /** Semantic */
  danger: '#FF5252',
  dangerMuted: 'rgba(255, 82, 82, 0.15)',
  success: '#69F0AE',
  successMuted: 'rgba(105, 240, 174, 0.15)',
  warning: '#FFB347',
  warningMuted: 'rgba(255, 179, 71, 0.15)',
  neutral: '#9E9E9E',
  neutralMuted: 'rgba(158, 158, 158, 0.15)',

  /** Overlays and borders */
  overlay: 'rgba(0, 0, 0, 0.6)',
  border: '#2A2A2A',
  borderLight: '#333333',

  /** Tab bar */
  tabBarBackground: '#0D0D0D',
  tabBarBorder: '#1A1A1A',
  tabActive: '#00E5FF',
  tabInactive: '#616161',

  /** Transparent */
  transparent: 'transparent',
  white: '#FFFFFF',
  black: '#000000',
} as const;

export type ColorToken = keyof typeof colors;
