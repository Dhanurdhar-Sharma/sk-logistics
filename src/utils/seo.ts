import { COMPANY } from '@/data/company';
import { withBase } from '@/utils/paths';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article' | 'product';
  ogImage?: string;
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}

export function resolveAbsoluteUrl(site: URL | undefined, path: string): string {
  const origin = site ? site.origin : 'https://example.github.io';
  const rel = withBase(path);
  return new URL(rel, origin).toString();
}

export function buildOrganizationSchema(site: URL | undefined) {
  const homeUrl = resolveAbsoluteUrl(site, '/');
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY.name,
    url: homeUrl,
    email: COMPANY.contact.email,
    telephone: COMPANY.contact.phoneDisplay.replace(' (Placeholder)', ''),
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${COMPANY.address.line1}, ${COMPANY.address.line2}`,
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.state,
      ...(COMPANY.address.pincode ? { postalCode: COMPANY.address.pincode } : {}),
      addressCountry: 'IN',
    },
  };
}

export function buildLocalBusinessSchema(site: URL | undefined) {
  const homeUrl = resolveAbsoluteUrl(site, '/');
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: COMPANY.name,
    description: COMPANY.tagline,
    url: homeUrl,
    telephone: COMPANY.contact.phoneDisplay.replace(' (Placeholder)', ''),
    email: COMPANY.contact.email,
    areaServed: 'IN',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${COMPANY.address.line1}, ${COMPANY.address.line2}`,
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.state,
      ...(COMPANY.address.pincode ? { postalCode: COMPANY.address.pincode } : {}),
      addressCountry: 'IN',
    },
  };
}

export function buildBreadcrumbSchema(site: URL | undefined, items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: resolveAbsoluteUrl(site, item.href) } : {}),
    })),
  };
}

export function buildServiceSchema(
  site: URL | undefined,
  service: { name: string; description: string; slug: string; areaServed?: string[] }
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: resolveAbsoluteUrl(site, `/services/${service.slug}`),
    provider: {
      '@type': 'Organization',
      name: COMPANY.name,
    },
    areaServed: (service.areaServed || ['India']).map((area) => ({
      '@type': 'Place',
      name: area,
    })),
  };
}

export function buildArticleSchema(
  site: URL | undefined,
  article: {
    title: string;
    description: string;
    slug: string;
    publishedDate: string;
    author: string;
    imageUrl?: string;
  }
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.publishedDate,
    dateModified: article.publishedDate,
    author: {
      '@type': 'Organization',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: COMPANY.name,
    },
    mainEntityOfPage: resolveAbsoluteUrl(site, `/blog/${article.slug}`),
    ...(article.imageUrl ? { image: article.imageUrl } : {}),
  };
}
