'use client';

import {Text, Title} from '@mantine/core';
import {Trans, useT as useTranslation} from 'next-i18next/client';
import Image from 'next/image';
import Link from 'next/link';

import {ContactMeButton} from '@/components/contact-me-button/ContactMeButton';

import styles from './AboutMe.module.css';

export function AboutMe() {
  const {t, i18n} = useTranslation();
  const prefix = i18n.language === 'lt' ? '/lt' : '';

  return (
    <article className={styles.page}>
      <header className={styles.spreadHeader}>
        <div className={styles.folioRow}>
          <div className={styles.folioKicker}>
            <span>{t('aboutMePage.kicker')}</span>
            <span className={styles.folioDot} aria-hidden="true">
              ·
            </span>
            <span>{t('aboutMePage.profile')}</span>
          </div>
          <span className={styles.folioLocation}>{t('location.full')}</span>
        </div>

        <Title order={1} className={styles.headline}>
          {t('aboutMe')}
        </Title>
      </header>

      <div className={styles.spreadGrid}>
        <figure className={styles.portraitCol}>
          <div className={styles.portraitFrame}>
            <div className={styles.imageContainer}>
              <Image
                className={styles.image}
                src="/version2/me.jpg"
                alt={t('aboutMePage.portraitAlt')}
                fill
                sizes="(min-width: 62em) 28rem, 92vw"
                priority
              />
            </div>
          </div>
          <figcaption className={styles.portraitCaption}>
            <span>{t('aboutMePage.portraitCaption')}</span>
            <span>{t('aboutMePage.portraitRole')}</span>
          </figcaption>
        </figure>

        <div className={styles.editorialCol}>
          <blockquote className={styles.pullQuote}>
            <p className={styles.pullQuoteText}>
              <q>{t('aboutMePage.title')}</q>
            </p>
          </blockquote>

          <div className={styles.editorialRule} aria-hidden="true" />

          <Text className={styles.bioBody} component="div">
            <Trans t={t} i18nKey="aboutMePage.main" components={{1: <p />}} />
          </Text>

          <div className={styles.ctaBlock}>
            <span className={styles.ctaKicker}>{t('aboutMePage.ctaKicker')}</span>
            <div className={styles.ctaActions}>
              <ContactMeButton variant="main" />
              <Link href={prefix || '/'} className={styles.portfolioLink}>
                <span>{t('aboutMePage.exploreFilms')}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
