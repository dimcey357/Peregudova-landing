import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { LangProvider } from "@/contexts/LangContext";
import { useEffect, useState } from "react";
import { supportedLangs, type Lang } from "@/i18n";
import Index from "./pages/Index";
import Impressum from "./pages/Impressum";
import Datenschutz from "./pages/Datenschutz";
import NotFound from "./pages/NotFound";

const LANG_STORAGE_KEY = "preferred-lang";

function detectLang(): Lang {
  const stored = localStorage.getItem(LANG_STORAGE_KEY);
  if (stored && supportedLangs.includes(stored as Lang)) return stored as Lang;

  // navigator.language can return 'uk' or 'uk-UA'
  const browserLang = navigator.language?.split('-')[0] as Lang;
  if (supportedLangs.includes(browserLang)) return browserLang;

  return 'de';
}

function LangRedirect() {
  const [target, setTarget] = useState<string | null>(null);

  useEffect(() => {
    const hasManualChoice = localStorage.getItem(LANG_STORAGE_KEY);
    if (hasManualChoice || window.location.pathname !== '/') {
      setTarget('');
      return;
    }
    const lang = detectLang();
    setTarget(lang === 'de' ? '' : `/${lang}`);
  }, []);

  if (target === null) return null;
  if (target) return <Navigate to={target} replace />;
  return <Index />;
}

export function setPreferredLang(lang: Lang) {
  localStorage.setItem(LANG_STORAGE_KEY, lang);
}

const App = () => (
  <BrowserRouter
    future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    }}
  >
    <LangProvider>
      <Routes>
        <Route path="/" element={<LangRedirect />} />
        <Route path="/ru" element={<Index />} />
        <Route path="/uk" element={<Index />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="/datenschutz" element={<Datenschutz />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </LangProvider>
  </BrowserRouter>
);

export default App;
