'use client';

import {Box, Button, Menu, MenuDropdown, MenuTarget, Stack} from '@mantine/core';
import {useT as useTranslation} from 'next-i18next/client';
import Link from 'next/link';
import {FC} from 'react';

import {LanguageSwitcher} from '@/components/language-switcher/LanguageSwitcher';
import {SocialLinks} from '@/components/social-links/SocialLinks';
import {NavigationSection} from '@/models/site-block';

type NavigationMenuProps = {
  className?: string;
  sections: NavigationSection[];
};

export const NavigationMenu: FC<NavigationMenuProps> = ({className, sections}) => {
  const {t, i18n} = useTranslation(['data', 'common']);
  const prefix = i18n.language === 'lt' ? '/lt' : '';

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
          <LanguageSwitcher asButton />
          <Box pt="xs" style={{display: 'flex', justifyContent: 'center', borderTop: '1px solid var(--mag-rule)'}}>
            <SocialLinks color="editorial-ink" variant="masthead" />
          </Box>
        </Stack>
      </MenuDropdown>
    </Menu>
  );
};
