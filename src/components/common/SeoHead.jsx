import { Helmet } from 'react-helmet-async';
import { BUSINESS_CONFIG } from '../../config/business';
import { buildCanonicalUrl } from '../../utils/seo';

export default function SeoHead({
  title,
  description,
  path = '/',
  image = '/images/hero-cleaning.webp',
  type = 'website',
  jsonLd = null,
}) {
  const fullTitle = title
    ? `${title} | ${BUSINESS_CONFIG.brandName}`
    : `${BUSINESS_CONFIG.brandName} | ${BUSINESS_CONFIG.tagline}`;
  const canonicalUrl = buildCanonicalUrl(path);
  const fullImage = image.startsWith('http') ? image : buildCanonicalUrl(image);

  const jsonLdArray = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:site_name" content={BUSINESS_CONFIG.brandName} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImage} />

      {jsonLdArray.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
