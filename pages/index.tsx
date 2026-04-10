/* ────────────────────────────────────────────
   NetTrace — pages/index.tsx
   Homepage: "What Is My IP" + tool cards
   ──────────────────────────────────────────── */

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import SeoHead from '../components/ui/SeoHead';
import FAQ from '../components/ui/FAQ';
import AdSlot from '../components/ui/AdSlot';
import { getPageBySlug, homeFAQ, siteConfig } from '../lib/registry';
import type { IPData } from '../lib/types';

const page = getPageBySlug('home')!;

export default function HomePage() {
  const [ip, setIp] = useState<IPData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function fetchIP() {
      try {
        const res = await fetch('https://ipapi.co/json/');
        const data = await res.json();
        setIp({
          ip: data.ip,
          version: data.version === 'IPv6' ? 'IPv6' : 'IPv4',
          city: data.city,
          region: data.region,
          country: data.country_name,
          countryCode: data.country_code,
          zip: data.postal,
          lat: data.latitude,
          lon: data.longitude,
          timezone: data.timezone,
          isp: data.org,
          org: data.org,
          as: data.asn,
        });
      } catch {
        try {
          const res = await fetch('https://api.ipify.org?format=json');
          const data = await res.json();
          setIp({
            ip: data.ip,
            version: data.ip.includes(':') ? 'IPv6' : 'IPv4',
          });
        } catch {
          /* silently fail */
        }
      } finally {
        setLoading(false);
      }
    }
    fetchIP();
  }, []);

  const copyIP = useCallback(() => {
    if (!ip) return;
    navigator.clipboard.writeText(ip.ip);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [ip]);

  const infoItems = ip
    ? [
        { label: 'City', value: ip.city, icon: 'location' },
        { label: 'Region', value: ip.region, icon: 'region' },
        { label: 'Country', value: ip.country, icon: 'country' },
        { label: 'ZIP / Postal', value: ip.zip, icon: 'zip' },
        { label: 'Timezone', value: ip.timezone, icon: 'clock' },
        { label: 'ISP / Org', value: ip.isp, icon: 'isp' },
        { label: 'Latitude', value: ip.lat?.toFixed(4), icon: 'lat' },
        { label: 'Longitude', value: ip.lon?.toFixed(4), icon: 'lon' },
        { label: 'AS Number', value: ip.as, icon: 'as' },
      ].filter((item) => item.value)
    : [];

  const tools = [
    {
      title: 'DNS Lookup',
      desc: 'Query A, AAAA, MX, CNAME, NS, TXT records for any domain.',
      href: '/dns-lookup',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
    },
    {
      title: 'HTTP Headers',
      desc: 'Inspect the request headers your browser sends to every website.',
      href: '/headers',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 6h16M4 10h16M4 14h10M4 18h6" />
        </svg>
      ),
    },
    {
      title: 'Speed Test',
      desc: 'Measure download speed, upload speed, and latency instantly.',
      href: '/speed-test',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      ),
    },
    {
      title: 'WHOIS Lookup',
      desc: 'Find registration details, registrar, and expiry for any domain.',
      href: '/whois',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
      ),
    },
  ];

  return (
    <>
      <SeoHead
        title={page.seoTitle}
        description={page.seoDescription}
        path={page.path}
        jsonLdType={page.jsonLdType}
        faq={homeFAQ}
      />

      <div className="container">
        {/* Hero */}
        <section className="hero animate-in">
          <div className="hero-badge">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <circle cx="6" cy="6" r="3" />
            </svg>
            Free &middot; No Signup
          </div>
          <h1>{page.seoH1}</h1>
          <p className="hero-sub">
            Instantly see your public IP, geolocation, ISP, and network info.
            100% free, private, no account needed.
          </p>
        </section>

        {/* IP Card */}
        <div className="ip-card animate-in animate-in-delay-1">
          <div className="ip-card-label">Your Public IP Address</div>
          {loading ? (
            <div className="skeleton" style={{ height: 44, width: 300, margin: '0 auto' }} />
          ) : ip ? (
            <>
              <div className="ip-card-value">{ip.ip}</div>
              <span className="ip-card-version">{ip.version}</span>
              <br />
              <button className="ip-copy-btn" onClick={copyIP}>
                {copied ? (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Copied
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    Copy IP
                  </>
                )}
              </button>
            </>
          ) : (
            <div className="ip-card-value" style={{ fontSize: 16, color: 'var(--ink-3)' }}>
              Unable to detect IP address
            </div>
          )}
        </div>

        {/* Info Grid */}
        {infoItems.length > 0 && (
          <div className="info-grid animate-in animate-in-delay-2">
            {infoItems.map((item) => (
              <div className="info-item" key={item.label}>
                <div className="info-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    {item.icon === 'location' && <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>}
                    {item.icon === 'region' && <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></>}
                    {item.icon === 'country' && <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10A15 15 0 0 1 12 2z" /></>}
                    {item.icon === 'zip' && <><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" /></>}
                    {item.icon === 'clock' && <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>}
                    {item.icon === 'isp' && <><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><line x1="4" y1="22" x2="4" y2="15" /></>}
                    {(item.icon === 'lat' || item.icon === 'lon') && <><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" /></>}
                    {item.icon === 'as' && <><path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></>}
                  </svg>
                </div>
                <div>
                  <div className="info-item-label">{item.label}</div>
                  <div className="info-item-value">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <AdSlot slot="home-mid" />

        {/* Tool Cards */}
        <section className="tools-section animate-in animate-in-delay-3">
          <h2 className="section-heading">Network Tools</h2>
          <p className="section-sub">Free online utilities for DNS, headers, speed, and domain info.</p>
          <div className="tools-grid">
            {tools.map((tool) => (
              <Link key={tool.href} href={tool.href} className="tool-card">
                <div className="tool-card-icon">{tool.icon}</div>
                <h3>{tool.title}</h3>
                <p>{tool.desc}</p>
                <div className="tool-card-arrow">
                  Use tool
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Content Section for SEO */}
        <section className="content-section animate-in animate-in-delay-4">
          <h2>What Is an IP Address?</h2>
          <p>
            An IP (Internet Protocol) address is a unique identifier assigned to every device 
            connected to the internet. It serves two main purposes: identifying the host or 
            network interface and providing the location of the device in the network. When you 
            visit a website, your IP address is shared with the server so it knows where to send 
            the response.
          </p>
          <p>
            NetTrace detects your public IP address automatically and provides detailed 
            geolocation data including your city, region, country, ISP, timezone, and approximate 
            coordinates. This information is fetched in real time and is not stored on our servers.
          </p>
          <h2>Why Check Your IP Address?</h2>
          <p>
            Knowing your IP address is useful for troubleshooting network issues, configuring 
            remote access, verifying VPN connections, or simply understanding what information 
            websites can see about your connection. Developers and security professionals 
            regularly check their IP to confirm proxy or VPN configurations.
          </p>
        </section>

        <AdSlot slot="home-bottom" />

        {/* FAQ */}
        <FAQ items={homeFAQ} />
      </div>
    </>
  );
}
