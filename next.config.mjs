/** @type {import('next').NextConfig} */

// Legacy URLs from the previous site → new information architecture.
// Permanent (308) redirects preserve any existing search equity.
const legacyRedirects = [
  ["/workforce", "/services/professional-education"],
  ["/government", "/public-sector"],
  ["/academy", "/services/professional-education"],
  ["/capability-statement", "/public-sector"],
  // Registration detail pages retired.
  ["/government-contracting/capability-statement/document", "/public-sector"],
  ["/government-contracting/capability-statement", "/public-sector"],
  ["/government-contracting/company-identifiers", "/public-sector"],
  ["/government-contracting/naics-codes", "/public-sector"],
  ["/government-contracting/socioeconomic-designations", "/public-sector"],
  ["/government-contracting/procurement-contact", "/public-sector/procurement"],
  ["/government-contracting", "/public-sector"],
  // Capabilities became Services.
  ["/capabilities", "/services"],
  ["/capabilities/ai-data", "/services/ai-data"],
  ["/capabilities/ai-data-governance", "/services/ai-data"],
  ["/capabilities/technology-modernization", "/services/technology-modernization"],
  ["/capabilities/it-modernization", "/services/technology-modernization"],
  ["/capabilities/cybersecurity-assurance", "/services/cybersecurity-resilience"],
  ["/capabilities/cybersecurity-risk-compliance", "/services/cybersecurity-resilience"],
  ["/capabilities/governance-risk-compliance", "/services/governance-risk-compliance"],
  ["/capabilities/professional-mission-support", "/public-sector/mission-support"],
  // Markets became Who We Serve; government markets sit under Public Sector.
  ["/markets", "/industries"],
  ["/markets/commercial-enterprise", "/industries"],
  ["/markets/prime-contractors", "/partners"],
  ["/markets/federal-civilian", "/public-sector/federal-civilian"],
  ["/markets/defense-national-security", "/public-sector/defense-national-security"],
  ["/markets/state-local-government", "/public-sector/state-local-government"],
  // Brand perception review: markets, partnerships and public-sector contracting consolidated.
  ["/who-we-serve/commercial-enterprise", "/industries"],
  ["/who-we-serve/businesses-enterprises", "/industries"],
  ["/who-we-serve/prime-contractors", "/partners"],
  ["/government/:path*", "/public-sector/:path*"],
  ["/partner-with-us", "/partners"],
  ["/partner-with-us/teaming", "/public-sector/teaming"],
  ["/partner-with-us/subcontracting", "/public-sector/teaming"],
  ["/partner-with-us/strategic-partnerships", "/partners"],
  ["/about/mission-vision-values", "/about/purpose"],
  ["/concepts/business-as-unusual", "/"],
  ["/about/operating-divisions", "/about"],
  ["/insights/what-primes-look-for-in-small-business-partners", "/insights"],
  ["/insights/preparing-for-rmf-assessment", "/insights"],
  ["/insights/applying-nist-ai-rmf-in-government", "/insights"],
  // Industries replaced Who We Serve; Partners moved to the main navigation.
  ["/who-we-serve", "/industries"],
  ["/who-we-serve/commercial", "/industries"],
  ["/about/partnerships", "/partners"],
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
