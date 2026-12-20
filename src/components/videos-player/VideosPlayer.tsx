'use client';

import {Carousel} from '@mantine/carousel';
import {AccordionChevron, Button, Collapse, Group, Text} from '@mantine/core';
import {EmblaCarouselType} from 'embla-carousel';
import {ParseKeys} from 'i18next';
import {useT as useTranslation} from 'next-i18next/client';
import React, {FC, useMemo, useRef, useState} from 'react';

import {VideosPlayerSlide, VideosPlayerSlidePropsRef} from '@/components/videos-player/videos-player-slide/VideosPlayerSlide';
import {VideoWork} from '@/models/site-block';

import styles from './VideosPlayer.module.css';

type VideosPlayerProps = {
  videos: VideoWork[];
  opened: boolean;
  hideCloseButton?: boolean;
  onClose: () => void;
  blockNameKey: ParseKeys<'data'>;
  chapterNumber?: string;
};

export const VideosPlayer: FC<VideosPlayerProps> = ({videos, opened, hideCloseButton = false, onClose, blockNameKey, chapterNumber}) => {
  const {t} = useTranslation(['common', 'data']);
  const containerRef = useRef<HTMLDivElement>(null);
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const mapRef = useRef<Map<string, VideosPlayerSlidePropsRef> | null>(null);

  const getMap = () => {
    if (mapRef.current === null) {
      mapRef.current = new Map<string, VideosPlayerSlidePropsRef>();
    }

    return mapRef.current;
  };

  const destroy = () => {
    if (mapRef.current) {
      mapRef.current.forEach(r => {
        r.destroy();
      });
    }
  };

  const handleClose = () => {
    onClose();
    destroy();
  };

  const handleNext = () => {
    embla?.scrollNext();
  };

  const handlePrev = () => {
    embla?.scrollPrev();
  };

  const onSlideChange = (index: number) => {
    setActiveSlide(index);
    destroy();
  };

  const handleTransitionEnd = () => {
    if (opened) {
      embla?.reInit();
      containerRef?.current?.scrollIntoView({behavior: 'smooth'});
    }
  };

  const slides = useMemo(() => {
    return videos.map(({nameKey, date, titleKey, youtubeIds, dateTitle}, slideIndex) => {
      return (
        <VideosPlayerSlide
          ref={newRef => {
            const map = getMap();
            if (newRef) {
              map.set(nameKey, newRef);
            } else {
              map.delete(nameKey);
            }
          }}
          key={nameKey}
          totalSlides={videos.length}
          nameKey={nameKey}
          blockNameKey={blockNameKey}
          titleKey={titleKey}
          slideIndex={slideIndex}
          youtubeIds={youtubeIds}
          date={date}
          dateTitle={dateTitle}
        />
      );
    });
  }, [blockNameKey, videos]);

  return (
    <Collapse expanded={opened} onTransitionEnd={handleTransitionEnd} transitionDuration={400}>
      <div className={styles.screeningBand} ref={containerRef}>
        <div className={styles.screeningInner}>
          <div className={styles.screeningMasthead}>
            <div className={styles.screeningLabelGroup}>
              <span className={styles.screeningEyebrow}>{t('videosPlayer.featureScreening')}</span>
              {chapterNumber && (
                <>
                  <span className={styles.screeningDot} aria-hidden="true">
                    ·
                  </span>
                  <span className={styles.screeningChapter}>{t('chapter.label', {number: chapterNumber})}</span>
                </>
              )}
            </div>
            <span className={styles.screeningCounter}>
              {t('videosPlayer.reelCounter', {
                current: String(activeSlide + 1).padStart(2, '0'),
                total: String(videos.length).padStart(2, '0'),
              })}
            </span>
          </div>

          <div className={styles.carouselWrapper}>
            <Carousel
              draggable={false}
              getEmblaApi={setEmbla}
              height="100%"
              style={{overflow: 'hidden'}}
              slideGap={0}
              onSlideChange={onSlideChange}
              classNames={{
                root: styles.carouselRoot,
                control: styles.carouselControl,
                controls: styles.carouselControls,
              }}
              nextControlIcon={<AccordionChevron style={{transform: 'rotate(-90deg)'}} size="1.5rem" />}
              previousControlIcon={<AccordionChevron style={{transform: 'rotate(90deg)'}} size="1.5rem" />}
              emblaOptions={{
                loop: true,
              }}
            >
              {slides}
            </Carousel>
          </div>

          <Group justify="space-between" className={styles.controlsContainer}>
            <div>
              {!hideCloseButton && (
                <Button variant="main-inversed" onClick={handleClose}>
                  {t('hideVideos')}
                </Button>
              )}
            </div>

            <Group gap="xs" className={styles.navButtons}>
              <Button variant="transparent" className={styles.navButton} onClick={handlePrev}>
                &larr; {t('prev')}
              </Button>
              <Text className={styles.navDivider}>/</Text>
              <Button variant="transparent" className={styles.navButton} onClick={handleNext}>
                {t('next')} &rarr;
              </Button>
            </Group>
          </Group>
        </div>
      </div>
    </Collapse>
  );
};
