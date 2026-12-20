'use client';

import {Button, Stack, Text, TextInput, Textarea, Title} from '@mantine/core';
import {hasLength, isEmail, useForm} from '@mantine/form';
import {Trans, useT as useTranslation} from 'next-i18next/client';
import Link from 'next/link';
import {FC, useState} from 'react';

import {EmailMe} from '@/components/email-me/EmailMe';
import {SocialLinks} from '@/components/social-links/SocialLinks';
import {getLocalePrefix} from '@/utils/locale-utils';

import styles from './ContactMe.module.css';

export type ContactFormData = {
  name: string;
  email: string;
  message: string;
};

export const ContactMe: FC<{
  onSubmit: (data: ContactFormData) => Promise<void>;
}> = ({onSubmit}) => {
  const {t, i18n} = useTranslation();
  const prefix = getLocalePrefix(i18n.language);
  const [loading, setLoading] = useState<boolean>(false);

  const {onSubmit: formOnSubmit, getInputProps} = useForm<ContactFormData>({
    initialValues: {
      name: '',
      email: '',
      message: '',
    },
    validate: {
      name: hasLength({min: 2}, t('contactMePage.nameValidationMessage')),
      email: isEmail(t('contactMePage.emailValidationMessage')),
      message: hasLength({max: 4000}, t('contactMePage.messageValidationMessage')),
    },
  });

  const handleSubmit = async (values: ContactFormData) => {
    setLoading(true);
    try {
      await onSubmit(values);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.page}>
      <header className={styles.dossierHeader}>
        <div className={styles.folioRow}>
          <div className={styles.folioKicker}>
            <span>{t('contactMePage.kickerInquiries')}</span>
            <span className={styles.folioDot} aria-hidden="true">
              ·
            </span>
            <span>{t('contactMePage.kickerBooking')}</span>
          </div>
          <span className={styles.folioMeta}>{t('contactMePage.dossierMeta')}</span>
        </div>

        <Title order={1} className={styles.headline}>
          <Trans t={t} i18nKey="contactMePage.title" components={{1: <br />}} />
        </Title>
      </header>

      <div className={styles.dossierGrid}>
        <aside className={styles.studioCol}>
          <div className={styles.promiseBlock}>
            <span className={styles.sectionEyebrow}>{t('contactMePage.studioResponse')}</span>
            <Text className={styles.promiseText}>
              <Trans t={t} i18nKey="contactMePage.secondTitle" components={{1: <br />}} />
            </Text>
          </div>

          <div className={styles.editorialRule} aria-hidden="true" />

          <div className={styles.detailsList}>
            <div className={styles.detailItem}>
              <span className={styles.sectionEyebrow}>{t('contactMe')}</span>
              <EmailMe className={styles.emailLink} color="editorial-ink" />
            </div>

            <div className={styles.detailItem}>
              <span className={styles.sectionEyebrow}>{t('contactMePage.socialAndMessengers')}</span>
              <SocialLinks color="editorial-ink" variant="editorial" />
            </div>

            <div className={styles.detailItem}>
              <span className={styles.sectionEyebrow}>{t('contactMePage.destinationAndStudio')}</span>
              <Text className={styles.locationText}>{t('location.full')}</Text>
            </div>
          </div>
        </aside>

        <div className={styles.formPanel}>
          <div className={styles.formHeader}>
            <span className={styles.sectionEyebrow}>{t('contactMePage.directInquiry')}</span>
            <Title order={2} className={styles.formTitle}>
              {t('contactMePage.subTitle')}
            </Title>
          </div>

          <form onSubmit={formOnSubmit(handleSubmit)} noValidate>
            <Stack gap="lg">
              <TextInput {...getInputProps('name')} label={`${t('contactMePage.name')} *`} placeholder={t('contactMePage.name')} autoComplete="name" aria-required="true" />
              <TextInput {...getInputProps('email')} label={`${t('contactMePage.email')} *`} placeholder={t('contactMePage.email')} type="email" autoComplete="email" aria-required="true" />
              <Textarea {...getInputProps('message')} label={t('contactMePage.message')} placeholder={t('contactMePage.message')} autosize minRows={4} maxRows={8} />

              <div className={styles.formFooter}>
                <Text className={styles.requiredNote}>{t('contactMePage.requiredFields')}</Text>
                <Button type="submit" loading={loading} variant="main" className={styles.submitButton}>
                  {t('contactMePage.submit')}
                </Button>
              </div>

              <Text className={styles.privacyNotice}>
                <Trans
                  t={t}
                  i18nKey="contactMePage.privacyNotice"
                  components={{
                    1: <Link href={`${prefix}/privacy`} className={styles.privacyLink} />,
                  }}
                />
              </Text>
            </Stack>
          </form>
        </div>
      </div>
    </section>
  );
};
