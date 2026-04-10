/* ────────────────────────────────────────────
   NetTrace — components/ui/SeoHead.tsx
   Reusable SEO <Head> block
   ──────────────────────────────────────────── */

import Head from 'next/head';
import { siteConfig } from '../../lib/registry';
import type { BreadcrumbItem, FAQItem } from '../../lib/types';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  jsonLdType?: 'WebApplication' | 'WebPage' | 'Article';
  breadcrumbs?: BreadcrumbItem[];
  faq?: FAQItem[];
}

export default function SeoHead({
  title,
  description,
  path,
  jsonLdType = 'WebPage',
  breadcrumbs,
  faq,
}: SeoHeadProps) {
  const url = `${siteConfig.baseUrl}${path}`;
  const ogImage = `${siteConfig.baseUrl}${siteConfig.ogImage}`;

  const mainLd = {
    '@context': 'https://schema.org',
    '@type': jsonLdType,
    name: title,
    url,
    description,
    ...(jsonLdType === 'WebApplication'
      ? {
          applicationCategory: 'UtilityApplication',
          operatingSystem: 'All',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        }
      : {}),
  };

  const breadcrumbLd = breadcrumbs
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          item: `${siteConfig.baseUrl}${item.href}`,
        })),
      }
    : null;

  const faqLd =
    faq && faq.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faq.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        }
      : null;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* OG */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:locale" content={siteConfig.locale} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mainLd) }}
      />
      {breadcrumbLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
        />
      )}
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}
    </Head>
  );
}
