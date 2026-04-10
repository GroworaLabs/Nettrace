/* ────────────────────────────────────────────
   NetTrace — pages/dns-lookup.tsx
   DNS record lookup tool
   ──────────────────────────────────────────── */

import { useState, FormEvent } from 'react';
import SeoHead from '../components/ui/SeoHead';
import Breadcrumb from '../components/ui/Breadcrumb';
import FAQ from '../components/ui/FAQ';
import AdSlot from '../components/ui/AdSlot';
import { getPageBySlug, dnsFAQ } from '../lib/registry';
import type { DNSRecord } from '../lib/types';

const page = getPageBySlug('dns-lookup')!;

const RECORD_TYPES = ['A', 'AAAA', 'MX', 'CNAME', 'NS', 'TXT', 'SOA'] as const;

interface DNSResult {
  type: string;
  records: DNSRecord[];
}

export default function DNSLookupPage() {
  const [domain, setDomain] = useState('');
  const [selectedType, setSelectedType] = useState<string>('A');
  const [results, setResults] = useState<DNSResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!domain.trim()) return;

    setLoading(true);
    setError('');
    setResults([]);

    try {
      const cleanDomain = domain.trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '');

      // Using DNS-over-HTTPS (Cloudflare)
      const types = selectedType === 'ALL' ? RECORD_TYPES : [selectedType];
      const fetches = types.map(async (type) => {
        const res = await fetch(
          `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(cleanDomain)}&type=${type}`,
          { headers: { Accept: 'application/dns-json' } }
        );
        const data = await res.json();
        const records: DNSRecord[] = (data.Answer || []).map((a: { type: number; data: string; TTL: number }) => ({
          type,
          value: a.data,
          ttl: a.TTL,
        }));
        return { type, records };
      });

      const allResults = await Promise.all(fetches);
      const withRecords = allResults.filter((r) => r.records.length > 0);

      if (withRecords.length === 0) {
        setError(`No ${selectedType} records found for ${cleanDomain}`);
      } else {
        setResults(withRecords);
      }
    } catch {
      setError('Lookup failed. Please check the domain and try again.');
    } finally {
      setLoading(false);
    }
  };

  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'DNS Lookup', href: '/dns-lookup' },
  ];

  return (
    <>
      <SeoHead
        title={page.seoTitle}
        description={page.seoDescription}
        path={page.path}
        jsonLdType={page.jsonLdType}
        breadcrumbs={breadcrumbs}
        faq={dnsFAQ}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />

        <div className="tool-page">
          <section className="hero animate-in">
            <h1>{page.seoH1}</h1>
            <p className="hero-sub">
              Enter a domain to query its DNS records in real time using Cloudflare DNS.
            </p>
          </section>

          <form onSubmit={handleSubmit} className="animate-in animate-in-delay-1">
            <div className="tool-input-group">
              <input
                type="text"
                className="tool-input"
                placeholder="example.com"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                aria-label="Domain name"
              />
              <select
                className="tool-input"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                aria-label="Record type"
                style={{ flex: '0 0 100px' }}
              >
                <option value="ALL">ALL</option>
                {RECORD_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <button type="submit" className="tool-btn" disabled={loading}>
                {loading ? 'Looking up...' : 'Lookup'}
              </button>
            </div>
          </form>

          {error && (
            <p className="animate-in" style={{ color: 'var(--red)', fontSize: 14, textAlign: 'center', marginBottom: 24 }}>
              {error}
            </p>
          )}

          {results.map((group) => (
            <div key={group.type} className="animate-in" style={{ marginBottom: 24 }}>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-2)', marginBottom: 10 }}>
                {group.type} Records
              </h3>
              <div className="headers-table-wrap">
                <table className="results-table">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Value</th>
                      <th>TTL</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.records.map((rec, i) => (
                      <tr key={i}>
                        <td><span className="badge badge-green">{rec.type}</span></td>
                        <td>{rec.value}</td>
                        <td>{rec.ttl !== undefined ? `${rec.ttl}s` : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          <AdSlot slot="dns-mid" />

          <section className="content-section">
            <h2>How DNS Lookup Works</h2>
            <p>
              The Domain Name System (DNS) translates human-friendly domain names into IP addresses 
              that computers use to communicate. When you type a URL in your browser, a DNS query is 
              sent to a resolver that looks up the corresponding records. This tool queries Cloudflare's 
              public DNS resolver (1.1.1.1) to fetch records directly.
            </p>
            <p>
              Different record types serve different purposes: A records point to IPv4 addresses, 
              AAAA records to IPv6, MX records define mail servers, CNAME records create aliases, 
              and TXT records hold verification and policy data like SPF and DKIM.
            </p>
          </section>

          <FAQ items={dnsFAQ} />
        </div>
      </div>
    </>
  );
}
