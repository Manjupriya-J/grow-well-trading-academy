// ─── SEO Component ──────────────────────────────────────────────────────────
import { Helmet } from 'react-helmet-async';

/**
 * SEO component for managing page metadata
 * @param {string} title - Page title
 * @param {string} description - Meta description
 * @param {string} url - Canonical URL
 * @param {string} image - OG image URL
 */
const SEO = ({
  title = 'Grow Well Trading Academy | Expert Stock Market Education',
  description = 'Master the art of trading with India\'s premium trading academy. Learn buying & selling strategies from expert mentors. Join 1500+ successful traders.',
  url = 'https://growwelltradingacademy.com',
  image = 'https://growwelltradingacademy.com/og-image.jpg',
}) => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Grow Well Trading Academy',
    description,
    url,
    telephone: '+91-9876543210',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IN',
    },
    offers: {
      '@type': 'Offer',
      description: 'Professional Stock Market Trading Courses',
    },
  };

  return (
    <Helmet>
      {/* Primary Meta */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="theme-color" content="#0D0D0D" />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="Grow Well Trading Academy" />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>

      {/* Robots */}
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
    </Helmet>
  );
};

export default SEO;