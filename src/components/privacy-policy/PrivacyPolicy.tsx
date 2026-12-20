'use client';

import {Text, Title} from '@mantine/core';
import {Trans, useT as useTranslation} from 'next-i18next/client';
import Link from 'next/link';
import {FC} from 'react';

import {ContactMeButton} from '@/components/contact-me-button/ContactMeButton';
import {getLocalePrefix} from '@/utils/locale-utils';

import styles from './PrivacyPolicy.module.css';

const SECTION_KEYS = ['controller', 'contactForm', 'cookies', 'videoPlayback', 'rights'] as const;

export const PrivacyPolicy: FC = () => {
  const {t, i18n} = useTranslation();
  const prefix = getLocalePrefix(i18n.language);

  return (
    <article className={styles.page}>
      <header className={styles.dossierHeader}>
        <div className={styles.folioRow}>
          <div className={styles.folioKicker}>
            <span>{t('privacyPolicyPage.kickerLegal')}</span>
            <span className={styles.folioDot} aria-hidden="true">
              ·
            </span>
            <span>{t('privacyPolicyPage.kickerGdpr')}</span>
          </div>
          <span className={styles.folioMeta}>{t('privacyPolicyPage.meta')}</span>
        </div>

        <Title order={1} className={styles.headline}>
          {t('privacyPolicyPage.title')}
        </Title>

        <Text className={styles.intro}>{t('privacyPolicyPage.intro')}</Text>
      </header>

      <div className={styles.sectionsList}>
        {SECTION_KEYS.map(key => (
          <section key={key} className={styles.sectionRow}>
            <div className={styles.sectionMeta}>
              <span className={styles.sectionNumber}>{t(`privacyPolicyPage.sections.${key}.number`)}</span>
              <Title order={2} className={styles.sectionTitle}>
                {t(`privacyPolicyPage.sections.${key}.title`)}
              </Title>
            </div>

            <Text className={styles.sectionBody}>
              <Trans
                t={t}
                i18nKey={`privacyPolicyPage.sections.${key}.body`}
                components={{
                  1: <a href="mailto:baygotmovies@gmail.com" className={styles.inlineLink} />,
                }}
              />
            </Text>
          </section>
        ))}
      </div>

      <footer className={styles.ctaBlock}>
        <span className={styles.ctaKicker}>{t('privacyPolicyPage.ctaKicker')}</span>
        <div className={styles.ctaActions}>
          <ContactMeButton variant="main" />
          <Link href={prefix || '/'} className={styles.portfolioLink}>
            <span>{t('privacyPolicyPage.returnToPortfolio')}</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </footer>
    </article>
  );
};
