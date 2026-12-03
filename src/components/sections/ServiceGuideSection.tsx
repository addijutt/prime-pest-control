import React from 'react';
import Link from 'next/link';
import SectionContainer from '../layout/SectionContainer';
import SplitSection from '../layout/SplitSection';
import PillCta from '../ui/PillCta';
import CheckmarkList from '../ui/CheckmarkList';
import ImagePlaceholder, { type PhotoBrief } from '../ui/ImagePlaceholder';
import { PRICES, SERVICE_TERMS, heroPriceText, priceText, warrantyText, type PriceItem, type PriceKey } from '../../config/prices';
import { getPageContent } from '../../config/pageContent';
import { pestAssetPaths } from '../../config/pageContentHelpers';
import { getServiceGuide } from '../../config/serviceGuides';
import type { GuideLink } from '../../config/guideTypes';
import { noBreakPhone } from '../../utils/formatPhone';

// Building blocks for the long-form service and community content. They reuse the site's own
// patterns (SplitSection, CheckmarkList, PillCta, grey band) so new pages look like the rest of the site.

const PHONE = '055 304 5256';
const WHATSAPP_URL = 'https://wa.me/971553045256';

/** "Cockroach Control in Dubai" -> green "Cockroach Control" + black "in Dubai", like the site's two-tone titles */
function TwoToneTitle({ text }: { text: string }) {
  const i = text.lastIndexOf(' in ');
  if (i <= 0) return <>{text}</>;
  return (
    <>
      <span className="theme-heading-accent">{text.slice(0, i)}</span> {text.slice(i + 1)}
    </>
  );
}

function WhatsAppCta({ label }: { label: string }) {
  return (
    <PillCta href={WHATSAPP_URL} className="dynamic-href">
      <span className="dynamic-phone">{label} {noBreakPhone(PHONE)}</span>
    </PillCta>
  );
}

