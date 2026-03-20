import de from './de';
import ru from './ru';
import uk from './uk';

export type Lang = 'de' | 'ru' | 'uk';

const translations: Record<Lang, typeof de> = { de, ru, uk };

export const supportedLangs: Lang[] = ['de', 'ru', 'uk'];

export const langLabels: Record<Lang, string> = {
  de: 'DE',
  ru: 'RU',
  uk: 'UK',
};

type NestedKeyOf<T> = T extends object
  ? { [K in keyof T]: K extends string ? (T[K] extends object ? `${K}.${NestedKeyOf<T[K]>}` : K) : never }[keyof T]
  : never;

export function getNestedValue(obj: any, path: string): any {
  return path.split('.').reduce((acc, part) => acc?.[part], obj);
}

export function t(lang: Lang, key: string, params?: Record<string, string>): any {
  let value = getNestedValue(translations[lang], key);
  if (value === undefined) {
    value = getNestedValue(translations.de, key);
  }
  if (typeof value === 'string' && params) {
    Object.entries(params).forEach(([k, v]) => {
      value = value.replace(`{${k}}`, v);
    });
  }
  return value;
}

export function getLangFromPath(pathname: string): Lang {
  const match = pathname.match(/^\/(ru|uk)(\/|$)/);
  if (match) return match[1] as Lang;
  return 'de';
}

export function getLocalizedPath(lang: Lang, path: string = ''): string {
  const cleanPath = path.replace(/^\/(de|ru|uk)/, '');
  if (lang === 'de') return cleanPath || '/';
  return `/${lang}${cleanPath || ''}`;
}

export default translations;
