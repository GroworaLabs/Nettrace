/* ────────────────────────────────────────────
   NetTrace — IP & Network Intelligence Tool
   lib/types.ts — All project-wide types
   ──────────────────────────────────────────── */

export interface PageMeta {
  slug: string;
  path: string;
  navLabel: string;
  seoTitle: string;
  seoH1: string;
  seoDescription: string;
  priority: number;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  jsonLdType: 'WebApplication' | 'WebPage' | 'Article';
  showInNav: boolean;
  showInFooter: boolean;
  icon?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export interface IPData {
  ip: string;
  version: 'IPv4' | 'IPv6';
  city?: string;
  region?: string;
  country?: string;
  countryCode?: string;
  zip?: string;
  lat?: number;
  lon?: number;
  timezone?: string;
  isp?: string;
  org?: string;
  as?: string;
  reverse?: string;
}

export interface DNSRecord {
  type: string;
  value: string;
  ttl?: number;
}

export interface HeaderInfo {
  name: string;
  value: string;
}

export interface PortResult {
  port: number;
  service: string;
  status: 'open' | 'closed' | 'filtered' | 'unknown';
}

export interface WhoisData {
  domain: string;
  registrar?: string;
  createdDate?: string;
  expiresDate?: string;
  nameServers?: string[];
  status?: string[];
  raw?: string;
}

export interface SpeedTestResult {
  downloadMbps: number;
  uploadMbps: number;
  latencyMs: number;
  jitterMs: number;
  timestamp: string;
}

export interface ToolCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  baseUrl: string;
  locale: string;
  ogImage: string;
}
