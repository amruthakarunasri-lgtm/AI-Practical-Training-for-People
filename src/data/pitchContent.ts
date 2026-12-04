export type DepartmentId =
  | 'prod'
  | 'supply'
  | 'fin'
  | 'sales'
  | 'proc'
  | 'mkt'
  | 'hr'
  | 'custom';

export interface DepartmentItem {
  id: DepartmentId;
  name: string;
  shortLabel: string;
  painPoint: string;
  practicalFix: string;
  dailyTasks: string[];
  accentHex: string;
  accentColorNum: number;
  whatsappUrl: string;
}

export interface CompanyChallenge {
  index: string;
  title: string;
  detail: string;
}

export interface TrainingProgram {
  id: string;
  title: string;
  audience: string;
  featured?: boolean;
  points: string[];
  ctaLabel: string;
  whatsappUrl: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

const WA_PHONE = '919347620856';
const buildWhatsAppUrl = (text: string) =>
  `https://web.whatsapp.com/send?phone=${WA_PHONE}&text=${encodeURIComponent(text)}`;

export const WHATSAPP_DEMO_URL = buildWhatsAppUrl(
  "Hi People Connect, I'd like to book a practical AI training demo for our team.",
);

export const CONTACT_EMAIL = 'peopleconnect2004@gmail.com';

export const HERO_METRICS = [
  { value: '1,000+', label: 'People trained' },
  { value: '4.9/5', label: 'Client rating' },
];

export const COMPANY_CHALLENGES: CompanyChallenge[] = [
  {
    index: '01.',
    title: 'Staff use AI ad-hoc with inconsistent results',
    detail:
      'People try random prompts on their own, get generic output, and quietly go back to slow manual work.',
  },
  {
    index: '02.',
    title: 'Confidential company data gets pasted into public tools',
    detail:
      'Without clear team rules, client numbers, invoices, and contracts end up in unapproved chat windows.',
  },
  {
    index: '03.',
    title: 'Hours disappear into repetitive drafting and follow-ups',
    detail:
      'Skilled staff spend half their day summarizing logs, comparing quotes, and rewriting routine emails.',
  },
];

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'prod',
    name: 'Production & Operations',
    shortLabel: 'Operations',
    painPoint:
      'Shift notes sit in WhatsApp chats and paper logs, so the next shift repeats checks or misses faults.',
    practicalFix:
      'Turn rough voice or text notes into a clean shift handover summary in 30 seconds for supervisor sign-off.',
    dailyTasks: [
      'Shift handover summaries from rough notes',
      'Daily machine fault & downtime logs',
      'Quick SOP & safety checklist lookup',
    ],
    accentHex: '#FBBF24',
    accentColorNum: 0xfbbf24,
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to book a demo for Production & Operations AI workflows.",
    ),
  },
  {
    id: 'supply',
    name: 'Supply Chain & Logistics',
    shortLabel: 'Supply Chain',
    painPoint:
      'Staff spend hours every morning checking Excel stock sheets and chasing transporter updates by email.',
    practicalFix:
      'Pull low-stock alerts from sheets and draft clear dispatch or delay updates for customers before noon.',
    dailyTasks: [
      'Low-stock & reorder alert summaries',
      'Customer delay & dispatch emails',
      'Transporter follow-up summaries',
    ],
    accentHex: '#38BDF8',
    accentColorNum: 0x38bdf8,
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to book a demo for Supply Chain & Logistics AI workflows.",
    ),
  },
  {
    id: 'fin',
    name: 'Finance & Accounts',
    shortLabel: 'Finance',
    painPoint:
      'Accountants re-type PDF bill details into Excel and spend days hunting for mismatched entries.',
    practicalFix:
      'Pull invoice totals and GST numbers into a table for quick review and flag mismatched amounts early.',
    dailyTasks: [
      'PDF invoice to Excel row extraction',
      'Bank & ledger mismatch checks',
      'Simple monthly expense summaries',
    ],
    accentHex: '#34D399',
    accentColorNum: 0x34d399,
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to book a demo for Finance & Accounts AI workflows.",
    ),
  },
  {
    id: 'sales',
    name: 'Sales',
    shortLabel: 'Sales',
    painPoint:
      'Customer enquiries wait hours while reps format price quotes, write meeting notes, and type follow-ups.',
    practicalFix:
      'Draft clean quote emails and call follow-ups from your approved price list in two minutes.',
    dailyTasks: [
      'Customer quote & proposal drafts',
      'Call notes & next-step recaps',
      'Polite payment & deal follow-ups',
    ],
    accentHex: '#FB923C',
    accentColorNum: 0xfb923c,
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to book a demo for Sales AI workflows.",
    ),
  },
  {
    id: 'proc',
    name: 'Procurement',
    shortLabel: 'Procurement',
    painPoint:
      'Buyers open 4–5 vendor PDFs side by side to compare unit rates, GST, and delivery dates manually.',
    practicalFix:
      'Put all vendor quotes into one clean comparison table so buyers spot the best terms right away.',
    dailyTasks: [
      'Vendor quote comparison tables',
      'PO & delivery follow-up emails',
      'Vendor rate-change summaries',
    ],
    accentHex: '#60A5FA',
    accentColorNum: 0x60a5fa,
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to book a demo for Procurement AI workflows.",
    ),
  },
  {
    id: 'mkt',
    name: 'Marketing',
    shortLabel: 'Marketing',
    painPoint:
      'Teams spend half a day writing product posts, brochures, and replies to customer reviews from scratch.',
    practicalFix:
      'Turn product sheets and real customer feedback into ready-to-edit posts, flyers, and replies.',
    dailyTasks: [
      'Product brochure & post drafts',
      'Customer review & feedback summaries',
      'Event & email campaign copy',
    ],
    accentHex: '#FB7185',
    accentColorNum: 0xfb7185,
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to book a demo for Marketing AI workflows.",
    ),
  },
  {
    id: 'hr',
    name: 'Human Resources',
    shortLabel: 'HR',
    painPoint:
      'HR replies to the same leave, policy, and payroll questions daily while job posts and onboarding wait.',
    practicalFix:
      'Draft clear policy answers from your HR handbook and prepare new-joiner checklists in minutes.',
    dailyTasks: [
      'Clear leave & policy replies',
      'Job descriptions & interview questions',
      'New-joiner onboarding checklists',
    ],
    accentHex: '#A78BFA',
    accentColorNum: 0xa78bfa,
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to book a demo for HR AI workflows.",
    ),
  },
  {
    id: 'custom',
    name: 'Custom & Cross-Team',
    shortLabel: 'Cross-Team',
    painPoint:
      'Work slows down when files pass between Sales, Accounts, and Operations with missing details.',
    practicalFix:
      'Train mixed teams together on your own company Excel files, emails, and templates with one checklist.',
    dailyTasks: [
      'Built on your actual office files',
      'Clean cross-team handover templates',
      'Safe rules for handling client data',
    ],
    accentHex: '#22D3EE',
    accentColorNum: 0x22d3ee,
    whatsappUrl: WHATSAPP_DEMO_URL,
  },
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'business',
    title: 'Understanding the Business',
    audience: 'Step 01 · Discovery',
    points: [
      'Map where your teams lose hours to manual work and slow handovers',
      'Review real company documents, reports, and daily workflows',
      'Set practical data-safety rules before anyone starts using AI',
    ],
    ctaLabel: 'Book Demo on WhatsApp',
    whatsappUrl: WHATSAPP_DEMO_URL,
  },
  {
    id: 'role',
    title: 'Role-Based Training',
    audience: 'Step 02 · Hands-on practice',
    points: [
      'Practice on real spreadsheets, emails, and tasks specific to each role',
      'Plain-English workflows—no coding or technical background needed',
      'Ready-to-use prompt templates staff can apply immediately',
    ],
    ctaLabel: 'Book Demo on WhatsApp',
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to book a Role-Based AI Training demo.",
    ),
  },
  {
    id: 'department',
    title: 'Function-Wise Adoption',
    audience: 'Step 03 · Team rollout',
    points: [
      'Tailored adoption across Finance, Sales, Operations, HR, and Procurement',
      'Clear approved-tool guidance for managers and IT teams',
      'Delivered on-site at your office or live online across locations',
    ],
    ctaLabel: 'Book Demo on WhatsApp',
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to discuss Function-Wise AI Adoption on WhatsApp.",
    ),
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Will AI replace our employees or cut jobs?',
    answer:
      'No. AI handles routine tasks like drafting and formatting so your team can focus on decisions and clients.',
  },
  {
    question: 'Does our team need coding or technical skills?',
    answer:
      'No. Training is in plain English using everyday tools like emails, spreadsheets, and documents.',
  },
  {
    question: 'How do we keep confidential company data safe?',
    answer:
      'We use your approved tools and teach staff what company data never to share with public AI.',
  },
  {
    question: 'How quickly will teams see results after training?',
    answer:
      'Most teams start noticing steady time savings as they apply the workflows in their regular day-to-day tasks.',
  },
];
