'use client';

import {Button, Menu, MenuDropdown, MenuTarget, Stack} from '@mantine/core';
import clsx from 'clsx';
import {useT as useTranslation} from 'next-i18next/client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {FC, Fragment} from 'react';

import {LanguageSwitcher} from '@/components/language-switcher/LanguageSwitcher';
import {SiteLogo} from '@/components/site-logo/SiteLogo';
import {SocialLinks} from '@/components/social-links/SocialLinks';

import styles from './Header.module.css';

export const Header: FC = () => {
  const {t, i18n} = useTranslation();
  const pathname = usePathname() || '/';
  const prefix = i18n.language === 'lt' ? '/lt' : '';

  const normalizedPath = pathname.replace(/^\/(en|lt)(?=\/|$)/, '') || '/';

  const navItems = [
    {
      index: '01',
      label: t('header.home'),
      href: prefix || '/',
      isActive: normalizedPath === '/',
    },
    {
      index: '02',
      label: t('aboutMe'),
      href: `${prefix}/about`,
      isActive: normalizedPath === '/about',
    },
    {
      index: '03',
      label: t('contactMe'),
      href: `${prefix}/contact`,
      isActive: normalizedPath === '/contact',
    },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.mastheadBar}>
        <div className={styles.mastheadInner}>
          <div className={styles.issueMeta}>
            <span>{t('header.issueNumber', {number: '01'})}</span>
            <span className={styles.metaDot} aria-hidden="true">
              ·
            </span>
            <span>{t('header.subtitle')}</span>
          </div>

          <SiteLogo color="editorial-ink" size="compact" className={styles.logo} />

          <div className={styles.utilityRight}>
            <SocialLinks className={styles.contacts} color="editorial-ink" variant="masthead" />
            <span className={styles.utilityDivider} aria-hidden="true" />
            <LanguageSwitcher className={styles.languageSwitcher} />
            <Menu position="bottom-end" shadow="sm">
              <MenuTarget>
                <Button className={styles.mobileMenu} variant="main-inversed">
                  {t('header.menu')}
                </Button>
              </MenuTarget>
              <MenuDropdown p="md">
                <Stack gap="xs">
                  {navItems.map(({label, href, isActive}) => (
                    <Button key={href} component={Link} href={href} variant={isActive ? 'main' : 'main-inversed'} fullWidth>
                      {label}
                    </Button>
                  ))}
                  <LanguageSwitcher asButton />
                  <div className={styles.mobileMenuSocials}>
                    <SocialLinks color="editorial-ink" variant="masthead" />
                  </div>
                </Stack>
              </MenuDropdown>
            </Menu>
          </div>
        </div>
      </div>

      <nav className={styles.editorialNav} aria-label={t('header.primaryNav')}>
        <div className={styles.editorialNavInner}>
          {navItems.map(({index, label, href, isActive}, idx) => (
            <Fragment key={href}>
              {idx > 0 && (
                <span className={styles.navSeparator} aria-hidden="true">
                  /
                </span>
              )}
              <Link
                href={href}
                className={clsx(styles.navLink, isActive && styles.navLinkActive)}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className={styles.navIndex}>{index}</span>
                <span>{label}</span>
              </Link>
            </Fragment>
          ))}
        </div>
      </nav>
    </header>
  );
};
