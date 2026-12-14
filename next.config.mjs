/** @type {import('next').NextConfig} */

// Legacy URLs from the previous site → new information architecture.
// Permanent (308) redirects preserve any existing search equity.
const legacyRedirects = [
  ["/services", "/capabilities"],
  ["/workforce", "/academy"],
  ["/government", "/public-sector"],
  ["/capability-statement", "/public-sector"],
  // Registration detail pages retired.
  ["/government-contracting/capability-statement/document", "/public-sector"],
  ["/government-contracting/capability-statement", "/public-sector"],
  ["/government-contracting/company-identifiers", "/public-sector"],
  ["/government-contracting/naics-codes", "/public-sector"],
  ["/government-contracting/socioeconomic-designations", "/public-sector"],
  // Corporate repositioning (keep in sync with capabilityRedirects in lib/capabilities.ts).
  ["/government-contracting", "/public-sector"],
  ["/capabilities/cybersecurity-risk-compliance", "/capabilities/cybersecurity-assurance"],
  ["/capabilities/it-modernization", "/capabilities/technology-modernization"],
  ["/capabilities/ai-data-governance", "/capabilities/ai-data"],
  ["/capabilities/professional-mission-support", "/public-sector/mission-support"],
  ["/about/operating-divisions", "/about"],
  ["/insights/what-primes-look-for-in-small-business-partners", "/insights"],
];

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  // Scoped CSP: blocks framing, plugin content, base-tag hijacking and off-site form posts
  // without restricting the scripts and styles Next.js inlines.
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self' mailto:; upgrade-insecure-requests" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
