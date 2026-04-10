/* ────────────────────────────────────────────
   NetTrace — lib/registry.ts
   Single source of truth for site structure
   ──────────────────────────────────────────── */

import type { PageMeta, SiteConfig, FAQItem } from './types';

export const siteConfig: SiteConfig = {
  name: 'NetTrace',
  tagline: 'Instant IP & Network Intelligence',
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL || 'https://nettrace.io',
  locale: 'en_US',
  ogImage: '/og-image.png',
};

export const pages: PageMeta[] = [
  {
    slug: 'home',
    path: '/',
    navLabel: 'My IP',
    seoTitle: 'What Is My IP Address — Free IP Lookup & Network Tools | NetTrace',
    seoH1: 'Your IP Address & Network Details',
    seoDescription:
      'Instantly find your public IP address, location, ISP, and network details. Free online IP lookup tool with geolocation, DNS, and speed test — no signup required.',
    priority: 1.0,
    changefreq: 'weekly',
    jsonLdType: 'WebApplication',
    showInNav: true,
    showInFooter: true,
  },
  {
    slug: 'dns-lookup',
    path: '/dns-lookup',
    navLabel: 'DNS Lookup',
    seoTitle: 'Free DNS Lookup Online — Check DNS Records Instantly | NetTrace',
    seoH1: 'DNS Lookup — Query Any Domain\'s DNS Records',
    seoDescription:
      'Look up A, AAAA, MX, CNAME, NS, TXT, and SOA records for any domain. Free online DNS checker with real-time propagation status.',
    priority: 0.9,
    changefreq: 'weekly',
    jsonLdType: 'WebApplication',
    showInNav: true,
    showInFooter: true,
  },
  {
    slug: 'headers',
    path: '/headers',
    navLabel: 'HTTP Headers',
    seoTitle: 'View HTTP Request Headers Online — Browser Header Checker | NetTrace',
    seoH1: 'HTTP Request Headers — See What Your Browser Sends',
    seoDescription:
      'Inspect all HTTP request headers your browser sends to websites. Free header viewer for developers, security researchers, and privacy-conscious users.',
    priority: 0.8,
    changefreq: 'monthly',
    jsonLdType: 'WebApplication',
    showInNav: true,
    showInFooter: true,
  },
  {
    slug: 'speed-test',
    path: '/speed-test',
    navLabel: 'Speed Test',
    seoTitle: 'Free Internet Speed Test — Check Download & Upload Speed | NetTrace',
    seoH1: 'Internet Speed Test — Measure Your Connection',
    seoDescription:
      'Test your internet download speed, upload speed, and latency in seconds. Accurate browser-based speed test with no app installation needed.',
    priority: 0.9,
    changefreq: 'weekly',
    jsonLdType: 'WebApplication',
    showInNav: true,
    showInFooter: true,
  },
  {
    slug: 'whois',
    path: '/whois',
    navLabel: 'WHOIS',
    seoTitle: 'Free WHOIS Lookup — Domain Registration Info | NetTrace',
    seoH1: 'WHOIS Lookup — Check Domain Registration Details',
    seoDescription:
      'Look up WHOIS data for any domain. Find registrar, creation date, expiry, name servers, and registrant info with our free WHOIS tool.',
    priority: 0.8,
    changefreq: 'monthly',
    jsonLdType: 'WebApplication',
    showInNav: true,
    showInFooter: true,
  },
  {
    slug: 'about',
    path: '/about',
    navLabel: 'About',
    seoTitle: 'About NetTrace — Fast, Private IP & Network Tools | NetTrace',
    seoH1: 'About NetTrace',
    seoDescription:
      'Learn about NetTrace — free, privacy-respecting network intelligence tools. No tracking, no account required. Built for speed and simplicity.',
    priority: 0.5,
    changefreq: 'monthly',
    jsonLdType: 'WebPage',
    showInNav: false,
    showInFooter: true,
  },
];

export function getPageBySlug(slug: string): PageMeta | undefined {
  return pages.find((p) => p.slug === slug);
}

export function getNavPages(): PageMeta[] {
  return pages.filter((p) => p.showInNav);
}

export function getFooterPages(): PageMeta[] {
  return pages.filter((p) => p.showInFooter);
}

/* ── FAQ Data ────────────────────────────── */

