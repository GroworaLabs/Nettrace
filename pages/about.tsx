/* ────────────────────────────────────────────
   NetTrace — pages/about.tsx
   ──────────────────────────────────────────── */

import SeoHead from '../components/ui/SeoHead';
import Breadcrumb from '../components/ui/Breadcrumb';
import { getPageBySlug } from '../lib/registry';

const page = getPageBySlug('about')!;

export default function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
  ];

  return (
    <>
      <SeoHead
        title={page.seoTitle}
        description={page.seoDescription}
        path={page.path}
        jsonLdType={page.jsonLdType}
        breadcrumbs={breadcrumbs}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />

        <div className="tool-page">
          <section className="hero animate-in">
            <h1>{page.seoH1}</h1>
          </section>

          <div className="about-content animate-in animate-in-delay-1">
            <p>
              NetTrace is a collection of free, fast, and privacy-respecting network intelligence 
              tools. We built it because we were tired of bloated IP-lookup sites filled with ads, 
              pop-ups, and dark patterns. NetTrace focuses on speed, clarity, and respect for your 
              data.
            </p>

            <h2>Our Tools</h2>
            <p>
              <strong>IP Lookup</strong> — Instantly see your public IP address along with 
              geolocation data, ISP, timezone, and coordinates. No signup, no tracking.
            </p>
            <p>
              <strong>DNS Lookup</strong> — Query A, AAAA, MX, CNAME, NS, TXT, and SOA records 
              for any domain using Cloudflare's fast DNS-over-HTTPS resolver.
            </p>
            <p>
              <strong>HTTP Headers</strong> — View every HTTP request header your browser sends. 
              Useful for developers, security researchers, and anyone curious about their browser 
              fingerprint.
            </p>
            <p>
              <strong>Speed Test</strong> — Measure your internet download speed, upload speed, 
              and latency using Cloudflare's global edge network for accurate results.
            </p>
            <p>
              <strong>WHOIS Lookup</strong> — Check domain registration details via RDAP, the 
              modern successor to the legacy WHOIS protocol.
            </p>

            <h2>Privacy</h2>
            <p>
              NetTrace does not store your IP address, query history, or any personal data on our 
              servers. We use minimal analytics to understand traffic patterns and improve the 
              tools. We do not sell data to third parties.
            </p>

            <h2>Technology</h2>
            <p>
              NetTrace is built with Next.js and deployed on Vercel's edge network for global 
              low-latency access. DNS queries use Cloudflare DNS-over-HTTPS (1.1.1.1), speed 
              tests leverage Cloudflare's speed testing infrastructure, and WHOIS queries use the 
              RDAP protocol for structured, reliable results.
            </p>

            <h2>Contact</h2>
            <p>
              Have a suggestion, found a bug, or want to add a tool? Reach out at{' '}
              <a
                href="mailto:hello@nettrace.io"
                style={{ color: 'var(--accent)', textDecoration: 'underline' }}
              >
                hello@nettrace.io
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
