'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

export type ThemeMode = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'ps-theme';
export const THEME_COLORS: Record<ThemeMode, string> = {
  dark: '#FFFFFF',
  light: '#FFFFFF',
};

export interface ThemeTransitionRunner {
  (params: {
    from: ThemeMode;
    to: ThemeMode;
    applyTheme: () => void;
    reducedMotion: boolean;
  }): Promise<void>;
}

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
  isTransitioning: boolean;
  registerTransitionRunner: (runner: ThemeTransitionRunner | null) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function applyThemeToDocument(_mode: ThemeMode = 'light'): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.remove('dark');
  root.classList.add('light');
  root.dataset.theme = 'light';
  root.style.colorScheme = 'light';

  let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.appendChild(meta);
  }
  meta.content = THEME_COLORS.light;
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme] = useState<ThemeMode>('light');

  useEffect(() => {
    try {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
    applyThemeToDocument('light');
  }, []);

  const noopSetTheme = useCallback((_next: ThemeMode) => {
    applyThemeToDocument('light');
  }, []);

  const noopToggle = useCallback(() => {
    applyThemeToDocument('light');
  }, []);

  const noopRegister = useCallback((_runner: ThemeTransitionRunner | null) => {}, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme: noopSetTheme,
        toggleTheme: noopToggle,
        isTransitioning: false,
        registerTransitionRunner: noopRegister,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}

export function useOptionalTheme(): ThemeContextValue | null {
  return useContext(ThemeContext);
}
