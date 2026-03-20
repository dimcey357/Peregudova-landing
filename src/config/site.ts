export const SITE_CONFIG = {
  url: import.meta.env.VITE_SITE_URL ??
    (typeof window !== 'undefined' ? window.location.origin : ''),
  name: 'Peregudova.top',
  domain: 'peregudova.top',
  copyright: '© 2026 Peregudova.top',
};
