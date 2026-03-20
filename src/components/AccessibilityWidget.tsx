import { useState, useEffect, useCallback } from 'react';
import { Accessibility, Plus, Minus, X } from 'lucide-react';
import { useLang } from '@/contexts/LangContext';

interface A11ySettings {
  fontSize: number;
  highContrast: boolean;
  monochrome: boolean;
  dyslexiaFont: boolean;
}

const defaultSettings: A11ySettings = {
  fontSize: 100,
  highContrast: false,
  monochrome: false,
  dyslexiaFont: false,
};

const STORAGE_KEY = 'a11y-settings';

export default function AccessibilityWidget() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState<A11ySettings>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? { ...defaultSettings, ...JSON.parse(stored) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const applySettings = useCallback((s: A11ySettings) => {
    const html = document.documentElement;
    html.style.fontSize = `${s.fontSize}%`;
    html.classList.toggle('a11y-high-contrast', s.highContrast);
    html.classList.toggle('a11y-monochrome', s.monochrome);
    html.classList.toggle('a11y-dyslexia', s.dyslexiaFont);
  }, []);

  useEffect(() => {
    applySettings(settings);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch { /* ignore localStorage errors */ }
  }, [settings, applySettings]);

  const update = (partial: Partial<A11ySettings>) =>
    setSettings((prev) => ({ ...prev, ...partial }));

  const reset = () => setSettings(defaultSettings);

  const changeFontSize = (delta: number) =>
    update({ fontSize: Math.min(150, Math.max(75, settings.fontSize + delta)) });

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-20 left-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-110"
        aria-label={t('a11y.title') as string}
      >
        <Accessibility className="h-6 w-6" />
      </button>

      {open && (
        <div className="fixed bottom-36 left-4 z-50 w-72 rounded-2xl border border-border bg-background p-5 shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">{t('a11y.title')}</h3>
            <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground" aria-label={t('aria.close') as string}>
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {/* Font size */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{t('a11y.fontSize')}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => changeFontSize(-12.5)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-secondary"
                  aria-label={t('a11y.fontDecrease') as string}
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-10 text-center text-xs font-medium text-foreground">{settings.fontSize}%</span>
                <button
                  onClick={() => changeFontSize(12.5)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-secondary"
                  aria-label={t('a11y.fontIncrease') as string}
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* High contrast */}
            <label className="flex cursor-pointer items-center justify-between">
              <span className="text-xs text-muted-foreground">{t('a11y.highContrast')}</span>
              <input
                type="checkbox"
                checked={settings.highContrast}
                onChange={(e) => update({ highContrast: e.target.checked })}
                className="h-4 w-4 accent-primary"
              />
            </label>

            {/* Monochrome */}
            <label className="flex cursor-pointer items-center justify-between">
              <span className="text-xs text-muted-foreground">{t('a11y.monochrome')}</span>
              <input
                type="checkbox"
                checked={settings.monochrome}
                onChange={(e) => update({ monochrome: e.target.checked })}
                className="h-4 w-4 accent-primary"
              />
            </label>

            {/* Dyslexia font */}
            <label className="flex cursor-pointer items-center justify-between">
              <span className="text-xs text-muted-foreground">{t('a11y.dyslexiaFont')}</span>
              <input
                type="checkbox"
                checked={settings.dyslexiaFont}
                onChange={(e) => update({ dyslexiaFont: e.target.checked })}
                className="h-4 w-4 accent-primary"
              />
            </label>

            <button
              onClick={reset}
              className="mt-1 rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {t('a11y.reset')}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
