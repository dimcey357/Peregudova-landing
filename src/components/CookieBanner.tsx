import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '@/contexts/LangContext';

export default function CookieBanner() {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) setVisible(true);
  }, []);

  const accept = (type: 'all' | 'necessary') => {
    localStorage.setItem('cookie_consent', type);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[70] mx-auto max-w-lg animate-fade-up rounded-2xl border border-border/50 bg-card p-5 shadow-2xl md:left-auto md:right-6 md:mx-0 md:max-w-md">
      <p className="mb-4 text-sm leading-relaxed text-secondary-foreground">
        {t('cookie.text')}{' '}
        <Link to="/datenschutz" className="text-primary underline underline-offset-2">
          {t('cookie.privacyLink')}
        </Link>
      </p>
      <div className="flex gap-3">
        <button onClick={() => accept('all')} className="btn-primary flex-1 py-2.5 text-sm">
          {t('cookie.acceptAll')}
        </button>
        <button onClick={() => accept('necessary')} className="btn-outline flex-1 py-2.5 text-sm">
          {t('cookie.acceptNecessary')}
        </button>
      </div>
    </div>
  );
}
