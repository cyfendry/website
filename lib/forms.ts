export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select" | "url";
  required?: boolean;
  options?: string[];
  half?: boolean;
  placeholder?: string;
};

const contactBase: FieldDef[] = [
  { name: "name", label: "Full name", required: true, half: true },
  { name: "title", label: "Title / role", half: true },
  { name: "organization", label: "Organization", required: true, half: true },
  { name: "email", label: "Email", type: "email", required: true, half: true },
  { name: "phone", label: "Phone", type: "tel", half: true },
];

export const formTypes = {
  contact: {
    subject: "General inquiry",
    submitLabel: "Send inquiry",
    fields: [
      ...contactBase,
      {
        name: "inquiryType",
        label: "Inquiry type",
        type: "select",
        required: true,
        half: true,
        options: ["AI and data", "Technology and modernization", "Cybersecurity", "Governance, risk and compliance", "Training and workforce development", "Public sector requirement", "Teaming or partnership", "Careers", "Something else"],
      },
      { name: "message", label: "What are you working on?", type: "textarea", required: true },
    ] as FieldDef[],
  },
  procurement: {
    subject: "Procurement inquiry",
    submitLabel: "Submit procurement inquiry",
    fields: [
      ...contactBase,
      { name: "agency", label: "Agency / office", half: true },
      { name: "solicitation", label: "Solicitation or notice number", half: true, placeholder: "If applicable" },
      { name: "responseDate", label: "Response due date", half: true, placeholder: "If applicable" },
      { name: "message", label: "Requirement summary", type: "textarea", required: true },
    ] as FieldDef[],
  },
  teaming: {
    subject: "Teaming inquiry",
    submitLabel: "Submit teaming inquiry",
    fields: [
      ...contactBase,
      { name: "role", label: "Proposed structure", type: "select", half: true, options: ["Cyfendry as subcontractor", "Cyfendry as prime", "To be determined"] },
      { name: "opportunity", label: "Opportunity / solicitation", half: true },
      { name: "agency", label: "Customer agency", half: true },
      { name: "dueDate", label: "Proposal due date", half: true },
      { name: "message", label: "Requirement and proposed workshare", type: "textarea", required: true },
    ] as FieldDef[],
  },
  subcontracting: {
    subject: "Subcontracting inquiry",
    submitLabel: "Submit subcontracting inquiry",
    fields: [
      ...contactBase,
      { name: "contract", label: "Prime contract / task order", half: true },
      { name: "laborCategories", label: "Labor categories needed", half: true },
      { name: "start", label: "Anticipated start", half: true },
      { name: "message", label: "Scope summary", type: "textarea", required: true },
    ] as FieldDef[],
  },
  partnership: {
    subject: "Strategic partnership inquiry",
    submitLabel: "Start a conversation",
    fields: [...contactBase, { name: "website", label: "Company website", type: "url", half: true }, { name: "message", label: "Your capabilities and areas of mutual interest", type: "textarea", required: true }] as FieldDef[],
  },
  capability: {
    subject: "Capability statement request",
    submitLabel: "Request capability statement",
    fields: [...contactBase, { name: "message", label: "Requirement or context (optional)", type: "textarea" }] as FieldDef[],
  },
  careers: {
    subject: "Talent network submission",
    submitLabel: "Join talent network",
    fields: [
      { name: "name", label: "Full name", required: true, half: true },
      { name: "email", label: "Email", type: "email", required: true, half: true },
      { name: "phone", label: "Phone", type: "tel", half: true },
      { name: "linkedin", label: "LinkedIn or résumé link", type: "url", half: true },
      {
        name: "area",
        label: "Primary area",
        type: "select",
        required: true,
        half: true,
        options: ["Cybersecurity, risk & compliance", "IT & modernization", "AI & data governance", "Program / project management", "Other professional services"],
      },
      { name: "clearance", label: "Active clearance (if any)", type: "select", half: true, options: ["None", "Public Trust", "Secret", "Top Secret", "TS/SCI", "Prefer to discuss"] },
      { name: "message", label: "Credentials and experience summary", type: "textarea", required: true },
    ] as FieldDef[],
  },
} as const;

export type FormType = keyof typeof formTypes;
