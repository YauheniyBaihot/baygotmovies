'use client';

import {Title} from '@mantine/core';
import clsx from 'clsx';
import {useT as useTranslation} from 'next-i18next/client';
import Link from 'next/link';
import {FC} from 'react';

import styles from './SiteLogo.module.css';

export const SiteLogo: FC<{color?: string; className?: string; size?: 'masthead' | 'compact'}> = ({color, className, size = 'compact'}) => {
  const {t, i18n} = useTranslation();
  const href = i18n.language === 'lt' ? '/lt' : '/';

  return (
    <Link href={href} className={clsx(styles.link, className)}>
      <Title order={size === 'masthead' ? 2 : 3} lineClamp={1} c={color} className={clsx(styles.title, styles[size])}>
        {t('siteName')}
      </Title>
    </Link>
  );
};
