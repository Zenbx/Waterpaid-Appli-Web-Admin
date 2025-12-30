export const colors = {
  // Professional, deep slate palette (inspired by Vercel/NotebookLM/VSCode)
  primary: '#0F172A', // Slate 900 - Main Brand
  primaryLight: '#334155', // Slate 700
  primaryDark: '#020617', // Slate 950

  // Accents - Subtle, not overwhelming
  accent: '#2563EB', // Royal Blue for primary actions/links
  accentLight: '#60A5FA',

  // Neutral/System
  background: '#F8FAFC', // Slate 50 - Very clean background
  surface: '#FFFFFF', // Pure white for cards/inputs

  text: {
    primary: '#0F172A', // Slate 900
    secondary: '#64748B', // Slate 500
    tertiary: '#94A3B8', // Slate 400
    inverted: '#FFFFFF',
  },

  border: '#E2E8F0', // Slate 200 - Very subtle
  borderFocus: '#94A3B8', // Slate 400

  // Status
  success: '#10B981', // Emerald 500
  warning: '#F59E0B', // Amber 500
  danger: '#EF4444', // Red 500
  info: '#3B82F6', // Blue 500

  // Water aesthetics
  water: {
    base: '#3B82F6', // Blue 500
    foam: '#BFDBFE', // Blue 200
  },
};

export const spacing = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 40,
};

export const borderRadius = {
  s: 6,
  m: 10, // Slightly more rounded for modern feel
  l: 16,
  xl: 24,
  round: 9999,
};

export const shadows = {
  sm: {
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  m: {
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
};
