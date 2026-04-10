/* ────────────────────────────────────────────
   NetTrace — pages/whois.tsx
   WHOIS domain lookup (via RDAP)
   ──────────────────────────────────────────── */

import { useState, FormEvent } from 'react';
import SeoHead from '../components/ui/SeoHead';
import Breadcrumb from '../components/ui/Breadcrumb';
import FAQ from '../components/ui/FAQ';
import AdSlot from '../components/ui/AdSlot';
import { getPageBySlug, whoisFAQ } from '../lib/registry';

const page = getPageBySlug('whois')!;

interface WhoisResult {
  domain: string;
  registrar: string;
  created: string;
  expires: string;
  updated: string;
  status: string[];
  nameservers: string[];
  raw?: string;
}

export default function WhoisPage() {
  const [domain, setDomain] = useState('');
  const [result, setResult] = useState<WhoisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!domain.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const cleanDomain = domain.trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '').toLowerCase();

      // Using RDAP (Registration Data Access Protocol) — the successor to WHOIS
      const res = await fetch(`https://rdap.org/domain/${encodeURIComponent(cleanDomain)}`);

      if (!res.ok) {
        throw new Error(`RDAP returned ${res.status}`);
      }

      const data = await res.json();

      const nameservers = (data.nameservers || [])
        .map((ns: { ldhName?: string }) => ns.ldhName)
        .filter(Boolean);

      const events = data.events || [];
      const findEvent = (action: string) => {
        const ev = events.find((e: { eventAction: string }) => e.eventAction === action);
        return ev?.eventDate ? new Date(ev.eventDate).toLocaleDateString('en-US', {
          year: 'numeric', month: 'long', day: 'numeric',
        }) : '—';
      };

      const registrarEntity = (data.entities || []).find((e: { roles?: string[] }) =>
        e.roles?.includes('registrar')
      );
      const registrar = registrarEntity?.vcardArray?.[1]?.find(
        (v: string[]) => v[0] === 'fn'
      )?.[3] || registrarEntity?.publicIds?.[0]?.identifier || '—';

      setResult({
        domain: data.ldhName || cleanDomain,
        registrar: typeof registrar === 'string' ? registrar : '—',
        created: findEvent('registration'),
        expires: findEvent('expiration'),
        updated: findEvent('last changed'),
        status: data.status || [],
        nameservers,
      });
    } catch {
      setError('WHOIS lookup failed. The domain may not exist or RDAP data is unavailable for this TLD.');
    } finally {
      setLoading(false);
    }
  };

  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'WHOIS Lookup', href: '/whois' },
  ];

  return (
    <>
      <SeoHead
        title={page.seoTitle}
        description={page.seoDescription}
        path={page.path}
        jsonLdType={page.jsonLdType}
        breadcrumbs={breadcrumbs}
        faq={whoisFAQ}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />

        <div className="tool-page">
          <section className="hero animate-in">
            <h1>{page.seoH1}</h1>
            <p className="hero-sub">
              Enter a domain to view its registration details via RDAP.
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
              <button type="submit" className="tool-btn" disabled={loading}>
                {loading ? 'Looking up...' : 'WHOIS Lookup'}
              </button>
            </div>
          </form>

          {error && (
            <p className="animate-in" style={{ color: 'var(--red)', fontSize: 14, textAlign: 'center', marginBottom: 24 }}>
              {error}
            </p>
          )}

          {result && (
            <div className="animate-in" style={{ marginBottom: 32 }}>
              <div className="headers-table-wrap">
                <table className="results-table">
                  <tbody>
                    <tr>
                      <td style={{ color: 'var(--ink-3)', width: '35%' }}>Domain</td>
                      <td style={{ fontWeight: 600 }}>{result.domain}</td>
                    </tr>
                    <tr>
                      <td style={{ color: 'var(--ink-3)' }}>Registrar</td>
                      <td>{result.registrar}</td>
                    </tr>
                    <tr>
                      <td style={{ color: 'var(--ink-3)' }}>Created</td>
                      <td>{result.created}</td>
                    </tr>
                    <tr>
                      <td style={{ color: 'var(--ink-3)' }}>Expires</td>
                      <td>{result.expires}</td>
                    </tr>
                    <tr>
                      <td style={{ color: 'var(--ink-3)' }}>Last Updated</td>
                      <td>{result.updated}</td>
                    </tr>
                    <tr>
                      <td style={{ color: 'var(--ink-3)' }}>Status</td>
                      <td>
                        {result.status.length > 0
                          ? result.status.map((s) => (
                              <span key={s} className="badge badge-green" style={{ marginRight: 6, marginBottom: 4, display: 'inline-block' }}>
                                {s.replace(/ /g, '')}
                              </span>
                            ))
                          : '—'}
                      </td>
                    </tr>
                    <tr>
                      <td style={{ color: 'var(--ink-3)' }}>Name Servers</td>
                      <td>
                        {result.nameservers.length > 0
                          ? result.nameservers.map((ns) => (
                              <div key={ns} style={{ marginBottom: 2 }}>{ns}</div>
                            ))
                          : '—'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <AdSlot slot="whois-mid" />

          <section className="content-section">
            <h2>What Is WHOIS?</h2>
            <p>
              WHOIS is a query-and-response protocol used to look up information about registered 
              domain names. It can reveal the registrar, registration and expiration dates, name 
              servers, and sometimes contact details of the domain owner.
            </p>
            <p>
              This tool uses RDAP (Registration Data Access Protocol), the modern replacement 
              for the legacy WHOIS protocol. RDAP provides structured data in JSON format and 
              supports internationalized domain names and better access control.
            </p>
          </section>

          <FAQ items={whoisFAQ} />
        </div>
      </div>
    </>
  );
}
