import { TextStyle, Platform } from 'react-native';
import { Colors } from './colors';

// iPhone font scale factor (5% reduction = 0.95)
const IPHONE_FONT_SCALE = Platform.OS === 'ios' && !__DEV__ ? 0.95 : 1;

// Base typography styles (without color - added dynamically)
const baseTypography = {
  // Headings
  h1: {
    fontSize: Math.round(32 * IPHONE_FONT_SCALE),
    fontWeight: '700',
    lineHeight: Math.round(40 * IPHONE_FONT_SCALE),
  } as TextStyle,

  h2: {
    fontSize: Math.round(24 * IPHONE_FONT_SCALE),
    fontWeight: '600',
    lineHeight: Math.round(32 * IPHONE_FONT_SCALE),
  } as TextStyle,

  h3: {
    fontSize: Math.round(20 * IPHONE_FONT_SCALE),
    fontWeight: '600',
    lineHeight: Math.round(28 * IPHONE_FONT_SCALE),
  } as TextStyle,

  h4: {
    fontSize: Math.round(18 * IPHONE_FONT_SCALE),
    fontWeight: '500',
    lineHeight: Math.round(26 * IPHONE_FONT_SCALE),
  } as TextStyle,

  // Body text
  body: {
    fontSize: Math.round(16 * IPHONE_FONT_SCALE),
    fontWeight: '400',
    lineHeight: Math.round(24 * IPHONE_FONT_SCALE),
  } as TextStyle,

  // Secondary body text
  bodySecondary: {
    fontSize: Math.round(16 * IPHONE_FONT_SCALE),
    fontWeight: '400',
    lineHeight: Math.round(24 * IPHONE_FONT_SCALE),
  } as TextStyle,

  // Labels and captions
  caption: {
    fontSize: Math.round(14 * IPHONE_FONT_SCALE),
    fontWeight: '600',
    lineHeight: Math.round(20 * IPHONE_FONT_SCALE),
  } as TextStyle,

  label: {
    fontSize: Math.round(13 * IPHONE_FONT_SCALE),
    fontWeight: '600',
    lineHeight: Math.round(18 * IPHONE_FONT_SCALE),
  } as TextStyle,
} as const;

// Function to create typography with theme-aware colors
export function getTypography(colors: typeof Colors) {
  return {
    h1: { ...baseTypography.h1, color: colors.primary } as TextStyle,
    h2: { ...baseTypography.h2, color: colors.primary } as TextStyle,
    h3: { ...baseTypography.h3, color: colors.primary } as TextStyle,
    h4: { ...baseTypography.h4, color: colors.primary } as TextStyle,
    body: { ...baseTypography.body, color: colors.text } as TextStyle,
    bodySecondary: { ...baseTypography.bodySecondary, color: colors.textSecondary } as TextStyle,
    caption: { ...baseTypography.caption, color: colors.primary } as TextStyle,
    label: { ...baseTypography.label, color: colors.textSecondary } as TextStyle,
  };
}

// Default typography with light mode colors
export const Typography = getTypography(Colors);

export type TypographyKey = keyof typeof Typography;
