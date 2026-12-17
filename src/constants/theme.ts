/**
 * HydraLink design tokens.
 *
 * Change a value here and it updates everywhere in the app.
 * Colors come from the HydraLink poster's "light progression" palette.
 */

export const Colors = {
  // Light progression (the same language as the physical HydraHalo products)
  iceBlue: '#739BD0', // efficient use
  amber: '#FFBF00', // approaching the limit
  coral: '#D53219', // overuse & active warning

  // Brand
  primary: '#739BD0',
  primaryDark: '#4F78B0',
  primarySoft: '#A9C3E6',
  primaryTint: '#DCE7F5',

  // League colors (softer versions used for floors)
  floorYellow: '#F2CB5B',
  floorBlue: '#9DB8E0',
  floorCoral: '#E0806F',

  // Cabin buttons
  cabinGreen: '#9DBB8A',
  cabinGreenDark: '#6E8F5C',
  cabinBusy: '#5A5F66',

  // Neutrals
  background: '#E3E3E3',
  surface: '#F7F7F7',
  white: '#FFFFFF',
  border: '#D5D5D5',
  text: '#3A3D42',
  textSecondary: '#7A7F87',
  textMuted: '#A5A9AF',
  overlay: 'rgba(40, 45, 55, 0.55)',
} as const;

export const Fonts = {
  light: 'Quicksand_300Light',
  regular: 'Quicksand_400Regular',
  medium: 'Quicksand_500Medium',
  semibold: 'Quicksand_600SemiBold',
  bold: 'Quicksand_700Bold',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const Radius = {
  sm: 8,
  md: 14,
  lg: 20,
  pill: 999,
} as const;

export const Shadow = {
  shadowColor: '#000',
  shadowOpacity: 0.08,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 3 },
  elevation: 2,
} as const;

/** Map a usage ratio (0..1+) to the light-progression color. */
export function usageColor(ratio: number): string {
  if (ratio < 0.75) return Colors.iceBlue;
  if (ratio < 1) return Colors.amber;
  return Colors.coral;
}
