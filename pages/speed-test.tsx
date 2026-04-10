/* ────────────────────────────────────────────
   NetTrace — pages/speed-test.tsx
   Browser-based speed test
   ──────────────────────────────────────────── */

import { useState, useCallback, useRef } from 'react';
import SeoHead from '../components/ui/SeoHead';
import Breadcrumb from '../components/ui/Breadcrumb';
import FAQ from '../components/ui/FAQ';
import AdSlot from '../components/ui/AdSlot';
import { getPageBySlug, speedFAQ } from '../lib/registry';

const page = getPageBySlug('speed-test')!;

type Phase = 'idle' | 'latency' | 'download' | 'upload' | 'done';

export default function SpeedTestPage() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [progress, setProgress] = useState(0);
  const [latency, setLatency] = useState(0);
  const [download, setDownload] = useState(0);
  const [upload, setUpload] = useState(0);
  const abortRef = useRef<AbortController | null>(null);

  const runTest = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setPhase('latency');
    setProgress(0);
    setLatency(0);
    setDownload(0);
    setUpload(0);

    try {
      // ── Latency ──
      const pings: number[] = [];
      for (let i = 0; i < 5; i++) {
        const t0 = performance.now();
        await fetch(`https://cloudflare-dns.com/dns-query?name=example.com&type=A&_=${Date.now()}`, {
          signal: controller.signal,
          headers: { Accept: 'application/dns-json' },
          cache: 'no-store',
        });
        pings.push(performance.now() - t0);
        setProgress(((i + 1) / 5) * 15);
      }
      const avgLatency = Math.round(pings.reduce((a, b) => a + b, 0) / pings.length);
      setLatency(avgLatency);

      // ── Download ──
      setPhase('download');
      const dlStart = performance.now();
      let totalBytes = 0;
      const dlDuration = 6000;

      while (performance.now() - dlStart < dlDuration) {
        if (controller.signal.aborted) return;
        const res = await fetch(
          `https://speed.cloudflare.com/__down?bytes=${1024 * 1024}&_=${Date.now()}`,
          { signal: controller.signal, cache: 'no-store' }
        );
        const blob = await res.blob();
        totalBytes += blob.size;
        const elapsed = performance.now() - dlStart;
        const currentMbps = (totalBytes * 8) / (elapsed / 1000) / 1_000_000;
        setDownload(Math.round(currentMbps * 10) / 10);
        setProgress(15 + Math.min((elapsed / dlDuration) * 45, 45));
      }

      // ── Upload ──
      setPhase('upload');
      const ulStart = performance.now();
      let ulBytes = 0;
      const ulDuration = 6000;
      const payload = new Uint8Array(256 * 1024);

      while (performance.now() - ulStart < ulDuration) {
        if (controller.signal.aborted) return;
        await fetch(`https://speed.cloudflare.com/__up`, {
          method: 'POST',
          body: payload,
          signal: controller.signal,
          cache: 'no-store',
        });
        ulBytes += payload.byteLength;
        const elapsed = performance.now() - ulStart;
        const currentMbps = (ulBytes * 8) / (elapsed / 1000) / 1_000_000;
        setUpload(Math.round(currentMbps * 10) / 10);
        setProgress(60 + Math.min((elapsed / ulDuration) * 40, 40));
      }

      setPhase('done');
      setProgress(100);
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        setPhase('done');
      }
    }
  }, []);

  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Speed Test', href: '/speed-test' },
  ];

  const phaseLabel =
    phase === 'latency'
      ? 'Measuring latency...'
      : phase === 'download'
        ? 'Testing download speed...'
        : phase === 'upload'
          ? 'Testing upload speed...'
          : phase === 'done'
            ? 'Test complete'
            : '';

  return (
    <>
      <SeoHead
        title={page.seoTitle}
        description={page.seoDescription}
        path={page.path}
        jsonLdType={page.jsonLdType}
        breadcrumbs={breadcrumbs}
        faq={speedFAQ}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />

        <div className="tool-page">
          <section className="hero animate-in">
            <h1>{page.seoH1}</h1>
            <p className="hero-sub">
              Test your download speed, upload speed, and latency using Cloudflare's global network.
            </p>
          </section>

          <div style={{ textAlign: 'center', marginBottom: 32 }} className="animate-in animate-in-delay-1">
            <button
              className="tool-btn"
              onClick={runTest}
              disabled={phase !== 'idle' && phase !== 'done'}
              style={{ padding: '0 40px', height: 52, fontSize: 16 }}
            >
              {phase === 'idle' ? 'Start Speed Test' : phase === 'done' ? 'Run Again' : phaseLabel}
            </button>
          </div>

          {phase !== 'idle' && (
            <>
              <div className="speed-progress animate-in">
                <div className="speed-progress-bar" style={{ width: `${progress}%` }} />
              </div>

              <div className="speed-gauge animate-in">
                <div className="speed-gauge-item">
                  <div className="speed-gauge-value">{download || '—'}</div>
                  <div className="speed-gauge-unit">Mbps</div>
                  <div className="speed-gauge-label">Download</div>
                </div>
                <div className="speed-gauge-item">
                  <div className="speed-gauge-value">{upload || '—'}</div>
                  <div className="speed-gauge-unit">Mbps</div>
                  <div className="speed-gauge-label">Upload</div>
                </div>
                <div className="speed-gauge-item">
                  <div className="speed-gauge-value">{latency || '—'}</div>
                  <div className="speed-gauge-unit">ms</div>
                  <div className="speed-gauge-label">Latency</div>
                </div>
              </div>
            </>
          )}

          <AdSlot slot="speed-mid" />

          <section className="content-section">
            <h2>How the Speed Test Works</h2>
            <p>
              This speed test connects to Cloudflare's edge servers — part of a global network 
              with data centers in over 310 cities. It first measures latency by timing DNS 
              queries, then downloads and uploads sample data to calculate your throughput in 
              megabits per second.
            </p>
            <p>
              For the most accurate results, close other tabs and applications that use bandwidth, 
              connect via ethernet instead of Wi-Fi, and run the test multiple times at different 
              hours to see your average performance.
            </p>
          </section>

          <FAQ items={speedFAQ} />
        </div>
      </div>
    </>
  );
}
