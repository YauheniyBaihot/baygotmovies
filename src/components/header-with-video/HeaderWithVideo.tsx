'use client';

import {Title} from '@mantine/core';
import {useElementSize, useIntersection, useMergedRef} from '@mantine/hooks';
import {Trans, useT as useTranslation} from 'next-i18next/client';
import Link from 'next/link';
import {FC, useEffect, useMemo, useRef, useState} from 'react';

import {ContactMeButton} from '@/components/contact-me-button/ContactMeButton';
import {LanguageSwitcher} from '@/components/language-switcher/LanguageSwitcher';
import {NavigationMenu} from '@/components/navigation-menu/NavigationMenu';
import {SiteLogo} from '@/components/site-logo/SiteLogo';
import {SocialLinks} from '@/components/social-links/SocialLinks';
import {NavigationSection} from '@/models/site-block';

import styles from './HeaderWithVideo.module.css';

type HeaderProps = {
  sections: NavigationSection[];
};

const mainVideoAspectRatios = {
  '9-16': 9 / 16,
  '1-1': 1,
  '16-9': 16 / 9,
};
const videosSrcPrefix = 'https://d2lbltjxdb58wg.cloudfront.net/version2/';

// Must match DEFAULT_DEVICE_SIZES in image-generator.ts
const availablePosterWidths = [640, 750, 828, 1080, 1200, 1920, 2048, 3840];

const closestPosterWidth = (width: number) => {
  return availablePosterWidths.find(w => w >= width) ?? availablePosterWidths[availablePosterWidths.length - 1];
};

const closestHeight = (height: number, isIphone: boolean) => {
  const heights = isIphone ? [1080, 540, 270, 135] : [2160, 1080, 540, 270, 135];
  let index = 1;

  while (heights[index] >= height && index < heights.length - 1) index++;

  return heights[index - 1];
};

const closestAspectRatio = (actualAspectRatio: number) => {
  return Object.entries(mainVideoAspectRatios).reduce((prev, curr) => {
    return Math.abs(curr[1] - actualAspectRatio) < Math.abs(prev[1] - actualAspectRatio) ? curr : prev;
  })[0];
};

const calculateSrc = (source: string, width: number, height: number, actualHeight: number, isIphone: boolean) => {
  if (actualHeight === 0) return undefined;

  const actualAspectRatio = height === 0 ? 1 : width / height;

  return `${videosSrcPrefix}${source}_${closestAspectRatio(actualAspectRatio)}_${closestHeight(actualHeight, isIphone)}.webm`;
};

const calculatePosterSrc = (source: string, width: number, height: number, actualWidth: number, actualHeight: number) => {
  if (actualHeight === 0) return undefined;

  const actualAspectRatio = height === 0 ? 1 : width / height;

  return `${videosSrcPrefix}${source}_${closestAspectRatio(actualAspectRatio)}-${closestPosterWidth(actualWidth)}.jpg`;
};

const mainVideoSource = 'main-video';

export const HeaderWithVideo: FC<HeaderProps> = ({sections}) => {
  const {t, i18n} = useTranslation(['common', 'data']);
  const prefix = i18n.language === 'lt' ? '/lt' : '';
  const videoRef = useRef<HTMLVideoElement>(null);
  const {ref: elementSizeRef, height, width} = useElementSize();
  // Load and play when at least 5% of the video is visible
  const {ref: intersectionRef, entry} = useIntersection<HTMLDivElement>({
    threshold: 0.05,
  });
  const [src, setSrc] = useState<string | undefined>(undefined);
  const [posterSrc, setPosterSrc] = useState<string | undefined>(undefined);
  const mergedRef = useMergedRef(elementSizeRef, intersectionRef);

  useEffect(() => {
    const isIphone = typeof navigator !== 'undefined' && /iPhone/i.test(navigator.userAgent);
    const actualContainerHeight = height * window.devicePixelRatio;
    const actualContainerWidth = width * window.devicePixelRatio;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSrc(calculateSrc(mainVideoSource, width, height, actualContainerHeight, isIphone));
    setPosterSrc(calculatePosterSrc(mainVideoSource, width, height, actualContainerWidth, actualContainerHeight));
  }, [height, width]);

  const isIntersecting = !!entry?.isIntersecting;
  const videoSrc = isIntersecting ? src : undefined;

  // Explicitly release media resources and decoders on iOS Safari when scrolled out of view
  useEffect(() => {
    if (videoRef.current && !videoSrc) {
      videoRef.current.removeAttribute('src');
      videoRef.current.load();
    }
  }, [videoSrc]);

  return useMemo(() => {
    return (
      <header ref={mergedRef} className={styles.header}>
        <video
          ref={videoRef}
          className={styles.backgroundVideo}
          src={videoSrc}
          poster={posterSrc}
          playsInline
          muted
          preload="auto"
          loop
          autoPlay
        />
        <div className={styles.scrim} aria-hidden="true" />

        <div className={styles.overlay}>
          <div className={styles.topBar}>
            <div className={styles.topBarInner}>
              <SiteLogo color="main-white" size="compact" className={styles.logo} />

              <nav className={styles.editorialNav} aria-label={t('header.primaryNav')}>
                {sections.map(({path, nameKey}) => (
                  <Link key={path} href={`${prefix}/#${path}`} className={styles.navLink}>
                    {t(nameKey, {ns: 'data'})}
                  </Link>
                ))}
                <Link href={`${prefix}/about`} className={styles.navLink}>
                  {t('aboutMe')}
                </Link>
              </nav>

              <div className={styles.utilityRight}>
                <SocialLinks className={styles.contacts} color="main-white" variant="masthead" />
                <span className={styles.utilityDivider} aria-hidden="true" />
                <LanguageSwitcher className={styles.languageSwitcher} />
                <span className={styles.utilityDivider} aria-hidden="true" />
                <ContactMeButton className={styles.headerCta} variant="main-inversed" />
                <NavigationMenu className={styles.mobileMenu} sections={sections} />
              </div>
            </div>
          </div>

          <section className={styles.heroContent}>
            <div className={styles.heroInner}>
              <Title order={1} className={styles.heroTitle}>
                <Trans t={t} i18nKey="header.title" components={{1: <br />}} />
              </Title>

              <p className={styles.heroCaption}>
                <span>{t('location.warsaw')}</span>
                <span className={styles.captionDot} aria-hidden="true">
                  ·
                </span>
                <span>{t('location.worldwide')}</span>
              </p>

              <Link
                href={`${prefix}/#${sections[0]?.path ?? 'weddings'}`}
                className={styles.scrollIndicator}
                aria-label={t('header.scrollToFilms')}
              >
                <span className={styles.scrollHairline} aria-hidden="true" />
                <span className={styles.scrollArrow} aria-hidden="true">
                  ↓
                </span>
              </Link>
            </div>
          </section>
        </div>
      </header>
    );
  }, [mergedRef, videoSrc, posterSrc, sections, t, prefix]);
};
