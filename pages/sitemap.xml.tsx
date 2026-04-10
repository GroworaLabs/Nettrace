/* ────────────────────────────────────────────
   NetTrace — pages/sitemap.xml.tsx
   Auto-generated sitemap from registry
   ──────────────────────────────────────────── */

import type { GetServerSideProps } from 'next';
import { pages, siteConfig } from '../lib/registry';

function SitemapPage() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const today = new Date().toISOString().split('T')[0];

  const urls = pages
    .map(
      (page) => `
  <url>
    <loc>${siteConfig.baseUrl}${page.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority.toFixed(1)}</priority>
  </url>`
    )
    .join('');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml');
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate');
  res.write(sitemap);
  res.end();

  return { props: {} };
};

export default SitemapPage;
