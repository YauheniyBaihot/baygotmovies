'use client';

import {Button, Collapse, Title} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {useT as useTranslation} from 'next-i18next/client';
import {FC, useCallback, useMemo, useRef} from 'react';

import {VideoBlock, getVisibleCaptionCount} from '@/components/video-block/VideoBlock';
import {VideosPlayer} from '@/components/videos-player/VideosPlayer';
import {SiteBlock} from '@/models/site-block';

import styles from './MainPageBlock.module.css';

type VideosBlockProps = {
  block: SiteBlock;
  chapterIndex?: number;
};

const MAX_MOMENTS_FOR_BLOCK = 8;

const BLOCK_CONFIG = [[1], [2], [3], [1, 2, 1], [2, 2, 1], [2, 3, 1], [2, 3, 2], [2, 3, 3]];

export const MainPageBlock: FC<VideosBlockProps> = ({block, chapterIndex = 0}) => {
  const {path, titleKey, subTitleKey, nameKey, works, moments, watchButtonKey, alwaysExpanded} = block;
  const [playerOpened, {open: openPlayer, close: closePlayer}] = useDisclosure(false);
  const playerWrapperRef = useRef<HTMLDivElement>(null);
  const {t} = useTranslation(['data', 'common']);

  const handleHeaderWatchClick = useCallback(() => {
    openPlayer();
    requestAnimationFrame(() => {
      playerWrapperRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
  }, [openPlayer]);

  const chapterNumber = String(chapterIndex + 1).padStart(2, '0');
  const filmsCountLabel = t('common:chapter.filmsCount', {
    count: works.length,
    formattedCount: String(works.length).padStart(2, '0'),
  });

  const momentsMemo = useMemo(() => {
    let acc = 0;
    const data = moments.slice(0, MAX_MOMENTS_FOR_BLOCK);

    if (data.length === 0) return null;

    return BLOCK_CONFIG[data.length - 1].map(val => {
      const portion = data.slice(acc, acc + val);
      acc += val;
      return portion;
    });
  }, [moments]);

  const blocks = useMemo(() => {
    if (momentsMemo === null) return null;

    let visibleFigureOffset = 0;

    return momentsMemo.map((portion, index) => {
      const isTitleBlock = Boolean((momentsMemo.length === 1 || index === 1) && subTitleKey && titleKey);
      const currentOffset = visibleFigureOffset;
      visibleFigureOffset += getVisibleCaptionCount(portion.length, isTitleBlock);

      return isTitleBlock ? (
        <VideoBlock className={styles.videoBlock} key={index} moments={portion} figureOffset={currentOffset} titleKey={titleKey} subTitleKey={subTitleKey} />
      ) : (
        <VideoBlock className={styles.videoBlock} key={index} moments={portion} figureOffset={currentOffset} />
      );
    });
  }, [subTitleKey, titleKey, momentsMemo]);

  return (
    <section className={styles.section} id={path}>
      <div className={styles.container}>
        <header className={styles.chapterHeader}>
          <div className={styles.chapterIndexGroup}>
            <span className={styles.chapterNumeral}>{chapterNumber}</span>
            <div className={styles.chapterMetaStack}>
              <span className={styles.chapterEyebrow}>{t('common:chapter.label', {number: chapterNumber})}</span>
              <span className={styles.chapterSubLabel}>{moments.length > 0 ? t('common:chapter.curatedMoments') : t('common:chapter.featureArchive')}</span>
            </div>
          </div>

          <Title order={2} className={styles.heading}>
            {t(nameKey)}
          </Title>

          <div className={styles.chapterActions}>
            <span className={styles.filmsCount}>{filmsCountLabel}</span>
            {!alwaysExpanded && (
              <Button className={styles.headerWatchButton} variant="main-inversed" onClick={handleHeaderWatchClick}>
                {t(watchButtonKey)}
              </Button>
            )}
          </div>
        </header>

        {blocks && <div className={styles.spreads}>{blocks}</div>}

        {!alwaysExpanded && (
          <Collapse expanded={!playerOpened} transitionDuration={260}>
            <div className={styles.screeningCtaRow}>
              <span className={styles.ctaRule} aria-hidden="true" />
              <Button className={styles.moreVideosButton} variant="main" onClick={openPlayer}>
                {t(watchButtonKey)}
              </Button>
              <span className={styles.ctaRule} aria-hidden="true" />
            </div>
          </Collapse>
        )}
      </div>

      <div className={styles.playerWrapper} ref={playerWrapperRef}>
        <VideosPlayer blockNameKey={nameKey} chapterNumber={chapterNumber} onClose={closePlayer} opened={alwaysExpanded || playerOpened} videos={works} hideCloseButton={alwaysExpanded} />
      </div>
    </section>
  );
};
