import { BUSINESS_CONFIG } from '../config/business';

export function buildCanonicalUrl(path = '/') {
  const base = BUSINESS_CONFIG.siteUrl.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export function getLocalBusinessJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BUSINESS_CONFIG.brandName,
    description:
      'Professional residential, commercial, industrial, and healthcare deep cleaning services.',
    url: BUSINESS_CONFIG.siteUrl,
    slogan: BUSINESS_CONFIG.tagline,
    image: `${BUSINESS_CONFIG.siteUrl}/images/hero-cleaning.webp`,
  };

  if (BUSINESS_CONFIG.contact.isPhoneConfirmed) {
    data.telephone = BUSINESS_CONFIG.contact.phoneDisplay;
  }
  if (BUSINESS_CONFIG.contact.isEmailConfirmed) {
    data.email = BUSINESS_CONFIG.contact.email;
  }
  if (BUSINESS_CONFIG.contact.isAddressConfirmed) {
    data.address = {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_CONFIG.contact.address,
    };
  }

  return data;
}

export function getBreadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: buildCanonicalUrl(item.to),
    })),
  };
}

export function getServiceJsonLd(service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.shortDescription,
    serviceType: service.categoryLabel,
    provider: {
      '@type': 'Organization',
      name: BUSINESS_CONFIG.brandName,
      url: BUSINESS_CONFIG.siteUrl,
    },
    url: buildCanonicalUrl(`/services/${service.category}/${service.slug}`),
  };
}

export function getBlogPostingJsonLd(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: buildCanonicalUrl(post.image),
    datePublished: post.isoDate,
    publisher: {
      '@type': 'Organization',
      name: BUSINESS_CONFIG.brandName,
    },
    mainEntityOfPage: buildCanonicalUrl(`/blog/${post.slug}`),
  };
}
