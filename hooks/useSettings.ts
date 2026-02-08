'use client';

import { useState, useEffect, useCallback } from 'react';

export interface GameSettings {
  gridSize: number;
  sequenceSpeed: 'slow' | 'normal' | 'fast';
  soundEnabled: boolean;
  colorTheme: 'cyan' | 'purple' | 'pink' | 'green';
}

const DEFAULT_SETTINGS: GameSettings = {
  gridSize: 3,
  sequenceSpeed: 'normal',
  soundEnabled: true,
  colorTheme: 'cyan',
};

const STORAGE_KEY = 'sequence-memory-settings';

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
    switch (settings.colorTheme) {
      case 'cyan': return '#22d3ee';
      case 'purple': return '#a855f7';
      case 'pink': return '#ec4899';
      case 'green': return '#22c55e';
      default: return '#22d3ee';
    }
  }, [settings.colorTheme]);

  return {
    settings,
    isLoaded,
    updateSettings,
    resetSettings,
    getSpeedMs,
    getHighlightColor,
  };
}
