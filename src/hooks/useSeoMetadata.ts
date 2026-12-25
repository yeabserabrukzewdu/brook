import { useEffect } from 'react';
import { CONTENT_PACKAGES, SERVICES, SITE } from '../data/portfolioData';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSeoMetadata() {
  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${window.location.pathname}`;
    const heroImageUrl = SITE.hero.posterUrl.startsWith('http')
      ? SITE.hero.posterUrl
      : `${origin}${SITE.hero.posterUrl}`;

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', heroImageUrl);
    upsertMeta('name', 'twitter:image', heroImageUrl);

    const sameAs = [
      SITE.instagram.url,
      SITE.tiktok.url,
      SITE.youtube.url,
    ].filter(Boolean);

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: canonicalUrl,
      name: 'Brook BK – Ethiopian Dancer, Choreographer & Performer',
      description:
        "Explore Brook BK's choreography, live performances, workshops, and TikTok reels. Book the Ethiopian dancer and creator for shows and campaigns.",
      mainEntity: {
        '@type': 'Person',
        name: 'Brook BK',
        url: canonicalUrl,
        image: heroImageUrl,
        jobTitle: 'Dancer, Choreographer & Content Creator',
        description:
          'Ethiopian dancer, choreographer, performer, entertainer and digital content creator available for live performances, choreography, workshops, brand collaborations, and digital content.',
        nationality: 'Ethiopian',
        homeLocation: {
          '@type': 'Country',
          name: 'Ethiopia',
        },
        knowsAbout: [
          'Dance',
          'Choreography',
          'Live Performance',
          'Dance Workshops',
          'Digital Content Creation',
        ],
        ...(sameAs.length > 0 ? { sameAs } : {}),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Performance, Choreography & Content Packages',
          itemListElement: [
            ...CONTENT_PACKAGES.map((pkg) => ({
              '@type': 'Offer',
              price: pkg.price.replace(/,/g, ''),
              priceCurrency: pkg.currency,
              itemOffered: {
                '@type': 'Service',
                name: pkg.name,
                description: pkg.features.join(', '),
              },
            })),
            ...SERVICES.map((service) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: service.title,
                description: service.description,
              },
            })),
          ],
        },
      },
    };

    let script = document.getElementById(
      'brook-bk-jsonld'
    ) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'brook-bk-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }, []);
}
