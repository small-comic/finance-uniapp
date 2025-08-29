import { Theme, ThemeKey } from '@/utils/theme';

export const themes: Record<ThemeKey, Theme> = {
  light: {
    name: '浅色主题',
    colors: {
      primary: '#007AFF',
      secondary: '#5856D6',
      background: '#FFFFFF',
      surface: '#F2F2F7',
      text: '#000000',
      textSecondary: '#8E8E93',
      border: '#C6C6C8',
      success: '#34C759',
      warning: '#FF9500',
      error: '#FF3B30'
    }
  },
  dark: {
    name: '深色主题',
    colors: {
      primary: '#0A84FF',
      secondary: '#5E5CE6',
      background: '#000000',
      surface: '#1C1C1E',
      text: '#FFFFFF',
      textSecondary: '#8E8E93',
      border: '#38383A',
      success: '#30D158',
      warning: '#FF9F0A',
      error: '#FF453A'
    }
  },
  blue: {
    name: '蓝色主题',
    colors: {
      primary: '#209CEE',
      secondary: '#38A169',
      background: '#EBF8FF',
      surface: '#BEE3F8',
      text: '#2A4365',
      textSecondary: '#4299E1',
      border: '#90CDF4'
    }
  },
  green: {
    name: '绿色主题',
    colors: {
      primary: '#38A169',
      secondary: '#319795',
      background: '#F0FFF4',
      surface: '#C6F6D5',
      text: '#22543D',
      textSecondary: '#48BB78',
      border: '#9AE6B4'
    }
  }
};