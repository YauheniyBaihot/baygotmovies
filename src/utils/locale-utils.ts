import i18nConfig from '@/i18n.config';

const supportedLocales = i18nConfig.supportedLngs.map(String);
const defaultLocale = String(i18nConfig.fallbackLng);

export function getLocalePrefix(language?: string): string {
  if (!language || language === defaultLocale) {
    return '';
  }

  return supportedLocales.includes(language) ? `/${language}` : '';
}

export function stripLocalePrefix(pathname: string): string {
  if (!pathname) {
    return '/';
  }

  const escapedLocales = supportedLocales.map(locale => locale.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const localePattern = new RegExp(`^/(${escapedLocales.join('|')})(?=/|$)`);
  return pathname.replace(localePattern, '') || '/';
}
