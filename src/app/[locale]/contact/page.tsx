'use client';

import {useT} from 'next-i18next/client';
import {useRouter} from 'next/navigation';
import {FC} from 'react';

import {ContactFormData, ContactMe} from '@/components/contact-me/ContactMe';
import {Header} from '@/components/header/Header';
import {getLocalePrefix} from '@/utils/locale-utils';

const Contact: FC = () => {
  const router = useRouter();
  const {i18n} = useT();
  const prefix = getLocalePrefix(i18n.language);

  const handleSubmit = async (data: ContactFormData) => {
    await fetch('/api/submit-contact-form', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {'Content-Type': 'application/json'},
    });
    router.push(`${prefix}/thanks`);
  };

  return (
    <>
      <Header />
      <main>
        <ContactMe onSubmit={handleSubmit} />
      </main>
    </>
  );
};

export default Contact;
