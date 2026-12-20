'use client';

import {CarouselSlide} from '@mantine/carousel';
import {Text, Title} from '@mantine/core';
import {ParseKeys} from 'i18next';
import {useT as useTranslation} from 'next-i18next/client';
import React, {ForwardRefRenderFunction, forwardRef, useImperativeHandle, useRef} from 'react';

import {YoutubeVideo as YoutubeVideoComponent, YoutubeVideoRef} from '@/components/youtube-video/YoutubeVideo';
import {ShortDate, YoutubeVideo} from '@/models/site-block';

import styles from './VideosPlayerSlide.module.css';

type VideosPlayerSlideProps = {
  nameKey: ParseKeys<'data'>;
  date?: ShortDate;
  dateTitle?: ParseKeys<'data'>;
  titleKey?: ParseKeys<'data'>;
  blockNameKey: ParseKeys<'data'>;
  slideIndex: number;
  totalSlides: number;
  youtubeIds: [YoutubeVideo, YoutubeVideo] | [YoutubeVideo];
};

export type VideosPlayerSlidePropsRef = {
  destroy: () => void;
};

const VideosPlayerSlideInternal: ForwardRefRenderFunction<VideosPlayerSlidePropsRef, VideosPlayerSlideProps> = ({nameKey, titleKey, date, dateTitle, youtubeIds, blockNameKey, slideIndex, totalSlides}, ref) => {
  const {t} = useTranslation(['data', 'common']);
  const mapRef = useRef<Map<string, YoutubeVideoRef> | null>(null);

  const getMapRef = () => {
    if (mapRef.current === null) {
      mapRef.current = new Map();
    }

    return mapRef.current;
  };

  const youtubeVideos = youtubeIds.map(({id, preview, vertical}) => {
    return (
      <YoutubeVideoComponent
        ref={newRef => {
          const map = getMapRef();
          if (newRef) {
            map.set(id, newRef);
          } else {
            map.delete(id);
          }
        }}
        sole={youtubeIds.length === 1}
        key={id}
        id={id}
        preview={preview}
        vertical={vertical}
      />
    );
  });

  useImperativeHandle(
    ref,
    () => ({
      destroy: () => {
        if (mapRef.current) {
          mapRef.current.forEach(i => i.destroy());
        }
      },
    }),
    []
  );

  return (
    <CarouselSlide key={nameKey} className={styles.slide}>
      <div className={styles.container}>
        <div className={styles.titleContainer}>
          <Text truncate className={styles.titleDate}>
            {date &&
              t('common:intlDate', {
                date: new Date(date.year, date.month),
                formatParams: {
                  date: {month: 'long', year: 'numeric'},
                },
              })}
            {dateTitle && t(dateTitle)}
          </Text>

          <div className={styles.titleMain}>
            <Title order={3} lineClamp={1} className={styles.filmTitle}>
              {t(nameKey)}
            </Title>
            {titleKey && (
              <Text lineClamp={2} className={styles.filmSynopsis}>
                {t(titleKey)}
              </Text>
            )}
          </div>

          <div className={styles.titleSub}>
            <span className={styles.sectionLabel}>{t(blockNameKey)}</span>
            <span className={styles.folioCount}>
              <strong>{String(slideIndex + 1).padStart(2, '0')}</strong> / {String(totalSlides).padStart(2, '0')}
            </span>
          </div>
        </div>

        <div className={styles.box}>
          <div className={styles.videosContainer} data-count={youtubeIds.length}>
            {youtubeVideos}
          </div>
        </div>
      </div>
    </CarouselSlide>
  );
};

export const VideosPlayerSlide = forwardRef<VideosPlayerSlidePropsRef, VideosPlayerSlideProps>(VideosPlayerSlideInternal);
