import '@mantine/carousel/styles.layer.css';
import {ColorSchemeScript, MantineProvider, mantineHtmlProps} from '@mantine/core';
import '@mantine/core/styles.layer.css';
import type {Metadata, Viewport} from 'next';
import {I18nProvider} from 'next-i18next/client';
import {generateI18nStaticParams, getResources, getT, initServerI18next} from 'next-i18next/server';
import {notFound} from 'next/navigation';
import Script from 'next/script';
import {FC, PropsWithChildren} from 'react';

import {Footer} from '@/components/footer/Footer';
import {siteBlocks} from '@/data';
import i18nConfig from '@/i18n.config';
import {editorialSans, editorialSerif} from '@/styles/fonts';
import '@/styles/global.css';
import {theme} from '@/styles/theme';

initServerI18next(i18nConfig);

type RootLayoutProps = PropsWithChildren<{
  params: Promise<{locale: string}>;
}>;

const RootLayout: FC<RootLayoutProps> = async ({children, params}) => {
  const {locale} = await params;

  if (!i18nConfig.supportedLngs.includes(locale)) {
    notFound();
  }

  const {i18n} = await getT();
  const resources = getResources(i18n);
  const sections = siteBlocks.map(({path, nameKey}) => ({path, nameKey}));

  return (
    <html lang={locale} className={`${editorialSerif.variable} ${editorialSans.variable}`} {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript forceColorScheme="light" />
        <Script src="https://www.youtube.com/iframe_api" strategy="lazyOnload" />
        <meta name="google-site-verification" content="8db7pIcROurhXgCLuJ0wr-0VtsrQS4OIH7o5X619CFg" />
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-KG4F22KL" strategy="afterInteractive" />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </head>
      <body>
        <I18nProvider language={locale} resources={resources}>
          <MantineProvider theme={theme} forceColorScheme="light">
            {children}
            <Footer sections={sections} />
          </MantineProvider>
        </I18nProvider>
      </body>
    </html>
  );
};

export const metadata: Metadata = {
  title: 'Baygotmovies',
  description: 'Wedding videographer, Alena',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export async function generateStaticParams() {
  return generateI18nStaticParams();
}

export default RootLayout;
