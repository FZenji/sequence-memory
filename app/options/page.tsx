'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSettings } from '@/hooks/useSettings';

export default function OptionsPage() {
  const router = useRouter();
  const { settings, isLoaded, updateSettings, resetSettings } = useSettings();

  const handleSave = () => {
    router.push('/');
  };

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-gradient-animated flex items-center justify-center">
        <div className="text-white/60">Loading...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-animated relative overflow-hidden">
      {/* Background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 p-4 md:p-6 z-20">
        <Link href="/" className="nav-link text-lg">
          ← Back
        </Link>
      </nav>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 pt-20 pb-8">
        <div className="glass-card p-6 md:p-10 w-full max-w-md">
          <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Options
          </h1>

          <div className="space-y-6">
            {/* Grid Size */}
            <div className="space-y-2">
              <label className="block text-white/80 font-medium">
                Grid Size
              </label>
              <select
                value={settings.gridSize}
                onChange={(e) => updateSettings({ gridSize: parseInt(e.target.value) })}
                className="glass-select w-full"
              >
                <option value={3}>3 × 3 (Easy)</option>
                <option value={4}>4 × 4 (Medium)</option>
                <option value={5}>5 × 5 (Hard)</option>
              </select>
            </div>

            {/* Sequence Speed */}
            <div className="space-y-2">
              <label className="block text-white/80 font-medium">
                Sequence Speed
              </label>
              <select
                value={settings.sequenceSpeed}
                onChange={(e) => updateSettings({ sequenceSpeed: e.target.value as 'slow' | 'normal' | 'fast' })}
                className="glass-select w-full"
              >
                <option value="slow">Slow (Beginner)</option>
                <option value="normal">Normal</option>
                <option value="fast">Fast (Expert)</option>
              </select>
            </div>

            {/* Color Theme */}
            <div className="space-y-2">
              <label className="block text-white/80 font-medium">
                Button Color
              </label>
              <div className="grid grid-cols-5 gap-3">
                {[
                  { value: 'cyan', color: '#22d3ee', label: 'Cyan' },
                  { value: 'purple', color: '#a855f7', label: 'Purple' },
                  { value: 'pink', color: '#ec4899', label: 'Pink' },
                  { value: 'green', color: '#22c55e', label: 'Green' },
                  { value: 'custom', color: settings.customColor, label: 'Custom' },
                ].map((theme) => (
                  <button
                    key={theme.value}
                    onClick={() => updateSettings({ colorTheme: theme.value as 'cyan' | 'purple' | 'pink' | 'green' | 'custom' })}
                    className={`aspect-square rounded-xl transition-all ${
                      settings.colorTheme === theme.value
                        ? 'ring-2 ring-white ring-offset-2 ring-offset-transparent scale-110'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: theme.color }}
                    title={theme.label}
                  />
                ))}
              </div>
              
              {/* Custom color picker */}
              {settings.colorTheme === 'custom' && (
                <div className="mt-3 flex items-center gap-3">
                  <label className="text-white/60 text-sm">Custom Color:</label>
                  <input
                    type="color"
                    value={settings.customColor}
                    onChange={(e) => updateSettings({ customColor: e.target.value })}
                    className="w-12 h-10 rounded-lg cursor-pointer border-2 border-white/20 bg-transparent"
                  />
                  <span className="text-white/40 text-sm font-mono">{settings.customColor}</span>
                </div>
              )}
            </div>

            {/* Sound Toggle */}
            <div className="flex items-center justify-between">
              <label className="text-white/80 font-medium">
                Sound Effects
              </label>
              <button
                onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
                className={`toggle-switch ${settings.soundEnabled ? 'active' : ''}`}
                aria-label="Toggle sound effects"
              />
            </div>

            {/* Save and Reset Buttons */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <button
                onClick={handleSave}
                className="btn-primary w-full py-3"
              >
                Save & Return
              </button>
              <button
                onClick={resetSettings}
                className="glass-button w-full py-3 text-white/60 hover:text-white text-sm"
              >
                Reset to Defaults
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
