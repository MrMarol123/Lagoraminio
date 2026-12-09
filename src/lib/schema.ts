import { site, formatPrice } from '../data/site';
import type { Litter } from '../data/litters';

type JsonLd = Record<string, unknown>;

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

export const organizationSchema = (): JsonLd => ({
  '@type': ['Organization', 'LocalBusiness'],
  '@id': ORG_ID,
  name: site.legalName,
  alternateName: site.brand,
  url: site.url,
  description:
    'Hodowla psów Lagoraminio z siedzibą w Rzgowie pod Łodzią. Lagotto romagnolo i golden retriever, hodowla zarejestrowana w ZKwP (FCI).',
  email: site.email,
  telephone: site.phone,
  priceRange: formatPrice(7000),
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.locality,
    postalCode: site.postalCode,
    addressRegion: site.region,
    addressCountry: site.country,
  },
  areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
  knowsAbout: ['Lagotto romagnolo', 'Golden retriever', 'Hodowla psów rasowych', 'ZKwP', 'FCI'],
  ...(site.sameAs.length > 0 ? { sameAs: site.sameAs } : {}),
});

export const websiteSchema = (): JsonLd => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: site.url,
  name: site.brand,
  inLanguage: 'pl-PL',
  publisher: { '@id': ORG_ID },
});

export const webPageSchema = (options: {
  url: string;
  name: string;
  description: string;
  modified?: string;
}): JsonLd => ({
  '@type': 'WebPage',
  '@id': `${options.url}#webpage`,
  url: options.url,
  name: options.name,
  description: options.description,
  inLanguage: 'pl-PL',
  isPartOf: { '@id': SITE_ID },
  ...(options.modified ? { dateModified: options.modified } : {}),
});

export const breadcrumbSchema = (
  items: Array<{ name: string; url: string }>,
): JsonLd => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const litterProductSchema = (litter: Litter, url: string): JsonLd | null => {
  if (litter.status !== 'urodzony' || !litter.price) return null;

  const total = litter.puppies?.length ?? 0;

  return {
    '@type': 'Product',
    name: `Szczenięta golden retriever — miot ${litter.letter ?? ''} (Lagoraminio)`.trim(),
    description:
      'Szczenięta golden retriever z hodowli Lagoraminio (ZKwP/FCI) w Rzgowie. Rodowód, badania rodziców, umowa kupna-sprzedaży.',
    category: 'Szczenię',
    brand: { '@type': 'Brand', name: site.brand },
    url,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'PLN',
      lowPrice: litter.price,
      highPrice: litter.price,
      offerCount: total,
      availability: 'https://schema.org/InStock',
      seller: { '@id': ORG_ID },
      url,
    },
  };
};

export const faqSchema = (items: Array<{ q: string; a: string }>): JsonLd => ({
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
});

export const graph = (nodes: Array<JsonLd | null>): string =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': nodes.filter((node): node is JsonLd => node !== null),
  });
