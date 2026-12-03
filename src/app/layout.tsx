import type { Metadata } from 'next';
import Script from 'next/script';
import { Nunito_Sans, Oswald, Roboto } from 'next/font/google';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import FooterCall from '../components/FooterCall';
import LeadLogger from '../components/LeadLogger';

// Fonts are self-hosted at build time (no render-blocking request to Google Fonts) and get a size-matched
// fallback, so text does not jump when the font arrives. CSS uses var(--font-nunito) / --font-oswald / --font-roboto.
const nunito = Nunito_Sans({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], display: 'swap', variable: '--font-nunito' });
const oswald = Oswald({ subsets: ['latin'], weight: ['200', '700'], display: 'swap', preload: false, variable: '--font-oswald' });
const roboto = Roboto({ subsets: ['latin'], weight: ['700'], display: 'swap', preload: false, variable: '--font-roboto' });

export const metadata: Metadata = {
  title: 'Pest & Bird Control Dubai | Prime Pest Control | 055 304 5256',
  description:
    'Expert pest and bird control across all Dubai communities. Cockroaches, bed bugs, termites, pigeons, mynahs & 50+ more. Open 24/7, free quotes, 100% satisfaction guarantee. WhatsApp 055 304 5256.',
  metadataBase: new URL('https://www.primepestcontrol.ae'),
  alternates: { canonical: 'https://www.primepestcontrol.ae/' },
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    url: 'https://www.primepestcontrol.ae/',
    title: 'Pest & Bird Control Dubai | Prime Pest Control',
    description:
      'Expert pest and bird control in Dubai. Cockroaches, bed bugs, termites, pigeons, mynahs & 50+ more. Same-day service available. WhatsApp for a free quote.',
    images: [
      {
        url: 'https://www.primepestcontrol.ae/assets/img/brand/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Prime Pest Control: pest and bird control in Dubai',
      },
    ],
    siteName: 'Prime Pest Control Dubai',
    locale: 'en_AE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pest & Bird Control Dubai | Prime Pest Control',
    description:
      'Expert pest and bird control in Dubai. Same-day service. WhatsApp for a free quote.',
    images: [
      'https://www.primepestcontrol.ae/assets/img/brand/og-image.jpg',
    ],
  },
  icons: {
    // /favicon.ico comes from src/app/favicon.ico (Next adds the link itself)
    icon: [
      { url: '/assets/img/brand/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: { url: '/assets/img/brand/apple-touch-icon.png', sizes: '180x180' },
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://www.primepestcontrol.ae/#business',
  // Same name as the Google Business Profile and Facebook page
  name: 'Prime Pest Control',
  alternateName: 'Prime Pest Control Dubai',
  image: 'https://www.primepestcontrol.ae/assets/img/brand/og-image.jpg',
  logo: 'https://www.primepestcontrol.ae/assets/img/brand/schema-logo.png',
  description: 'Professional pest and bird control services across all Dubai communities. We handle cockroaches, bed bugs, termites, rodents, pigeons, mynahs and 50+ more pest problems with same-day service, free quotes, a 100% satisfaction guarantee and a 90-day warranty.',
  url: 'https://www.primepestcontrol.ae',
  telephone: '+971553045256',
  email: 'info@primepestcontrol.ae',
  priceRange: 'AED 299 - AED 2000',
  currenciesAccepted: 'AED',
  paymentAccepted: 'Cash, Credit Card, Bank Transfer',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dubai',
    addressRegion: 'Dubai',
    addressCountry: 'AE',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '25.0760224',
    longitude: '55.227488',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      // Open 24/7 (owner, 21 Nov 2026). Google's format for 24 hours: 00:00 to 23:59 every day
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
  ],
  areaServed: [
    { '@type': 'City', name: 'Dubai' },
    { '@type': 'Place', name: 'Dubai Marina' },
    { '@type': 'Place', name: 'Downtown Dubai' },
    { '@type': 'Place', name: 'JBR' },
    { '@type': 'Place', name: 'Business Bay' },
    { '@type': 'Place', name: 'Jumeirah' },
    { '@type': 'Place', name: 'Deira' },
    { '@type': 'Place', name: 'DIFC' },
    { '@type': 'Place', name: 'Palm Jumeirah' },
    { '@type': 'Place', name: 'Al Barsha' },
    { '@type': 'Place', name: 'Mirdif' },
    { '@type': 'Place', name: 'Dubai Hills Estate' },
    { '@type': 'Place', name: 'Arabian Ranches' },
    { '@type': 'Place', name: 'The Springs' },
    { '@type': 'Place', name: 'The Meadows' },
    { '@type': 'Place', name: 'Discovery Gardens' },
    { '@type': 'Place', name: 'International City' },
    { '@type': 'Place', name: 'Silicon Oasis' },
    { '@type': 'Place', name: 'Sports City' },
    { '@type': 'Place', name: 'Motor City' },
    { '@type': 'Place', name: 'Jumeirah Village Circle' },
  ],
  sameAs: [
    'https://www.instagram.com/primepestdubai/',
    'https://www.facebook.com/primepestdubai',
    'https://maps.app.goo.gl/qB9B8YiMyvSbGfxj7',
  ],
  knowsAbout: [
    'Pest Control Dubai',
    'Bird Control Dubai',
    'Cockroach Extermination',
    'Bed Bug Treatment',
    'Termite Control',
    'Rodent Control',
    'Pigeon Removal',
    'Bird Netting Installation',
    'Mosquito Control',
    'Ant Control',
    'Scorpion Control',
    'Commercial Pest Control',
    'Residential Pest Control',
    'Solar Panel Bird Proofing',
  ],
  // No aggregateRating: the Google Business Profile has 1 review (21 Nov 2026), so 4.9 / 127 was not true.
  // Add it back only with the real GMB numbers once there are enough reviews.
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Pest & Bird Control Services Dubai',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Cockroach Control Dubai' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Bed Bug Treatment Dubai' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Termite Control Dubai' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Rodent Control Dubai' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Ant Control Dubai' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mosquito Control Dubai' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Scorpion Control Dubai' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Pigeon Control Dubai' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mynah Bird Control Dubai' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Bird Netting Dubai' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Bird Proofing Dubai' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial Pest Control Dubai' } },
    ],
  },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://www.primepestcontrol.ae/#website',
  name: 'Prime Pest Control Dubai',
  url: 'https://www.primepestcontrol.ae',
  description: 'Expert pest and bird control services across all Dubai communities. Open 24/7, free quotes, 100% satisfaction guarantee and a 90-day warranty.',
  publisher: { '@id': 'https://www.primepestcontrol.ae/#business' },
  inLanguage: 'en-AE',
};

