import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { getLangFromPath, t as translate, type Lang } from '@/i18n';

interface LangContextType {
  lang: Lang;
  t: (key: string, params?: Record<string, string>) => any;
}

const LangContext = createContext<LangContextType>({ lang: 'de', t: () => '' });

export function LangProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const lang = getLangFromPath(pathname);

  const value = useMemo(() => ({
    lang,
    t: (key: string, params?: Record<string, string>) => translate(lang, key, params),
  }), [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
