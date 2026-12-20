import {FC} from 'react';

import {Header} from '@/components/header/Header';
import {PrivacyPolicy} from '@/components/privacy-policy/PrivacyPolicy';

const Privacy: FC = () => {
  return (
    <>
      <Header />
      <main>
        <PrivacyPolicy />
      </main>
    </>
  );
};

export default Privacy;