const CRITICAL_CSS = `.call-company{font-size:1.2rem}.call-us a{color:#fff}#hero.home-hero{background:none;padding-top:0;margin-top:188px}#hero:not(.home-hero){background:url(/assets/img/hero-bg-v2.webp) no-repeat center top/1440px auto;padding-top:10px;margin-top:0}#hero:not(.home-hero) h1{text-align:center;display:block}.no-bm{margin-bottom:0}.family-roboto{font-family:var(--font-nunito),Arial,sans-serif}.text-center{text-align:center}.panel p span{font-size:1.3125rem;line-height:1.5rem;display:inline-block}.color-dark-grey{color:#504c4c}.visible-lg,.visible-md,.visible-sm,.visible-xs{display:none!important}.panel .img-responsive{text-align:center;display:inline-block;margin:0 auto}.nopad{padding:0}.special-list{padding-left:0;list-style:none;width:100%;max-width:100%;margin:0 auto 20px}.text-left{text-align:left}.special-list li{font-family:var(--font-nunito);padding:5px 0;font-size:1rem;color:#505050}@media (max-width:75rem){#hero.home-hero{margin-top:188px}#hero:not(.home-hero){margin-top:121px}.special-list li{font-size:.75rem;line-height:1.5rem}}@media (max-width:47.9375rem){.visible-xs{display:block!important}.hidden-xs{display:none!important}}@media (max-width:48rem){.special-list li{font-size:1rem}}@media (max-width:30rem){.block-in-mobile{display:block;clear:both;margin:10px 0}.call-us .block-in-mobile{margin:0}#hero:not(.home-hero)>.container{padding:0 5px}.home h1,.home .home-hero-mobile__title{font-size:1.75rem;line-height:2.25rem}.home .panel p.size-22{line-height:1.5rem;font-size:1.125rem}.panel p,.special-list li{text-align:center}.online-only{font-size:1rem!important}}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${nunito.variable} ${oswald.variable} ${roboto.variable}`}>
      <head>
        {/* Icons: no icon font any more; the few icons we use are drawn in globals.css ("Icons" block) */}

        {/* Hero photo is the largest thing on the first screen (LCP): fetch it first */}
        <link rel="preload" href="/assets/img/pest_control_near_me.webp" as="image" fetchPriority="high" />

        {/* Inline critical CSS */}
        <style dangerouslySetInnerHTML={{ __html: CRITICAL_CSS }} />

        {/* GTM + GA4: only on the live site (localhost and vercel.app previews were counted as visitors).
            gtag() and the dataLayer exist at once, so click events are queued and never throw; the two Google
            scripts (about 360 KB) download only after the page has loaded, so they no longer slow the first screen. */}
        <Script id="ga4-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){ dataLayer.push(arguments); }
          window.gtag = gtag;
          if (location.hostname === 'www.primepestcontrol.ae') {
            dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
            gtag('js', new Date());
            gtag('config', 'G-VF1DJE32KE');
            var loadTags = function () {
              ['https://www.googletagmanager.com/gtm.js?id=GTM-MLXL4T5N', 'https://www.googletagmanager.com/gtag/js?id=G-VF1DJE32KE'].forEach(function (src) {
                var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s);
              });
            };
            if (document.readyState === 'complete') setTimeout(loadTags, 0);
            else window.addEventListener('load', function () { setTimeout(loadTags, 0); });
          }
        `}</Script>

        {/* LocalBusiness JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {/* WebSite JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />

        {/* Phone + WhatsApp click events → GA4 */}
        <Script id="ga4-click-events" strategy="afterInteractive">{`
          document.addEventListener('click', function(e) {
            var target = e.target.closest('a');
            if (!target) return;
            var href = target.getAttribute('href') || '';
            if (href.startsWith('tel:')) {
              gtag('event', 'phone_call_click', { event_category: 'contact', event_label: href });
            }
            if (href.includes('wa.me')) {
              gtag('event', 'whatsapp_click', { event_category: 'contact', event_label: href });
            }
          });
        `}</Script>
      </head>
      <body className="home">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MLXL4T5N"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        {/* WhatsApp / call taps → lead sheet (config/leadLog.ts) */}
        <LeadLogger />
        <Header />
        {children}
        <Footer />
        <FloatingWhatsApp />
        <FooterCall />
      </body>
    </html>
  );
}