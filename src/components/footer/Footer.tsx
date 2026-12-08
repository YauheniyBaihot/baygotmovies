'use client';

import {Box, Stack, Text} from '@mantine/core';
import {useT as useTranslation} from 'next-i18next/client';
import Link from 'next/link';
import React, {ForwardRefRenderFunction, forwardRef} from 'react';

import {ContactMeButton} from '@/components/contact-me-button/ContactMeButton';
import {EmailMe} from '@/components/email-me/EmailMe';
import {LanguageSwitcher} from '@/components/language-switcher/LanguageSwitcher';
import {SiteLogo} from '@/components/site-logo/SiteLogo';
import {SocialLinks} from '@/components/social-links/SocialLinks';
import UpIcon from '@/icons/up.svg';
import {NavigationSection} from '@/models/site-block';

import styles from './Footer.module.css';

type FooterProps = {
  sections: NavigationSection[];
};

const FooterInternal: ForwardRefRenderFunction<HTMLDivElement, FooterProps> = ({sections}, ref) => {
  const {t, i18n} = useTranslation(['common', 'data']);
  const prefix = i18n.language === 'lt' ? '/lt' : '';

  const handleBackToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const siteLinks = sections.map(({path, nameKey}, idx) => (
    <Link key={path} href={`${prefix}/#${path}`} className={styles.link}>
      <span className={styles.linkIndex}>{String(idx + 1).padStart(2, '0')}</span>
      <span>{t(nameKey, {ns: 'data'})}</span>
    </Link>
  ));

  return (
    <Box ref={ref} className={styles.footerWrapper} component="footer">
      <div className={styles.footer}>
        <div className={styles.brandCol}>
          <span className={styles.colEyebrow}>COLOPHON · ISSUE 01</span>
          <SiteLogo className={styles.logo} color="editorial-ink" size="compact" />
          <p className={styles.colophonNote}>
            Bespoke wedding &amp; editorial films by Alena Baygot. Captured with unscripted honesty across Europe and beyond.
          </p>
        </div>

        <Stack gap="xs" className={styles.navCol}>
          <span className={styles.colEyebrow}>INDEX</span>
          {siteLinks}
        </Stack>

        <Stack gap="xs" className={styles.navCol}>
          <span className={styles.colEyebrow}>EDITORIAL</span>
          <Link href={`${prefix}/about`} className={styles.link}>
            {t('aboutMe')}
          </Link>
          <Link href={`${prefix}/contact`} className={styles.link}>
            {t('contactMe')}
          </Link>
          <div className={styles.languageRow}>
            <span className={styles.languageLabel}>EDITION</span>
            <LanguageSwitcher className={styles.link} />
          </div>
        </Stack>

        <Stack gap="sm" className={styles.contacts}>
          <span className={styles.colEyebrow}>{t('contacts')}</span>
          <SocialLinks color="editorial-ink" />
          <EmailMe className={styles.email} color="editorial-ink" />
          <ContactMeButton className={styles.contactButton} variant="main" />
        </Stack>
      </div>

      <div className={styles.bottomBar}>
        <div className={styles.bottomInner}>
          <Text className={styles.copyright}>&copy; {new Date().getFullYear()} BAYGOTMOVIES · BY ALENA BAYGOT</Text>
          <button type="button" onClick={handleBackToTop} className={styles.backToTop} aria-label="Back to top">
            <span>BACK TO TOP</span>
            <span className={styles.backToTopIcon} aria-hidden="true">
              <UpIcon />
            </span>
          </button>
        </div>
      </div>
    </Box>
  );
};

export const Footer = forwardRef(FooterInternal);
