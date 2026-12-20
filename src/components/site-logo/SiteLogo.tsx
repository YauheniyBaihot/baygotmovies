'use client';

import {Text} from '@mantine/core';
import clsx from 'clsx';
import {useT as useTranslation} from 'next-i18next/client';
import Link from 'next/link';
import {FC} from 'react';

import {getLocalePrefix} from '@/utils/locale-utils';

import styles from './SiteLogo.module.css';

export const SiteLogo: FC<{color?: string; className?: string; size?: 'masthead' | 'compact'}> = ({color, className, size = 'compact'}) => {
  const {t, i18n} = useTranslation();
  const href = getLocalePrefix(i18n.language) || '/';

  return (
    <Link href={href} className={clsx(styles.link, className)}>
      <Text component="span" lineClamp={1} c={color} className={clsx(styles.title, styles[size])}>
        {t('siteName')}
      </Text>
    </Link>
  );
};
