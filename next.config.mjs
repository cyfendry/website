/** @type {import('next').NextConfig} */

// Legacy URLs from the previous site → new information architecture.
// Permanent (308) redirects preserve any existing search equity.
const legacyRedirects = [
  ["/workforce", "/services/professional-education"],
  ["/academy", "/services/professional-education"],
  ["/capability-statement", "/government"],
  // Registration detail pages retired.
  ["/government-contracting/capability-statement/document", "/government"],
  ["/government-contracting/capability-statement", "/government"],
  ["/government-contracting/company-identifiers", "/government"],
  ["/government-contracting/naics-codes", "/government"],
  ["/government-contracting/socioeconomic-designations", "/government"],
  ["/government-contracting/procurement-contact", "/government/procurement"],
  ["/government-contracting", "/government"],
  // Capabilities became Services.
  ["/capabilities", "/services"],
  ["/capabilities/ai-data", "/services/ai-data"],
  ["/capabilities/ai-data-governance", "/services/ai-data"],
  ["/capabilities/technology-modernization", "/services/technology-modernization"],
  ["/capabilities/it-modernization", "/services/technology-modernization"],
  ["/capabilities/cybersecurity-assurance", "/services/cybersecurity-resilience"],
  ["/capabilities/cybersecurity-risk-compliance", "/services/cybersecurity-resilience"],
  ["/capabilities/governance-risk-compliance", "/services/governance-risk-compliance"],
  ["/capabilities/professional-mission-support", "/government/mission-support"],
  // Markets became Who We Serve; government markets sit under Government & Public Services.
  ["/markets", "/who-we-serve"],
  ["/markets/commercial-enterprise", "/who-we-serve/businesses-enterprises"],
  ["/markets/prime-contractors", "/about/partnerships"],
  ["/markets/federal-civilian", "/government/federal-civilian"],
  ["/markets/defense-national-security", "/government/defense-national-security"],
  ["/markets/state-local-government", "/government/state-local-government"],
  // Brand perception review: audiences, partnerships and government consolidated.
  ["/who-we-serve/commercial-enterprise", "/who-we-serve/businesses-enterprises"],
  ["/who-we-serve/prime-contractors", "/about/partnerships"],
  ["/public-sector", "/government"],
  ["/public-sector/federal-civilian", "/government/federal-civilian"],
  ["/public-sector/defense-national-security", "/government/defense-national-security"],
  ["/public-sector/state-local-government", "/government/state-local-government"],
  ["/public-sector/mission-support", "/government/mission-support"],
  ["/public-sector/procurement", "/government/procurement"],
  ["/partner-with-us", "/about/partnerships"],
  ["/partner-with-us/teaming", "/government/teaming"],
  ["/partner-with-us/subcontracting", "/government/teaming"],
  ["/partner-with-us/strategic-partnerships", "/about/partnerships"],
  ["/about/mission-vision-values", "/about/purpose"],
  ["/concepts/business-as-unusual", "/"],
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
