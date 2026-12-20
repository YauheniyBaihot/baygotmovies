'use client';

import {Text, Title} from '@mantine/core';
import clsx from 'clsx';
import {ParseKeys} from 'i18next';
import {useT as useTranslation} from 'next-i18next/client';
import {FC} from 'react';

import {ShortDate} from '@/models/site-block';

import styles from './VideoTitle.module.css';

export const VideoTitle: FC<{
  nameKey?: ParseKeys<'data'>;
  date?: ShortDate;
  dateTitle?: ParseKeys<'data'>;
  className?: string;
  index: number;
  figureNumber?: number;
}> = ({nameKey, date, dateTitle, className, index, figureNumber}) => {
  const {t} = useTranslation(['data', 'common']);
  const figLabel =
    figureNumber !== undefined ? t('common:videoTitle.figure', {number: String(figureNumber).padStart(2, '0')}) : undefined;

  return (
    <div className={clsx(styles.block, className)} data-index={index}>
      <div className={styles.innerBlock}>
        <div className={styles.topRow}>
          {figLabel && <span className={styles.figureIndex}>{figLabel}</span>}
          {date && (
            <Text lineClamp={1} className={styles.date}>
              {t('common:intlDate', {
                date: new Date(date.year, date.month),
                formatParams: {
                  date: {month: 'long', year: 'numeric'},
                },
              })}
            </Text>
          )}
          {dateTitle && (
            <Text lineClamp={1} className={styles.date}>
              {t(dateTitle)}
            </Text>
          )}
        </div>
        {nameKey && (
          <Title order={3} lineClamp={1} className={styles.title}>
            {t(nameKey)}
          </Title>
        )}
      </div>
    </div>
  );
};
