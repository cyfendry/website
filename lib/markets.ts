/**
 * Markets served. Copy describes how Cyfendry supports each customer type.
 * It does not name agencies as customers and makes no claims about awards.
 */

export type Market = {
  slug: string;
  name: string;
  summary: string;
  intro: string[];
  priorities: { title: string; detail: string }[];
  howWeHelp: { capability: string; detail: string }[];
  considerations: string[];
  /** Editorial photograph for the page, from /public/images. */
  image: { src: string; alt: string; position?: string };
  /** Grouping for the "Who we serve" navigation. */
  sector: "commercial" | "public";
};

export const markets: Market[] = [
  {
    slug: "commercial",
    name: "Commercial",
    sector: "commercial",
    image: { src: "/images/city-aerial.jpg", alt: "A city skyline seen from above", position: "50% 60%" },
    summary: "Growing companies and established enterprises putting AI and modern technology to work.",
    intro: [
      "Companies are moving quickly on AI and modernization, and the ones getting the most from it treat technology as a business decision first. The hard part is choosing where it pays off, then making it work without slowing everything else down.",
      "Cyfendry works with leadership, technology and security teams to find where AI and automation will earn their keep, build them, and put the security and governance in place that let the business keep moving.",
    ],
    priorities: [
      { title: "AI that does real work", detail: "Agents and automation built around specific processes, with clear policy, oversight and security." },
      { title: "Modern systems", detail: "Retiring the legacy systems and workarounds that slow teams down." },
      { title: "Earning customer trust", detail: "Answering security reviews and questionnaires with evidence, not assurances." },
      { title: "Certification readiness", detail: "Preparing for SOC 2, ISO/IEC 27001 or ISO/IEC 42001 with one control set across frameworks." },
    ],
    howWeHelp: [
      { capability: "Artificial Intelligence & Data", detail: "AI readiness, governance program build, agents and automation, vendor AI risk." },
      { capability: "Technology Consulting & Modernization", detail: "Cloud governance, process improvement and automation." },
      { capability: "Cybersecurity & Resilience", detail: "Security program and AI security assessments, third-party risk." },
      { capability: "Governance, Risk & Compliance", detail: "GRC program design, compliance readiness and fractional GRC leadership." },
      { capability: "Professional Education & Workforce Development", detail: "AI agent and AI governance training, certification preparation and corporate programs." },
    ],
    considerations: ["Customer contract security terms", "State privacy laws", "EU AI Act obligations where applicable", "Cyber insurance requirements"],
  },
  {
    slug: "federal-civilian",
    name: "Federal Civilian",
    sector: "public",
    image: { src: "/images/public-columns.jpg", alt: "Classical columns on a public building", position: "50% 40%" },
    summary: "Technology, security and governance aligned with federal priorities.",
    intro: [
      "Civilian agencies serve the public at enormous scale. Systems have to be modernized, AI adopted responsibly and information protected, all while the services people rely on keep running.",
      "Cyfendry brings expertise in AI, modernization, cybersecurity, governance and workforce development to civilian programs, aligned with federal priorities.",
    ],
    priorities: [
      { title: "FISMA and authorization workload", detail: "Maintaining current authorizations across large system portfolios with limited federal staff." },
      { title: "Responsible AI adoption", detail: "Standing up AI governance, inventories and risk reviews in line with federal policy." },
      { title: "Modernization oversight", detail: "Moving legacy systems to approved cloud services while maintaining security baselines." },
      { title: "Audit readiness", detail: "Responding to IG and GAO reviews with organized evidence and tracked corrective actions." },
    ],
    howWeHelp: [
      { capability: "Cybersecurity & Resilience", detail: "RMF support, control assessments, POA&M management and continuous monitoring." },
      { capability: "Artificial Intelligence & Data", detail: "AI governance frameworks, use-case risk assessments and inventory support." },
      { capability: "Technology Consulting & Modernization", detail: "Cloud governance, IT controls and program support for modernization efforts." },
      { capability: "Mission Support", detail: "Program management, policy development and process improvement." },
    ],
    considerations: ["FISMA and OMB reporting requirements", "Section 508 accessibility requirements", "Privacy Act and PIA obligations", "Agency-specific security overlays"],
  },
  {
    slug: "defense-national-security",
    name: "Defense & National Security",
    sector: "public",
    image: { src: "/images/earth-night.jpg", alt: "The Earth at night seen from orbit, with city lights", position: "50% 50%" },
    summary: "Unclassified cybersecurity, governance and compliance capabilities supporting mission requirements.",
    intro: [
      "Defense and national security programs depend on secure systems, trusted supply chains and well-protected information. AI-enabled capabilities raise the stakes further.",
      "Cyfendry brings unclassified cybersecurity, governance and compliance expertise to defense programs and to companies across the defense industrial base.",
    ],
    priorities: [
      { title: "CMMC and DFARS readiness", detail: "Protecting Controlled Unclassified Information to NIST SP 800-171 and preparing for CMMC assessment." },
      { title: "DoD RMF execution", detail: "Moving systems through categorization, assessment and authorization efficiently." },
      { title: "Supply chain risk", detail: "Assessing and monitoring supplier security posture across multi-tier programs." },
      { title: "AI assurance", detail: "Applying governance and testing discipline to AI-enabled capabilities." },
    ],
    howWeHelp: [
      { capability: "Cybersecurity & Resilience", detail: "NIST SP 800-171 gap assessments, SSP and POA&M development, RMF package support." },
      { capability: "Artificial Intelligence & Data", detail: "AI risk assessments and governance documentation for AI-enabled programs." },
      { capability: "Mission Support", detail: "Program management and technical documentation for defense programs." },
    ],
    considerations: ["DFARS 252.204-7012 / -7019 / -7020", "CMMC program requirements", "Facility and personnel clearance requirements", "Controlled Unclassified Information handling"],
  },
  {
    slug: "state-local-government",
    name: "State & Local Government",
    sector: "public",
    image: { src: "/images/city-skyline.jpg", alt: "A city skyline at dusk", position: "50% 55%" },
    summary: "Modern technology and stronger operations for the communities they serve.",
    intro: [
      "State agencies, counties and cities deliver the services residents use every day, from permits to public safety. Modern technology can make those services faster and more reliable, as long as it is secure and well run.",
      "Cyfendry helps state and local organizations modernize, secure and govern their technology, with programs sized to their teams, including here in Texas, where Cyfendry is headquartered.",
    ],
    priorities: [
      { title: "Security program maturity", detail: "A documented, measurable security program the team can sustain." },
      { title: "Statutory compliance", detail: "Meeting state security, training and reporting requirements and federal grant conditions." },
      { title: "Vendor and cloud risk", detail: "Managing the security of hosted services and technology vendors." },
      { title: "AI policy", detail: "Setting acceptable-use and review policies as staff adopt AI tools." },
    ],
    howWeHelp: [
      { capability: "Cybersecurity & Resilience", detail: "Program assessments against NIST CSF 2.0, policy development and vendor risk management." },
      { capability: "Artificial Intelligence & Data", detail: "AI acceptable-use policies, inventories and data governance." },
      { capability: "Mission Support", detail: "Policy and procedure development, process improvement and training." },
    ],
    considerations: ["State procurement and cooperative purchasing rules", "Texas DIR and TX-RAMP requirements where applicable", "Federal grant security conditions", "Public records and transparency obligations"],
  },
];

export const publicMarkets = () => markets.filter((m) => m.sector === "public");
/** Government markets live under Public Sector; commercial under Who We Serve. */
export const marketHref = (m: Market) => (m.sector === "public" ? `/public-sector/${m.slug}` : `/who-we-serve/${m.slug}`);
export const getMarket = (slug: string) => markets.find((m) => m.slug === slug);
