import { useEffect } from 'react';
import { useLang } from '@/contexts/LangContext';
import { SITE_CONFIG } from '@/config/site';

export default function SEOHead() {
  const { lang, t } = useLang();
  const title = t('seo.title') as string;
  const description = t('seo.description') as string;
  const currentPath = lang === 'de' ? '/' : `/${lang}`;

  useEffect(() => {
    document.title = title;
    document.documentElement.lang = lang;

    const setMeta = (name: string, content: string, attr = 'name') => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const ogLocaleMap: Record<string, string> = { de: 'de_DE', ru: 'ru_RU', uk: 'uk_UA' };

    setMeta('description', description);
    setMeta('og:title', title, 'property');
    setMeta('og:description', description, 'property');
    setMeta('og:type', 'website', 'property');
    setMeta('og:url', `${SITE_CONFIG.url}${currentPath}`, 'property');
    setMeta('og:locale', ogLocaleMap[lang] ?? 'de_DE', 'property');
    setMeta('og:image', `${SITE_CONFIG.url}/images/hero-portrait.webp`, 'property');

    // Hreflang
    const setLink = (rel: string, hreflang: string, href: string) => {
      let el = document.querySelector(`link[rel="${rel}"][hreflang="${hreflang}"]`);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        el.setAttribute('hreflang', hreflang);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    setLink('alternate', 'de', `${SITE_CONFIG.url}/`);
    setLink('alternate', 'ru', `${SITE_CONFIG.url}/ru`);
    setLink('alternate', 'uk', `${SITE_CONFIG.url}/uk`);
    setLink('alternate', 'x-default', `${SITE_CONFIG.url}/`);

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${SITE_CONFIG.url}${currentPath}`);
  }, [lang, title, description, currentPath]);

  return null;
}
