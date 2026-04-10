/* ────────────────────────────────────────────
   NetTrace — pages/robots.txt.tsx
   ──────────────────────────────────────────── */

import type { GetServerSideProps } from 'next';
import { siteConfig } from '../lib/registry';

function RobotsPage() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const content = `User-agent: *
Allow: /

Sitemap: ${siteConfig.baseUrl}/sitemap.xml
`;

  res.setHeader('Content-Type', 'text/plain');
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate');
  res.write(content);
  res.end();

  return { props: {} };
};

export default RobotsPage;
