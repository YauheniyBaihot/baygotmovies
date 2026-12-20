'use client';

import {Button, Menu, MenuDropdown, MenuTarget, Stack} from '@mantine/core';
import {useT as useTranslation} from 'next-i18next/client';
import Link from 'next/link';
import {FC} from 'react';

import {LanguageSwitcher} from '@/components/language-switcher/LanguageSwitcher';
import {SocialLinks} from '@/components/social-links/SocialLinks';
import {NavigationSection} from '@/models/site-block';
import {getLocalePrefix} from '@/utils/locale-utils';

import styles from './NavigationMenu.module.css';

type NavigationMenuProps = {
  className?: string;
  sections: NavigationSection[];
};

export const NavigationMenu: FC<NavigationMenuProps> = ({className, sections}) => {
  const {t, i18n} = useTranslation(['data', 'common']);
  const prefix = getLocalePrefix(i18n.language);

  const links = sections.map(({nameKey, path}) => (
    <Button key={nameKey} component={Link} href={`${prefix}/#${path}`} variant="main-inversed" fullWidth>
      {t(nameKey)}
    </Button>
  ));

  return (
    <Menu position="bottom-end" shadow="sm">
      <MenuTarget>
        <Button className={className} variant="main-inversed">
          {t('common:header.menu')}
        </Button>
      </MenuTarget>

      <MenuDropdown p="md">
        <Stack gap="xs">
          {links}
          <Button component={Link} href={`${prefix}/about`} variant="main-inversed" fullWidth>
            {t('common:aboutMe')}
          </Button>
          <Button component={Link} href={`${prefix}/contact`} variant="main" fullWidth>
            {t('common:contactMe')}
          </Button>
          <LanguageSwitcher asButton />
          <div className={styles.mobileMenuSocials}>
            <SocialLinks color="editorial-ink" variant="masthead" />
          </div>
        </Stack>
      </MenuDropdown>
    </Menu>
  );
};
