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
        options: ["AI and data", "Technology and modernization", "Cybersecurity", "Governance, risk and compliance", "Training and workforce development", "Government requirement", "Partnership", "Careers", "Something else"],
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
      { name: "role", label: "Proposed arrangement", type: "select", half: true, options: ["Teaming, Cyfendry as prime", "Teaming, Cyfendry as team member", "Subcontract", "To be decided together"] },
      { name: "opportunity", label: "Opportunity / solicitation", half: true },
      { name: "agency", label: "Customer agency", half: true },
      { name: "dueDate", label: "Proposal due date", half: true },
      { name: "message", label: "The requirement and the roles you have in mind", type: "textarea", required: true },
    ] as FieldDef[],
  },
  partnership: {
    subject: "Partnership inquiry",
    submitLabel: "Start a conversation",
    fields: [
      { name: "name", label: "Name", required: true, half: true },
      { name: "organization", label: "Company", required: true, half: true },
      { name: "email", label: "Email", type: "email", required: true, half: true },
      { name: "partnershipType", label: "Nature of inquiry", type: "select", required: true, half: true, options: ["Audit and assurance", "Technology and implementation", "Government teaming", "Referral or co-delivery", "Something else"] },
      { name: "message", label: "Message", type: "textarea", required: true },
    ] as FieldDef[],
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
        options: ["AI and data", "Technology and modernization", "Cybersecurity and resilience", "Governance, risk and compliance", "Professional education", "Program and change management", "Something else"],
      },
      { name: "message", label: "Tell us about your experience and what interests you", type: "textarea", required: true },
    ] as FieldDef[],
  },
} as const;

export type FormType = keyof typeof formTypes;
