import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';
import { type PropsWithChildren } from 'react';

import { company } from '@/data/company';
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL } from '@/data/site';

// The HTML shell for every web page (only used when building the website, not the phone app)
const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  alternateName: 'Trafo Link',
  url: SITE_URL + '/',
  logo: SITE_URL + '/logo-512.png',
  image: SITE_URL + '/og-image.jpg',
  description: DEFAULT_DESCRIPTION,
  foundingDate: '2003',
  email: company.email,
  telephone: company.phones[0],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Kahna Kacha Rd, Industrial Area',
    addressLocality: 'Lahore',
    addressRegion: 'Punjab',
    addressCountry: 'PK',
  },
  contactPoint: company.phones.map((p) => ({
    '@type': 'ContactPoint',
    telephone: p,
    email: company.email,
    contactType: 'sales',
    areaServed: ['PK', 'OM'],
  })),
  sameAs: [company.website],
};

export default function Root({ children }: PropsWithChildren) {
  // Expo hands over the page's styles, scripts and <Head> tags here; they must be rendered
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } = useServerDocumentContext();
  return (
    <html lang="en" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <meta name="theme-color" content="#117586" />
        <meta name="author" content={SITE_NAME} />
        <meta
          name="keywords"
          content="Trafo Link, transformer manufacturer Pakistan, distribution transformer Lahore, power transformer, MV switchgear, LV switchgear, packaged substation, solar skid, BESS, EV charger, WAPDA approved"
        />
        <link rel="apple-touch-icon" href={SITE_URL + '/apple-touch-icon.png'} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <ScrollViewStyleReset />
        {/* The pre-rendered page is laid out for an unknown screen size; keep it hidden for the
            split second until the app has measured the screen (shown after 2.5s at the latest). */}
        <style
          dangerouslySetInnerHTML={{
            __html:
              'body{background-color:#fff;}#root{opacity:0;animation:tl-show .2s ease 2.5s forwards}html.tl-ready #root{opacity:1;animation:none;transition:opacity .15s}@keyframes tl-show{to{opacity:1}}',
          }}
        />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: '#root{opacity:1 !important;animation:none !important}' }} />
        </noscript>
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
