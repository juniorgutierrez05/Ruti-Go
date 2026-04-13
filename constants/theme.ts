/**
 * Ruta Atlántico — Design System Theme
 * All colors, typography, spacing, and shadows from the design reference.
 */

export const Theme = {
  colors: {
    primary: '#359EFF',
    accentRed: '#FF3B30',
    accentYellow: '#FAC638',
    accentYellowAlt: '#FFCC00',
    atlanticoBlue: '#003893',
    bgLight: '#F5F7F8',
    bgDark: '#0F1923',
    naturalGreen: '#2D6A4F',
    gastroYellow: '#FFB800',
    adminPrimary: '#3D9CF5',
    adminDark: '#101922',
    white: '#FFFFFF',
    black: '#000000',
    // Slate palette (most used in design)
    slate50: '#f8fafc',
    slate100: '#f1f5f9',
    slate200: '#e2e8f0',
    slate300: '#cbd5e1',
    slate400: '#94a3b8',
    slate500: '#64748b',
    slate700: '#334155',
    slate800: '#1e293b',
    slate900: '#0f172a',
  },
  fonts: {
    light: 'SpaceGrotesk_300Light',
    regular: 'SpaceGrotesk_400Regular',
    medium: 'SpaceGrotesk_500Medium',
    semiBold: 'SpaceGrotesk_600SemiBold',
    bold: 'SpaceGrotesk_700Bold',
  },
  radius: {
    default: 16,
    lg: 32,
    xl: 48,
    full: 9999,
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.15,
      shadowRadius: 15,
      elevation: 5,
    },
    xl: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 20 },
      shadowOpacity: 0.2,
      shadowRadius: 25,
      elevation: 8,
    },
  },
} as const;

// Re-export for backward compatibility
export const Colors = {
  light: {
    text: '#11181C',
    background: Theme.colors.bgLight,
    tint: Theme.colors.primary,
    icon: Theme.colors.slate500,
    tabIconDefault: Theme.colors.slate400,
    tabIconSelected: Theme.colors.primary,
  },
  dark: {
    text: '#ECEDEE',
    background: Theme.colors.bgDark,
    tint: Theme.colors.primary,
    icon: Theme.colors.slate400,
    tabIconDefault: Theme.colors.slate400,
    tabIconSelected: Theme.colors.primary,
  },
};
