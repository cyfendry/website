/** @type {import('next').NextConfig} */

// Legacy URLs from the previous site → new information architecture.
// Permanent (308) redirects preserve any existing search equity.
const legacyRedirects = [
  ["/services", "/capabilities"],
  ["/workforce", "/capabilities/professional-mission-support"],
  ["/government", "/government-contracting"],
  ["/capability-statement", "/government-contracting/capability-statement"],
];

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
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
