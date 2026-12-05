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
import JobVideo, { type JobVideoSrc } from '../ui/JobVideo';
import type { GuideLink, SignPhoto } from '../../config/guideTypes';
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
  video?: JobVideoSrc;
}> = ({ eyebrow, title, answer, body, photo, video }) => (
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
    media={video ? <JobVideo video={video} /> : <ImagePlaceholder photo={photo} fallbackIndex={0} />}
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

/** Editorial photo plate of the signs: one lead photo + a strip of the rest (2 to 4), joined as one block with small
 *  numbers (like a printed field guide). No shadows, pills or hover effects. */
function SignsCollage({ photos }: { photos: SignPhoto[] }) {
  const n = (i: number) => String(i + 1).padStart(2, '0');
  return (
    <figure className="signs-plate">
      <ul className="signs-plate__grid" style={{ '--strip': photos.length - 1 } as React.CSSProperties}>
        {photos.map((p, i) => (
          <li key={p.src} className="signs-plate__cell">
            <img src={p.src} alt={p.alt} width={1200} height={900} loading="lazy" />
            <span className="signs-plate__num" aria-hidden="true">{n(i)}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** 3. Signs (or "who it's for"): reversed split, checklist + photo (or a photo plate when 3 to 5 signs have a photo; a smell or sound has none) */
export const SignsSection: React.FC<{
  eyebrow: string;
  title: string;
  items: string[];
  photo: PhotoBrief;
  signPhotos?: SignPhoto[];
}> = ({ eyebrow, title, items, photo, signPhotos }) => (
  <SplitSection
    className="guide-signs-section"
    reversed
    eyebrow={eyebrow}
    title={title}
    body={<CheckmarkList items={items} />}
    cta={<WhatsAppCta label="Not sure? Send Us a Photo:" />}
    media={
      signPhotos && signPhotos.length >= 3 && signPhotos.length <= 5 ? <SignsCollage photos={signPhotos} /> : <ImagePlaceholder photo={photo} fallbackIndex={1} />
    }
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
    <ul className={links.length % 3 === 0 ? 'related-links__list--3' : undefined}>
      {relatedCards(links).map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="related-card">
            {l.img ? (
              <span className="related-card__pic" aria-hidden="true">
                <img src={l.img} alt="" width={150} height={150} loading="lazy" decoding="async" />
              </span>
            ) : null}
            <span className="related-card__text">
              <strong>{l.label}</strong>
              {l.price ? <small>{l.price}</small> : null}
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

/* Short label per safety point, picked from its wording (shown as the bold left column of each row) */
const SAFETY_LABELS: { match: RegExp; label: string }[] = [
  { match: /fogging|smoke|phosphide|banned|no poison|no glue|not harmed|never block/i, label: 'Never used' },
  { match: /approved|licen|label|data sheets|municipality/i, label: 'Approved only' },
  { match: /hours?\b|same (day|night)|aired|until (dry|surfaces)/i, label: 'Time away' },
  { match: /mask|gloves|protective|tongs/i, label: 'Protection' },
  { match: /child|pets?\b|kids|fish|neighbours/i, label: 'Kids & pets' },
];
const safetyLabel = (text: string) => SAFETY_LABELS.find((l) => l.match.test(text))?.label ?? 'Our standard';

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

/** 4. Safety + prevention (v4, 5 Dec 2026, editorial): square family photo with the message set on it, safety
 *  points as hairline rows with a short bold label, prevention tips as one numbered row underneath.
 *  No icon tiles, chips, badges or shadows (owner: v3 looked big and generic). */
export const SafetySection: React.FC<{
  safety: string[];
  prevention: string[];
  related?: GuideLink[];
}> = ({ safety, prevention, related }) => {
  const hours = awayTime(safety);
  return (
    <SectionContainer className="guide-safety-section">
      <div className="safety-v4">
        <figure className="safety-v4__visual">
          <img src={SAFETY_PHOTO.src} alt={SAFETY_PHOTO.alt} width={1080} height={1350} loading="lazy" decoding="async" />
          <figcaption className="safety-v4__caption">
            <span className="safety-v4__kicker">Safe for kids &amp; pets</span>
            <span className="safety-v4__line">
              {hours ? `Back in the room in ${hours} hours. We tell you exactly when.` : 'We tell you exactly when it is safe to go back in.'}
            </span>
          </figcaption>
        </figure>
        <div className="safety-v4__content">
          <p className="theme-split__eyebrow">Safety &amp; Prevention</p>
          <h2 className="theme-split__title">
            <span className="theme-heading-accent">Safe for Your Family,</span> Hard for Pests
          </h2>
          <dl className="safety-v4__rows">
            {safety.map((s) => (
              <div key={s} className="safety-v4__row">
                <dt>{safetyLabel(s)}</dt>
                <dd>{s}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="safety-v4__tips">
        <h3>How to Keep Them Out</h3>
        <ol>
          {prevention.map((t, i) => (
            <li key={t}>
              <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              {t}
            </li>
          ))}
        </ol>
      </div>
      {related?.length ? <RelatedLinks title="Related Services" links={related} /> : null}
    </SectionContainer>
  );
};
