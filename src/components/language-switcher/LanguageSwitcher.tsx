'use client';

import {Button} from '@mantine/core';
import clsx from 'clsx';
import {useT} from 'next-i18next/client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {FC} from 'react';

import i18nConfig from '@/i18n.config';
import {stripLocalePrefix} from '@/utils/locale-utils';

import styles from './LanguageSwitcher.module.css';

const languageNameKeys = {
  en: 'languageSwitcher.languages.en',
  pl: 'languageSwitcher.languages.pl',
} as const;

export const LanguageSwitcher: FC<{asButton?: boolean; className?: string}> = ({asButton, className}) => {
  const {t, i18n} = useT('common');
  const currentLocale = i18n.language || i18nConfig.fallbackLng;
  const locales = i18nConfig.supportedLngs;
  const pathname = usePathname() || '/';

  if (locales.length <= 1) {
    return null;
  }

  const targetLocale = locales.find(l => l !== currentLocale);

  if (!targetLocale) {
    return null;
  }

  const targetLanguageName = targetLocale in languageNameKeys ? t(languageNameKeys[targetLocale as keyof typeof languageNameKeys]) : targetLocale.toUpperCase();
  const ariaLabel = t('languageSwitcher.switchTo', {language: targetLanguageName});

  const normalizedPath = stripLocalePrefix(pathname);
  const targetHref = targetLocale === i18nConfig.fallbackLng ? normalizedPath : `/${targetLocale}${normalizedPath === '/' ? '' : normalizedPath}`;

  const handleClick = () => {
    document.cookie = `i18next=${targetLocale};path=/;max-age=31536000;SameSite=Lax`;
  };

  const label = <span className={styles.locale}>{targetLocale}</span>;

  return asButton ? (
    <Button component={Link} href={targetHref} hrefLang={targetLocale} aria-label={ariaLabel} onClick={handleClick} className={className} variant="main-inversed">
      {label}
    </Button>
  ) : (
    <Link href={targetHref} hrefLang={targetLocale} aria-label={ariaLabel} onClick={handleClick} className={clsx(styles.link, className)}>
      {label}
    </Link>
  );
};
