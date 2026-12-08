import {FC} from 'react';

import {Header} from '@/components/header/Header';
import {ThankYou} from '@/components/thank-you/ThankYou';

const Thanks: FC = () => {
  return (
    <>
      <Header />
      <main>
        <ThankYou />
      </main>
    </>
  );
};

export default Thanks;
