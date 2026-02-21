/**
 * Professional Health Tech Design System
 * Focuses on clarity, trust, and accessibility for caretakers.
 */

import { Platform } from 'react-native';

const palette = {
  primary: '#0B4A8F', // Trustworthy deep blue
  primaryLight: '#E6F0F9',
  secondary: '#10B981', // Healthy green for success/positive status
  accent: '#F59E0B',    // Soft amber for alerts/reminders
  error: '#EF4444',     // Clear red for critical alerts (e.g., falls)
  background: '#F8FAFC', // Soft off-white for reduced eye strain
  white: '#FFFFFF',
  textMain: '#1E293B',   // Slate-900 for high readability
  textSecondary: '#64748B', // Slate-500 for secondary info
  border: '#E2E8F0',     // Light border
};

export const Colors = {
  light: {
    text: palette.textMain,
    textSecondary: palette.textSecondary,
    background: palette.background,
    tint: palette.primary,
    icon: palette.textSecondary,
    tabIconDefault: palette.textSecondary,
    tabIconSelected: palette.primary,
    card: palette.white,
    border: palette.border,
    success: palette.secondary,
    error: palette.error,
    warning: palette.accent,
    white: palette.white,
  },
  dark: {
    text: '#F1F5F9',
    textSecondary: '#94A3B8',
    background: '#0F172A',
    tint: palette.primaryLight,
    icon: '#94A3B8',
    tabIconDefault: '#94A3B8',
    tabIconSelected: '#F8FAFC',
    card: '#1E293B',
    border: '#334155',
    success: palette.secondary,
    error: palette.error,
    warning: palette.accent,
    white: palette.white,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const Shadow = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
};
