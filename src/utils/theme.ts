export interface Theme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    success?: string;
    warning?: string;
    error?: string;
  };
}

export type ThemeKey = 'light' | 'dark' | 'blue' | 'green';

export interface ThemeState {
  currentTheme: ThemeKey;
  isSystemTheme: boolean;
}