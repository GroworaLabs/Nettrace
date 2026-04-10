/* ────────────────────────────────────────────
   NetTrace — pages/headers.tsx
   HTTP request header viewer
   ──────────────────────────────────────────── */

import { useState, useEffect } from 'react';
import SeoHead from '../components/ui/SeoHead';
import Breadcrumb from '../components/ui/Breadcrumb';
import FAQ from '../components/ui/FAQ';
import AdSlot from '../components/ui/AdSlot';
import { getPageBySlug, headersFAQ } from '../lib/registry';
import type { HeaderInfo } from '../lib/types';
import type { GetServerSideProps } from 'next';

const page = getPageBySlug('headers')!;

interface HeadersPageProps {
  headers: HeaderInfo[];
}

export const getServerSideProps: GetServerSideProps<HeadersPageProps> = async ({ req }) => {
  const skip = new Set(['connection', 'keep-alive', 'transfer-encoding']);

  const headers: HeaderInfo[] = Object.entries(req.headers)
    .filter(([name]) => !skip.has(name.toLowerCase()))
    .map(([name, value]) => ({
      name,
      value: Array.isArray(value) ? value.join(', ') : value || '',
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return { props: { headers } };
};

export default function HeadersPage({ headers }: HeadersPageProps) {
  const [filter, setFilter] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const filtered = headers.filter(
    (h) =>
      h.name.toLowerCase().includes(filter.toLowerCase()) ||
      h.value.toLowerCase().includes(filter.toLowerCase())
  );

  const copyValue = (value: string, index: number) => {
    navigator.clipboard.writeText(value);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'HTTP Headers', href: '/headers' },
  ];

  return (
    <>
      <SeoHead
        title={page.seoTitle}
        description={page.seoDescription}
        path={page.path}
        jsonLdType={page.jsonLdType}
        breadcrumbs={breadcrumbs}
        faq={headersFAQ}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />

        <div className="tool-page">
          <section className="hero animate-in">
            <h1>{page.seoH1}</h1>
            <p className="hero-sub">
              Below are the HTTP headers your browser sent with this page request.
            </p>
          </section>

          <div className="tool-input-group animate-in animate-in-delay-1">
            <input
              type="text"
              className="tool-input"
              placeholder="Filter headers..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label="Filter headers"
            />
          </div>

          <div className="headers-table-wrap animate-in animate-in-delay-2">
            <table className="results-table">
              <thead>
                <tr>
                  <th style={{ width: '30%' }}>Header Name</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={2} style={{ textAlign: 'center', color: 'var(--ink-4)' }}>
                      No headers match your filter
                    </td>
                  </tr>
                ) : (
                  filtered.map((h, i) => (
                    <tr
                      key={h.name}
                      onClick={() => copyValue(h.value, i)}
                      style={{ cursor: 'pointer' }}
                      title="Click to copy value"
                    >
                      <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontWeight: 500 }}>
                        {h.name}
                      </td>
                      <td>
                        {h.value}
                        {copiedIndex === i && (
                          <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--green)' }}>
                            Copied
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <p style={{ fontSize: 12, color: 'var(--ink-4)', marginTop: 12, textAlign: 'center' }}>
            Showing {filtered.length} of {headers.length} headers &middot; Click any row to copy
          </p>

          <AdSlot slot="headers-mid" />

          <section className="content-section">
            <h2>Understanding HTTP Request Headers</h2>
            <p>
              Every time your browser requests a web page, it sends along a set of HTTP headers.
              These headers contain metadata about your browser, accepted content types, encoding
              preferences, cookies, and more. Servers use this information to tailor their response.
            </p>
            <p>
              Security-sensitive headers like <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent)' }}>Cookie</code>,{' '}
              <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent)' }}>Authorization</code>, and{' '}
              <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent)' }}>Referer</code> can reveal
              browsing habits and authentication tokens. Understanding what your browser exposes
              helps you make informed decisions about your online privacy.
            </p>
          </section>

          <FAQ items={headersFAQ} />
        </div>
      </div>
    </>
  );
}
