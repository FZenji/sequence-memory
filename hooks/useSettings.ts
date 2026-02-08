'use client';

import { useState, useEffect, useCallback } from 'react';

export interface GameSettings {
  gridSize: number;
  sequenceSpeed: 'slow' | 'normal' | 'fast';
  soundEnabled: boolean;
  colorTheme: 'cyan' | 'purple' | 'pink' | 'green' | 'custom';
  customColor: string;
}

const DEFAULT_SETTINGS: GameSettings = {
  gridSize: 3,
  sequenceSpeed: 'normal',
  soundEnabled: true,
  colorTheme: 'cyan',
  customColor: '#ff6b35',
};

const STORAGE_KEY = 'sequence-memory-settings';

// Preset colors for themes
const THEME_COLORS: Record<string, string> = {
  cyan: '#22d3ee',
  purple: '#a855f7',
  pink: '#ec4899',
  green: '#22c55e',
};

export function useSettings() {
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load settings from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          setSettings({ ...DEFAULT_SETTINGS, ...parsed });
        }
      } catch (error) {
        console.error('Failed to load settings:', error);
      }
      setIsLoaded(true);
    }
  }, []);

  // Save settings to localStorage whenever they change
  useEffect(() => {
    if (isLoaded && typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      } catch (error) {
        console.error('Failed to save settings:', error);
      }
    }
  }, [settings, isLoaded]);

  const updateSettings = useCallback((updates: Partial<GameSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const getSpeedMs = useCallback((): number => {
    switch (settings.sequenceSpeed) {
      case 'slow': return 900;
      case 'normal': return 600;
      case 'fast': return 350;
      default: return 600;
    }
  }, [settings.sequenceSpeed]);

  const getHighlightColor = useCallback((): string => {
    if (settings.colorTheme === 'custom') {
      return settings.customColor;
    }
    return THEME_COLORS[settings.colorTheme] || THEME_COLORS.cyan;
  }, [settings.colorTheme, settings.customColor]);

  const getSpeedLabel = useCallback((): string => {
    switch (settings.sequenceSpeed) {
      case 'slow': return 'Slow';
      case 'normal': return 'Normal';
      case 'fast': return 'Fast';
      default: return 'Normal';
    }
  }, [settings.sequenceSpeed]);

  return {
    settings,
    isLoaded,
    updateSettings,
    resetSettings,
    getSpeedMs,
    getHighlightColor,
    getSpeedLabel,
  };
}
