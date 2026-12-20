'use client';

import {Button, Text, Title} from '@mantine/core';
import {Trans, useT as useTranslation} from 'next-i18next/client';
import Link from 'next/link';

import {EmailMe} from '@/components/email-me/EmailMe';
import {SocialLinks} from '@/components/social-links/SocialLinks';
import {getLocalePrefix} from '@/utils/locale-utils';

import styles from './ThankYou.module.css';

export const ThankYou = () => {
  const {t, i18n} = useTranslation();
  const prefix = getLocalePrefix(i18n.language);

  return (
    <section className={styles.page}>
      <div className={styles.confirmationCard}>
        <div className={styles.folioKicker}>
          <span className={styles.kickerRule} aria-hidden="true" />
          <span>{t('thankYou.confirmation')}</span>
          <span className={styles.folioDot} aria-hidden="true">
            ·
          </span>
          <span>{t('thankYou.received')}</span>
          <span className={styles.kickerRule} aria-hidden="true" />
        </div>

        <Title order={1} className={styles.headline}>
          <Trans t={t} i18nKey="thankYou.title" components={{1: <br />}} />
        </Title>

        <div className={styles.accentRule} aria-hidden="true" />

        <Text className={styles.bodyCopy}>
          <Trans t={t} i18nKey="thankYou.secondTitle" components={{1: <br />}} />
        </Text>

        <div className={styles.actions}>
          <Button component={Link} href={prefix || '/'} variant="main" className={styles.primaryAction}>
            {t('thankYou.returnToPortfolio')}
          </Button>
          <Link href={`${prefix}/about`} className={styles.secondaryLink}>
            <span>{t('aboutMe')}</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className={styles.directContact}>
          <span className={styles.contactEyebrow}>{t('contactMe')}</span>
          <div className={styles.contactRow}>
            <SocialLinks color="editorial-ink" variant="editorial" />
            <span className={styles.contactDivider} aria-hidden="true" />
            <EmailMe className={styles.email} color="editorial-ink" />
          </div>
        </div>
      </div>
    </section>
  );
};
