/* ────────────────────────────────────────────
   NetTrace — components/ui/Layout.tsx
   Shared Header + Footer wrapper
   ──────────────────────────────────────────── */

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { getNavPages, getFooterPages, siteConfig } from '../../lib/registry';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const router = useRouter();
  const navPages = getNavPages();
  const footerPages = getFooterPages();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [router.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const year = new Date().getFullYear();

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container header-inner">
          <Link href="/" className="header-logo" aria-label={`${siteConfig.name} home`}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="28" height="28" rx="7" fill="currentColor" opacity="0.1" />
              <circle cx="14" cy="14" r="6" stroke="#22d3ee" strokeWidth="1.5" fill="none" />
              <circle cx="14" cy="14" r="2" fill="#22d3ee" />
              <path d="M14 8V4M14 24V20M8 14H4M24 14H20" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Net<span>Trace</span>
          </Link>

          <nav className="header-nav" aria-label="Main navigation">
            {navPages.map((page) => (
              <Link
                key={page.slug}
                href={page.path}
                className={router.pathname === page.path ? 'active' : ''}
              >
                {page.navLabel}
              </Link>
            ))}
          </nav>

          <button
            className="hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <nav className={`mobile-nav${mobileOpen ? ' open' : ''}`} aria-label="Mobile navigation">
        {navPages.map((page) => (
          <Link
            key={page.slug}
            href={page.path}
            className={router.pathname === page.path ? 'active' : ''}
          >
            {page.navLabel}
          </Link>
        ))}
      </nav>

      {/* Main Content */}
      <main className="page-main">
        {children}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-brand">
              <div className="footer-brand-name">
                <svg width="20" height="20" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="14" cy="14" r="6" stroke="#22d3ee" strokeWidth="1.5" fill="none" />
                  <circle cx="14" cy="14" r="2" fill="#22d3ee" />
                  <path d="M14 8V4M14 24V20M8 14H4M24 14H20" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                Net<span>Trace</span>
              </div>
              <p className="footer-tagline">{siteConfig.tagline}</p>
            </div>
            <div className="footer-links">
              {footerPages.map((page) => (
                <Link key={page.slug} href={page.path}>
                  {page.navLabel}
                </Link>
              ))}
            </div>
          </div>
          <p className="footer-copy">
            &copy; {year} {siteConfig.name}. Free network intelligence tools.
          </p>
        </div>
      </footer>
    </>
  );
}