export const homeFAQ: FAQItem[] = [
  {
    question: 'What is my IP address?',
    answer:
      'Your IP address is a unique numerical label assigned to your device by your Internet Service Provider (ISP). It identifies your device on the internet and is used for routing data between your computer and web servers.',
  },
  {
    question: 'Can someone track my location from my IP?',
    answer:
      'An IP address reveals your approximate geographic location — typically your city and region — but not your exact street address. Use a VPN to mask your real IP and improve your online privacy.',
  },
  {
    question: 'What is the difference between IPv4 and IPv6?',
    answer:
      'IPv4 uses 32-bit addresses (e.g. 192.168.1.1) and supports roughly 4.3 billion devices. IPv6 uses 128-bit addresses (e.g. 2001:db8::1) and supports virtually unlimited devices, solving the address exhaustion problem.',
  },
  {
    question: 'Is this IP lookup tool free?',
    answer:
      'Yes. NetTrace is 100% free with no account required. We provide IP geolocation, DNS lookup, HTTP header inspection, speed tests, and WHOIS queries at no cost.',
  },
  {
    question: 'How do I hide my IP address?',
    answer:
      'You can hide your IP by using a VPN service, the Tor browser, or a proxy server. A VPN is the most popular option because it encrypts your traffic and masks your real IP with the VPN server\'s address.',
  },
];

export const dnsFAQ: FAQItem[] = [
  {
    question: 'What is a DNS lookup?',
    answer:
      'A DNS lookup queries the Domain Name System to translate a human-readable domain name (like example.com) into its associated IP addresses and other records such as MX, CNAME, and TXT.',
  },
  {
    question: 'What are the common DNS record types?',
    answer:
      'The most common types are: A (IPv4 address), AAAA (IPv6 address), MX (mail servers), CNAME (domain alias), NS (name servers), TXT (text data like SPF/DKIM), and SOA (zone authority info).',
  },
  {
    question: 'Why is DNS propagation slow?',
    answer:
      'DNS changes can take 24–48 hours to propagate worldwide because DNS records are cached by ISPs and recursive resolvers based on the TTL (Time-To-Live) value set for each record.',
  },
  {
    question: 'How do I check if my DNS records are correct?',
    answer:
      'Enter your domain in the DNS Lookup tool above. Compare the returned records against what you configured in your DNS providers dashboard to verify correctness.',
  },
];

export const headersFAQ: FAQItem[] = [
  {
    question: 'What are HTTP headers?',
    answer:
      'HTTP headers are metadata sent between your browser and a web server with every request and response. They contain information about the browser, accepted content types, caching rules, cookies, and more.',
  },
  {
    question: 'Why should I check my HTTP headers?',
    answer:
      'Inspecting headers helps debug API issues, verify security settings (like CORS or CSP), check if caching works correctly, and understand what information your browser exposes to websites.',
  },
  {
    question: 'What is the User-Agent header?',
    answer:
      'The User-Agent header tells the web server which browser and operating system you are using. Websites use it to serve compatible content but it can also be used for fingerprinting.',
  },
  {
    question: 'Can HTTP headers reveal personal information?',
    answer:
      'Some headers like Referer, Accept-Language, and User-Agent can reveal browsing habits, preferred language, and device details. This data contributes to browser fingerprinting.',
  },
];

export const speedFAQ: FAQItem[] = [
  {
    question: 'How does an internet speed test work?',
    answer:
      'A speed test downloads and uploads sample data between your browser and a test server, then measures how quickly the transfer completes. The result is shown in megabits per second (Mbps).',
  },
  {
    question: 'What is a good internet speed?',
    answer:
      'For general browsing 25 Mbps is sufficient. Streaming 4K video requires around 25–50 Mbps. Gaming needs low latency (under 30 ms) more than raw speed. Remote work video calls work well at 10+ Mbps.',
  },
  {
    question: 'Why is my speed test result lower than my plan?',
    answer:
      'Many factors reduce measured speed: Wi-Fi interference, network congestion, distance from the test server, VPN overhead, and background device usage. Test on a wired connection for the most accurate result.',
  },
  {
    question: 'What is latency (ping)?',
    answer:
      'Latency is the time it takes for data to travel from your device to a server and back, measured in milliseconds (ms). Lower latency means faster response times, which is critical for gaming and video calls.',
  },
];

export const whoisFAQ: FAQItem[] = [
  {
    question: 'What is WHOIS?',
    answer:
      'WHOIS is a public protocol that lets you query registration details for a domain name, including the registrar, creation and expiration dates, name servers, and sometimes the registrants contact information.',
  },
  {
    question: 'Is WHOIS information public?',
    answer:
      'Historically yes, but GDPR and privacy regulations now allow registrars to redact personal data. Many domains use privacy protection services to hide the registrants name and email.',
  },
  {
    question: 'How do I find who owns a domain?',
    answer:
      'Enter the domain in the WHOIS Lookup tool above. If privacy protection is enabled, you will see the privacy services details instead of the actual owners information.',
  },
  {
    question: 'Can I use WHOIS for any domain extension?',
    answer:
      'Most common TLDs (.com, .net, .org, .io, etc.) support WHOIS queries. Some country-code TLDs have their own WHOIS servers with varying levels of publicly available data.',
  },
];
