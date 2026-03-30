import { useMemo } from 'react';
import { useAppStore } from '@/store/useAppStore';

const light = {
  primary: '#4F46E5',
  primaryDark: '#4338CA',
  primaryLight: '#6366F1',
  primaryFaint: '#EEF2FF',

  secondary: '#10B981',
  secondaryDark: '#059669',

  background: '#F9FAFB',
  surface: '#FFFFFF',
  surfaceSecondary: '#F3F4F6',

  text: '#111827',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  textInverse: '#FFFFFF',

  border: '#E5E7EB',
  borderLight: '#F3F4F6',

  available: '#10B981',
  availableBg: '#ECFDF5',
  availableText: '#065F46',

  almostFull: '#F59E0B',
  almostFullBg: '#FFFBEB',
  almostFullText: '#92400E',

  full: '#EF4444',
  fullBg: '#FEF2F2',
  fullText: '#991B1B',

  // Always-dark tokens (modals that stay dark regardless of theme)
  dark: '#111827',
  darkSurface: '#1F2937',
  darkSurfaceLight: '#374151',
  darkBorder: '#4B5563',
  darkText: '#F9FAFB',
  darkTextSecondary: '#D1D5DB',
  darkTextTertiary: '#9CA3AF',

  gold: '#F59E0B',
  goldDark: '#D97706',

  cardShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
  cardShadowSm: '0 1px 2px rgba(0,0,0,0.05)',
};

const dark: typeof light = {
  ...light,

  primaryFaint: '#1E1B4B',

  background: '#0F172A',
  surface: '#1E293B',
  surfaceSecondary: '#334155',

  text: '#F1F5F9',
  textSecondary: '#CBD5E1',
  textTertiary: '#94A3B8',
  textInverse: '#0F172A',

  border: '#475569',
  borderLight: '#334155',

  availableBg: '#064E3B',
  availableText: '#6EE7B7',

  almostFullBg: '#451A03',
  almostFullText: '#FCD34D',

  fullBg: '#450A0A',
  fullText: '#FCA5A5',

  cardShadow: '0 1px 4px rgba(0,0,0,0.5)',
  cardShadowSm: '0 1px 3px rgba(0,0,0,0.4)',
};

export type ThemeColors = typeof light;

export function useTheme() {
  const isDark = useAppStore((s) => s.preferences.darkMode);
  const colors = useMemo(() => (isDark ? dark : light), [isDark]);
  return { isDark, colors };
}
