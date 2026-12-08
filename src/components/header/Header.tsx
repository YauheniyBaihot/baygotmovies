'use client';

import {Box, Group} from '@mantine/core';
import {FC} from 'react';

import {ContactMeButton} from '@/components/contact-me-button/ContactMeButton';
import {SiteLogo} from '@/components/site-logo/SiteLogo';
import {SocialLinks} from '@/components/social-links/SocialLinks';

export const Header: FC = () => {
  return (
    <Box
      component="header"
      style={{
        borderBottom: '1px solid var(--mag-rule-strong)',
        backgroundColor: 'var(--mag-paper)',
      }}
    >
      <Group
        px="var(--app-padding-x)"
        py="1.25rem"
        wrap="nowrap"
        justify="space-between"
        style={{maxWidth: 'var(--mag-max-width)', margin: '0 auto'}}
      >
        <SiteLogo color="editorial-ink" size="compact" />
        <Group justify="end" wrap="nowrap" gap="md">
          <SocialLinks color="editorial-ink" />
          <ContactMeButton variant="main-inversed" />
        </Group>
      </Group>
    </Box>
  );
};
