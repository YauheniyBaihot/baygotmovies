'use client';

import {useElementSize} from '@mantine/hooks';
import {useT as useTranslation} from 'next-i18next/client';
import Image from 'next/image';
import React, {ForwardRefRenderFunction, forwardRef, useEffect, useId, useImperativeHandle, useRef} from 'react';

import PlayIcon from '@/icons/play.svg';

import styles from './YoutubeVideo.module.css';

type YoutubeVideoProps = {id: string; preview: string; sole: boolean; vertical?: boolean};

export type YoutubeVideoRef = {
  destroy: () => void;
};

const YoutubeVideoInternal: ForwardRefRenderFunction<YoutubeVideoRef, YoutubeVideoProps> = ({id, preview, sole, vertical}, ref) => {
  const {t} = useTranslation();
  const playerRef = useRef<YT.Player | null>(null);
  const containerId = useId();
  const {ref: contentBoxRef, width, height} = useElementSize();

  useEffect(() => {
    if (playerRef.current !== null && width > 0 && height > 0) {
      playerRef.current.setSize(width, height);
    }
  }, [width, height]);

  useEffect(() => {
    return () => {
      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      destroy: () => {
        if (playerRef.current) {
          playerRef.current?.destroy();
          playerRef.current = null;
        }
      },
    }),
    []
  );

  const onPlayerReady = () => {
    playerRef.current?.playVideo();
  };

  const handleClick = () => {
    if (playerRef.current || typeof YT === 'undefined' || typeof YT.Player !== 'function') {
      return;
    }

    playerRef.current = new YT.Player(containerId, {
      videoId: id,
      playerVars: {
        playsinline: 1,
      },
      width,
      height,
      events: {
        onReady: onPlayerReady,
      },
    });
  };

  const imageSizes = !sole ? '(min-width: 62em) 50vw,(max-width: 62em) 100vw' : '100vw';

  return (
    <div className={styles.container} data-vertical={vertical} data-sole={sole}>
      <div ref={contentBoxRef} className={styles.contentBox}>
        <Image src={preview} fill alt={t('videosPlayer.filmPreview')} sizes={imageSizes} className={styles.previewImage} />
        <button type="button" className={styles.trigger} onClick={handleClick} aria-label={t('videosPlayer.play')}>
          <span className={styles.playBadge}>
            <PlayIcon className={styles.playIcon} aria-hidden="true" />
            <span className={styles.playLabel}>{t('videosPlayer.play')}</span>
          </span>
        </button>
        <div id={containerId}></div>
      </div>
    </div>
  );
};

export const YoutubeVideo = forwardRef<YoutubeVideoRef, YoutubeVideoProps>(YoutubeVideoInternal);