/** 1. The answer: split section, text + photo */
export const GuideIntroSection: React.FC<{
  eyebrow: string;
  title: string;
  answer: string;
  body: string[];
  photo: PhotoBrief;
}> = ({ eyebrow, title, answer, body, photo }) => (
  <SplitSection
    className="guide-intro-section"
    id="guide"
    eyebrow={eyebrow}
    title={<TwoToneTitle text={title} />}
    body={
      <div className="guide-copy">
        <p className="guide-copy__answer">{answer}</p>
        {body.map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
      </div>
    }
    media={<ImagePlaceholder photo={photo} fallbackIndex={0} />}
  />
);

/** 2. Prices: grey band with price cards (numbers from prices.ts) */
export const PriceBandSection: React.FC<{ title: string; keys: PriceKey[] }> = ({ title, keys }) => (
  <div className="theme-section-band theme-section-band--muted price-band">
    <SectionContainer className="price-band__section" id="prices">
      <div className="price-band__header">
        <p className="theme-split__eyebrow">Prices</p>
        <h2 className="theme-split__title price-band__title">
          <TwoToneTitle text={title} />
        </h2>
        <p className="price-band__intro">
          Starting prices in AED. Send a photo or describe the problem on WhatsApp and we confirm your exact price
          before we book. No hidden charges.
        </p>
      </div>
      <ul className={`price-band__cards price-band__cards--${Math.min(keys.length, 4)}`}>
        {keys.map((key) => {
          const p: PriceItem = PRICES[key];
          return (
            <li key={key} className="price-card">
              <p className="price-card__label">{p.label}</p>
              <p className="price-card__price">{priceText(key)}</p>
              <p className="price-card__unit">{p.unit}</p>
              {p.visits ? <p className="price-card__visits">{p.visits}</p> : null}
              {warrantyText(key) ? <p className="price-card__warranty">{warrantyText(key)}</p> : null}
            </li>
          );
        })}
      </ul>
      {/* Service terms (prices.ts SERVICE_TERMS): answers "is the visit free?" before the visitor asks */}
      <ul className="price-band__terms" aria-label="How quotes, warranty and call-outs work">
        <li><strong>Free quote</strong> on WhatsApp from a photo or description</li>
        <li><strong>Free survey</strong> for {SERVICE_TERMS.freeSurveyFor}</li>
        <li><strong>Warranty</strong> shown on each price, with free re-treatment for pests and free repair for bird proofing</li>
        <li>
          <strong>Annual plans:</strong> free call-outs between visits, within {SERVICE_TERMS.calloutResponseHours} hours
        </li>
      </ul>
      <div className="price-band__cta">
        <WhatsAppCta label="Get Your Exact Price on WhatsApp:" />
      </div>
    </SectionContainer>
  </div>
);

/** 3. Signs (or "who it's for"): reversed split, checklist + photo */
export const SignsSection: React.FC<{ eyebrow: string; title: string; items: string[]; photo: PhotoBrief }> = ({
  eyebrow,
  title,
  items,
  photo,
}) => (
  <SplitSection
    className="guide-signs-section"
    reversed
    eyebrow={eyebrow}
    title={title}
    body={<CheckmarkList items={items} />}
    cta={<WhatsAppCta label="Not sure? Send Us a Photo:" />}
    media={<ImagePlaceholder photo={photo} fallbackIndex={1} />}
  />
);

/** Picture + price line for a related link: the first pest picture of that page's hero not already used in
 *  this list (so Apartment and Move-in do not both show a cockroach), and its starting price from prices.ts. */
function relatedCards(links: GuideLink[]) {
  const used = new Set<string>();
  return links.map((l) => {
    const icons = getPageContent(l.href)?.hero?.pestIcons ?? [];
    const icon = icons.find((p) => !used.has(p.imageKey)) ?? icons[0];
    if (icon) used.add(icon.imageKey);
    const guide = getServiceGuide(l.href);
    const price = guide?.priceKeys?.length ? heroPriceText(guide.priceKeys) ?? 'Free quote' : null;
    return { ...l, img: icon ? pestAssetPaths(icon.imageKey).desktop : null, price };
  });
}

export const RelatedLinks: React.FC<{ title: string; links: GuideLink[] }> = ({ title, links }) => (
  <nav className="related-links" aria-label={title}>
    <h3 className="related-links__title">{title}</h3>
    <ul>
      {relatedCards(links).map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="related-card">
            <span className="related-card__pic" aria-hidden="true">
              {l.img ? (
                <img src={l.img} alt="" width={150} height={150} loading="lazy" decoding="async" />
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>
              )}
            </span>
            <span className="related-card__text">
              <strong>{l.label}</strong>
              <small>{l.price ?? 'Local tips and prices'}</small>
            </span>
            <span className="related-card__arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

/* Safety icons (24 x 24 line icons, Feather-style), picked from the wording of each safety point */
const SAFETY_ICONS: { match: RegExp; path: React.ReactNode }[] = [
  { match: /fogging|smoke|phosphide|banned|no poison|no glue|not harmed|never block/i,
    path: <><circle cx="12" cy="12" r="9" /><path d="m5.7 5.7 12.6 12.6" /></> },
  { match: /approved|licen|label|data sheets|municipality/i,
    path: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></> },
  { match: /hours?\b|same (day|night)|aired|until (dry|surfaces)/i,
    path: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></> },
  { match: /mask|gloves|protective|tongs/i,
    path: <><path d="M7 11V6a2 2 0 0 1 4 0v5" /><path d="M11 10V4a2 2 0 0 1 4 0v6" /><path d="M15 10V6a2 2 0 0 1 4 0v8a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3.5L3.5 15a2 2 0 0 1 3.4-2L8 14" /></> },
  { match: /child|pets?\b|kids|fish|neighbours/i,
    path: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M12 18s-3-1.8-3-4a1.7 1.7 0 0 1 3-1 1.7 1.7 0 0 1 3 1c0 2.2-3 4-3 4z" /></> },
];
const CHECK_ICON = <path d="m5 12.5 4.5 4.5L19 7.5" />;

function SafetyIcon({ text }: { text: string }) {
  const icon = SAFETY_ICONS.find((i) => i.match.test(text))?.path ?? CHECK_ICON;
  return (
    <span className="safety-v3__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
    </span>
  );
}

/** "...out of the room for 1–4 hours..." -> "1–4", shown as a badge on the family photo */
function awayTime(safety: string[]): string | null {
  for (const s of safety) {
    const m = s.match(/(\d+\s*[–-]\s*\d+|about \d+)\s*hours?/i);
    if (m) return m[1].replace(/^about /i, '').replace(/\s*-\s*/, '–');
  }
  return null;
}

/** One reassuring photo for every page: a child and a pet relaxed at home (ChatGPT stand-in, see docs/photo-prompts.md) */
const SAFETY_PHOTO = { src: '/assets/img/safety/family-pets-safe.webp', alt: 'Girl laughing and hugging a golden retriever on the rug while her mother smiles from the sofa in a bright Dubai Marina apartment' };

/** 4. Safety + prevention: family photo with trust badges (ad style) next to the safety points and prevention tips */
export const SafetySection: React.FC<{
  safety: string[];
  prevention: string[];
  related?: GuideLink[];
}> = ({ safety, prevention, related }) => {
  const hours = awayTime(safety);
  return (
    <SectionContainer className="guide-safety-section">
      <div className="safety-v3">
        <figure className="safety-v3__visual">
          <img src={SAFETY_PHOTO.src} alt={SAFETY_PHOTO.alt} width={1080} height={1350} loading="lazy" decoding="async" />
          <span className="safety-v3__badge safety-v3__badge--top">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.3C1 8.2 3.2 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.8 0 6 3.7 4.5 7.2C19.5 16.4 12 21 12 21z" /></svg>
            100% satisfaction guarantee
          </span>
          <figcaption className="safety-v3__card">
            <span className="safety-v3__card-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>
            </span>
            <span>
              <strong>Safe for kids &amp; pets</strong>
              <small>{hours ? `Back in the room in ${hours} hours. We tell you exactly when.` : 'We tell you exactly when it is safe to go back in.'}</small>
            </span>
          </figcaption>
        </figure>
        <div className="safety-v3__content">
          <p className="theme-split__eyebrow">Safety &amp; Prevention</p>
          <h2 className="theme-split__title">
            <span className="theme-heading-accent">Safe for Your Family,</span> Hard for Pests
          </h2>
          <ul className="safety-v3__list">
            {safety.map((s) => (
              <li key={s}>
                <SafetyIcon text={s} />
                <span>{s}</span>
              </li>
            ))}
          </ul>
          <ul className="safety-v3__chips" aria-label="Our standards">
            <li>Dubai Municipality approved</li>
            <li>No fogging indoors</li>
            <li>Child &amp; pet advice</li>
          </ul>
          <h3 className="safety-v3__h3">How to Keep Them Out</h3>
          <ol className="safety-v3__tips">
            {prevention.map((t, i) => (
              <li key={t}>
                <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                {t}
              </li>
            ))}
          </ol>
        </div>
      </div>
      {related?.length ? <RelatedLinks title="Related Services" links={related} /> : null}
    </SectionContainer>
  );
};
