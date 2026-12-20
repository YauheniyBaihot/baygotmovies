'use client';

import {Button, Title} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {useT as useTranslation} from 'next-i18next/client';
import {FC, useMemo} from 'react';

import {VideoBlock} from '@/components/video-block/VideoBlock';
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
  const [playerOpened, {toggle: togglePlayer}] = useDisclosure(false);
  const {t} = useTranslation(['data', 'common']);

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
      const startIndex = acc;
      const portion = data.slice(acc, acc + val);
      acc += val;
      return {portion, startIndex};
    });
  }, [moments]);

  const blocks = useMemo(() => {
    if (momentsMemo === null) return null;

    return momentsMemo.map(({portion, startIndex}, index) => {
      const isTitleBlock = (momentsMemo.length === 1 || index === 1) && subTitleKey && titleKey;

      return isTitleBlock ? (
        <VideoBlock
          className={styles.videoBlock}
          key={index}
          moments={portion}
          figureOffset={startIndex}
          titleKey={titleKey}
          subTitleKey={subTitleKey}
        />
      ) : (
        <VideoBlock className={styles.videoBlock} key={index} moments={portion} figureOffset={startIndex} />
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
              <span className={styles.chapterSubLabel}>
                {moments.length > 0 ? t('common:chapter.curatedMoments') : t('common:chapter.featureArchive')}
              </span>
            </div>
          </div>

          <Title order={2} className={styles.heading}>
            {t(nameKey)}
          </Title>

          <div className={styles.chapterActions}>
            <span className={styles.filmsCount}>{filmsCountLabel}</span>
            {!alwaysExpanded && (
              <Button className={styles.headerWatchButton} variant="main-inversed" onClick={togglePlayer}>
                {playerOpened ? t('common:hideVideos') : t(watchButtonKey)}
              </Button>
            )}
          </div>
        </header>

        {blocks && <div className={styles.spreads}>{blocks}</div>}

        {!alwaysExpanded && (
          <div className={styles.screeningCtaRow}>
            <span className={styles.ctaRule} aria-hidden="true" />
            <Button className={styles.moreVideosButton} variant="main" onClick={togglePlayer}>
              {playerOpened ? t('common:hideVideos') : t(watchButtonKey)}
            </Button>
            <span className={styles.ctaRule} aria-hidden="true" />
          </div>
        )}
      </div>

      <VideosPlayer
        blockNameKey={nameKey}
        chapterNumber={chapterNumber}
        onClose={togglePlayer}
        opened={alwaysExpanded || playerOpened}
        videos={works}
        hideCloseButton={alwaysExpanded}
      />
    </section>
  );
};
