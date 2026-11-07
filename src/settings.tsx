import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { bestText, luminance, mix } from './lib/color';

export const FONTS = {
  lexend: { label: 'Lexend', css: "'Lexend', sans-serif" },
  atkinson: { label: 'Atkinson Hyperlegible', css: "'Atkinson Hyperlegible', sans-serif" },
  andika: { label: 'Andika', css: "'Andika', sans-serif" },
  system: { label: 'System font', css: 'system-ui, sans-serif' },
} as const;
export type FontKey = keyof typeof FONTS;

export interface Settings {
  font: FontKey;
  size: number;
  lineHeight: number;
  letterSpacing: number;
  width: number;
  bg: string;
  fg: string;
}

export const PRESETS: Record<string, { label: string; settings: Settings }> = {
  default: {
    label: 'Default',
    settings: {
      font: 'system',
      size: 16,
      lineHeight: 1.5,
      letterSpacing: 0,
      width: 70,
      bg: '#f7f8fc',
      fg: '#1a2030',
    },
  },
  dyslexia: {
    label: 'Dyslexia-friendly',
    settings: {
      font: 'lexend',
      size: 18,
      lineHeight: 1.6,
      letterSpacing: 0.03,
      width: 65,
      bg: '#eef3f8',
      fg: '#1d2733',
    },
  },
  lowVision: {
    label: 'Low vision',
    settings: {
      font: 'atkinson',
      size: 24,
      lineHeight: 1.7,
      letterSpacing: 0.04,
      width: 55,
      bg: '#ffffff',
      fg: '#000000',
    },
  },
  highContrast: {
    label: 'High contrast',
    settings: {
      font: 'atkinson',
      size: 20,
      lineHeight: 1.6,
      letterSpacing: 0.03,
      width: 60,
      bg: '#000000',
      fg: '#ffffff',
    },
  },
};

const KEY = 'clearity:settings';

interface Ctx {
  settings: Settings;
  update: (patch: Partial<Settings>) => void;
}
const SettingsContext = createContext<Ctx | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? { ...PRESETS.default.settings, ...JSON.parse(raw) } : PRESETS.default.settings;
    } catch {
      return PRESETS.default.settings;
    }
  });

  // Apply the settings to the whole site through CSS variables, so the tool follows its own advice.
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(settings));
    } catch {
      /* storage blocked */
    }
    const accent = luminance(settings.bg) < 0.3 ? '#8ab4ff' : '#1d4ed8';
    const vars: Record<string, string> = {
      '--font': FONTS[settings.font].css,
      '--size': `${settings.size}px`,
      '--lh': String(settings.lineHeight),
      '--ls': `${settings.letterSpacing}em`,
      '--maxw': `${settings.width}ch`,
      '--bg': settings.bg,
      '--fg': settings.fg,
      '--accent': accent,
      '--on-accent': bestText(accent),
      '--head': settings.font === 'system' ? "'Lexend', sans-serif" : FONTS[settings.font].css,
      '--tint': mix(accent, settings.bg, 0.9),
      '--surface': luminance(settings.bg) > 0.5 ? '#ffffff' : mix(settings.bg, '#ffffff', 0.08),
      '--border': mix(settings.fg, settings.bg, 0.75),
      '--muted': mix(settings.fg, settings.bg, 0.2),
    };
    Object.entries(vars).forEach(([k, v]) => document.documentElement.style.setProperty(k, v));
  }, [settings]);

  const update = (patch: Partial<Settings>) => setSettings((s) => ({ ...s, ...patch }));
  return (
    <SettingsContext.Provider value={{ settings, update }}>{children}</SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider');
  return ctx;
}
