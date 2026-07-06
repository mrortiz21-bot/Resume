export type Experience = {
  period: string;
  title: string;
  company: string;
  location: string;
  description: string;
};

export type Education = {
  degree: string;
  school: string;
  details: string;
};

export type ValueCard = {
  title: string;
  description: string;
  icon: "chart" | "workflow" | "network";
};

export const EXPERIENCE: Experience[] = [
  {
    period: "Apr 2022 — Present",
    title: "Vice President, Payor Strategy & Relations",
    company: "Family Care Center",
    location: "Denver, CO",
    description:
      "Leads all payor contracting; reports to CEO, Board, and PE sponsor on fee negotiations, payor mix, and revenue potential. Drives value-based contract formulation and multi-state market expansion.",
  },
  {
    period: "Nov 2020 — Apr 2022",
    title: "Senior Director, Payor Contracting & Reimbursement",
    company: "Chancelight Behavioral Health & Education",
    location: "Nashville, TN",
    description:
      "Absorbed managed care contracting while directing AR, billing, collections, and cash posting. Revamped Central Billing Office policies; executed value-based renegotiations.",
  },
  {
    period: "Apr 2019 — Nov 2020",
    title: "Director, Managed Care Contracting",
    company: "Chancelight Behavioral Health & Education",
    location: "Nashville, TN",
    description:
      "Led contracting and credentialing department. Negotiated Commercial, Managed Medicaid, and Tricare agreements; minimized claims takeback risk through red-line contract navigation.",
  },
  {
    period: "Apr 2017 — Apr 2019",
    title: "Provider Network Manager",
    company: "Amerigroup Corporation",
    location: "Nashville, TN",
    description:
      "Managed LTSS provider network team across Middle TN. Oversaw provider recruitment, credentialing, contracting, site visits, and onboarding.",
  },
  {
    period: "Apr 2016 — Apr 2017",
    title: "Managed Care Contracting Analyst",
    company: "Brookdale Senior Living",
    location: "Brentwood, TN",
    description:
      "Negotiated post-acute contracts across 46 states — skilled nursing, home health, assisted living, hospice, and outpatient therapy. Formulated value-based reimbursement structures.",
  },
  {
    period: "Sept 2014 — Apr 2016",
    title: "Managed Care Contracting Liaison",
    company: "Brookdale Senior Living",
    location: "Brentwood, TN",
    description:
      "Exceeded managed care agreement quotas every bonus period. Built ad-hoc analytics for revenue optimization; trained field and central teams on contract compliance.",
  },
  {
    period: "Dec 2011 — Sept 2014",
    title: "Patient Account Representative",
    company: "Brookdale Senior Living",
    location: "Brentwood, TN",
    description:
      "Consistently exceeded 35% monthly AR reduction quotas; brought in $700K+/month in revenue across skilled nursing and rehab agencies.",
  },
];

export const EDUCATION: Education[] = [
  {
    degree: "MBA",
    school: "Middle Tennessee State University",
    details:
      "May 2011 · GPA 4.0 · Dean's List · SunTrust Bank Outstanding MBA Student Award",
  },
  {
    degree: "B.S. Business Administration",
    school: "Tennessee Technological University",
    details: "May 2009 · Dean's List",
  },
];

export const DOMAIN_EXPERTISE = [
  "Managed Care",
  "Credentialing",
  "Revenue Cycle",
  "Behavioral Health",
  "Medicare Advantage",
  "Medicaid",
  "Commercial Payors",
  "Value-Based Care",
  "Multi-State Expansion",
  "Post-Acute Care",
  "LTSS / HCBS",
];

export const VALUE_CARDS: ValueCard[] = [
  {
    title: "Healthcare Market Intelligence",
    icon: "chart",
    description:
      "Thirteen years across payer and provider organizations — from Amerigroup's LTSS networks to Family Care Center's PE-backed payor strategy. Understands Commercial, Managed Medicaid, and Medicare Advantage economics, contracting levers, and where AI creates leverage vs. regulatory risk.",
  },
  {
    title: "Product & Workflow Insight",
    icon: "workflow",
    description:
      "Hands-on experience leading credentialing departments, Central Billing Offices, AR/collections, and value-based contract formulation. Can pressure-test product ideas against real operational constraints — credentialing backlogs, claims takebacks, payor audit compliance — before they hit the market.",
  },
  {
    title: "Strategic Industry Relationships",
    icon: "network",
    description:
      "Trusted relationships with payor contract representatives, PE sponsors, and provider networks built through operating roles — not conference circuit contacts. Current Executive Customer Advisory Board member at Medallion. A credible voice in rooms where Cursor needs healthcare legitimacy.",
  },
];

export const MEMO_BULLETS = [
  {
    label: "Provider side",
    text: "Currently VP of Payor Strategy at Family Care Center, reporting to the CEO, Board, and PE sponsor on contract negotiations, multi-state expansion, and value-based model design across behavioral health markets.",
  },
  {
    label: "Payer side",
    text: "Managed LTSS provider networks at Amerigroup, recruiting and credentialing providers across Middle Tennessee.",
  },
  {
    label: "Operations depth",
    text: "Led contracting, credentialing, and Central Billing at Chancelight Behavioral Health — including AR, collections, and payor audit compliance across Commercial, Managed Medicaid, and Tricare products.",
  },
  {
    label: "Scale",
    text: "Negotiated post-acute agreements across 46 states at Brookdale, aligning skilled nursing, home health, hospice, and outpatient therapy under unified managed care strategies.",
  },
];
