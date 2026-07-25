/**
 * Single source of truth for every piece of text and every link on the site.
 * Edit this file to update the portfolio - the components read from it.
 *
 * Content mirrors the CV, which is sent on request rather than published.
 */

/* ------------------------------------------------------------------ types */

export type SocialId =
  | "facebook"
  | "instagram"
  | "youtube"
  | "telegram"
  | "x"
  | "reddit"
  | "linkedin"
  | "whatsapp"
  | "github"
  | "tiktok";

export type ChipIconId = "graduation" | "briefcase" | "trophy" | "users";

export type ServiceIconId =
  | "bolt"
  | "lightbulb"
  | "network"
  | "drafting"
  | "invoice"
  | "chart";

export type ProjectIconId = "building" | "cubes" | "anchor";

export interface NavLink {
  /** Section id, without the "#". Also used by the active-link observer. */
  id: string;
  label: string;
}

export interface SocialLink {
  id: SocialId;
  /**
   * Used to build the aria-label. There is deliberately no `href`: the profile
   * URLs are private, so nothing linkable ships in the bundle. The icons are
   * buttons that scroll to the contact form - see components/SocialLinks.tsx.
   */
  label: string;
}

export interface Chip {
  icon: ChipIconId;
  label: string;
}

export interface Skill {
  name: string;
  percent: number;
}

export interface Service {
  icon: ServiceIconId;
  title: string;
  description: string;
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  bullets: string[];
}

export interface Project {
  icon: ProjectIconId;
  title: string;
  /** Small badge above the description, e.g. "Team Leader". */
  tag?: string;
  description: string;
  tags: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  note: string;
}

export interface RankingEntry {
  year: string;
  place: string;
}

export interface Language {
  name: string;
  level: string;
}

/* ------------------------------------------------------------------- site */

export const site = {
  name: "Chhuon Phearak",
  title: "Chhuon Phearak - Electrical & MEP Engineer",
  tagline: "Electrical & MEP Design | Planning Professional",
  description:
    "Chhuon Phearak - Electrical and Electronics Engineer in Phnom Penh, Cambodia. Electrical and MEP design, DIALux Evo lighting, ELV systems, BOQ and cost estimation, planning and technical reporting.",
  /** Logo is split so "PHea" stays white and "Rak" takes the accent colour. */
  logo: { first: "PHea", accent: "Rak" },
  url: "https://www.chhuonphearak.com",
  locale: "en_US",
  // The CV is no longer published as a file. "Request CV" scrolls to the
  // contact form instead, so no PDF path exists in the markup or the bundle.
  photo: "/profile.jpg",
} as const;

export const navLinks: NavLink[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

/** Icon order is preserved from the original link row. */
export const socialLinks: SocialLink[] = [
  { id: "facebook", label: "Facebook" },
  { id: "instagram", label: "Instagram" },
  { id: "youtube", label: "YouTube" },
  { id: "telegram", label: "Telegram" },
  { id: "x", label: "X, formerly Twitter" },
  { id: "reddit", label: "Reddit" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "github", label: "GitHub" },
  { id: "tiktok", label: "TikTok" },
];

/** Shown under every icon row so the click behaviour is not a surprise. */
export const socialNote =
  "Social profiles shared on request - message me below.";

/* ------------------------------------------------------------------- hero */

export const hero = {
  greeting: "Hey I'm",
  name: "PHeaRak",
  typewriterPrefix: "I'm a",
  roles: [
    "Electrical and Electronics Engineer",
    "2D Designer for MEP (Mechanical, Electrical, and Plumbing)",
    "3D Designer for Electrical and Plumbing Systems",
    "ELV (Extra Low Voltage) and Outdoor Dialux Lighting Designer",
    "Youtuber | Creator | Tech Enthusiast",
  ],
  intro:
    "I'm an Electrical and Electronics Engineering graduate of Norton University and Deputy Section Head at the Phnom Penh Autonomous Port, where I have worked for more than four years. I design electrical and MEP systems - from 2D and 3D layouts to ELV and outdoor lighting - alongside technical studies, procurement support and executive reporting. Off the clock, I create on YouTube and dive into science, gaming and anime.",
  primaryCta: "Hire me",
  secondaryCta: "Request CV",
  photoAlt: "Portrait of Chhuon Phearak",
} as const;

/* ------------------------------------------------------------------ about */

export const about = {
  sectionTitle: "About Me",
  topic: "Engineering Is My Passion",
  body: "I'm an Electrical and Electronics Engineering graduate of Norton University (Batch 22) with more than four years of professional experience at the Phnom Penh Autonomous Port as Deputy Section Head of the Planning and Statistics Office. I climbed from 5th to 1st in my class across five years, and I combine hands-on technical design with real planning, procurement and coordination experience. I work equally well independently and as a team leader, I learn fast, and I care about accuracy and clear documentation.",
  chips: [
    { icon: "graduation", label: "5 Years Engineering Study" },
    { icon: "briefcase", label: "4+ Years at PPAP" },
    { icon: "trophy", label: "Ranked 1st in Final Year" },
    { icon: "users", label: "Thesis Team Leader" },
  ] as Chip[],
  strengthsTitle: "Core Strengths",
  strengths: [
    "Strong analytical research and problem-solving",
    "Effective independent work and team collaboration",
    "Leadership, communication and stakeholder coordination",
    "Fast learning, adaptability and continuous improvement",
    "Accuracy, confidentiality and professional responsibility",
  ],
  cta: "Request CV",
  photoAlt: "Chhuon Phearak, Electrical and MEP Engineer",
} as const;

/* ----------------------------------------------------------------- skills */

export const skills = {
  sectionTitle: "My Skills",
  topic: "Skills Reflect My Knowledge",
  body: "My toolkit runs from load calculations and protection sizing through to lighting simulation, drafting and cost estimation. I use them together on real projects, so the drawings, the numbers and the bill of quantities all agree with each other.",
  experienceNumber: "4+",
  experienceLabel: ["Years Of", "Experience"],
  items: [
    { name: "AutoCAD", percent: 90 },
    { name: "DIALux Evo", percent: 90 },
    { name: "Electrical Design & Calculation", percent: 85 },
    { name: "BOQ & Cost Estimation", percent: 85 },
    { name: "Microsoft Office & Project", percent: 90 },
    { name: "Revit MEP / BIM (in progress)", percent: 60 },
  ] as Skill[],
  note: "Also: power distribution and protection sizing, lighting design, plumbing and fire-fighting systems, Foxit PDF Editor, planning and statistics, procurement and SOP studies, reporting, research and development, team leadership and communication.",
} as const;

/* --------------------------------------------------------------- services */

export const services = {
  sectionTitle: "What I Do",
  items: [
    {
      icon: "bolt",
      title: "Electrical System Design",
      description:
        "Load estimation, transformer and generator sizing, and full distribution design from MDB and SDB down to final circuits.",
    },
    {
      icon: "lightbulb",
      title: "Lighting Design with DIALux Evo",
      description:
        "Indoor and outdoor lighting calculations and simulations to meet standard lux levels.",
    },
    {
      icon: "network",
      title: "ELV & Low Current Systems",
      description:
        "Extra low voltage system layouts and coordination for modern buildings.",
    },
    {
      icon: "drafting",
      title: "MEP 2D & 3D Drafting",
      description:
        "AutoCAD drawings and Revit MEP models for mechanical, electrical, plumbing and fire-fighting systems.",
    },
    {
      icon: "invoice",
      title: "BOQ & Cost Estimation",
      description:
        "Detailed bills of quantity, material take-off, RFQs, quotation comparison and procurement studies.",
    },
    {
      icon: "chart",
      title: "Planning & Technical Reporting",
      description:
        "Corporate plans, statistics, SOP studies, executive submissions and clear technical documentation.",
    },
  ] as Service[],
} as const;

/* ------------------------------------------------------------- experience */

export const experience = {
  sectionTitle: "Experience",
  items: [
    {
      role: "Deputy Section Head - Planning & Statistics Office",
      org: "Phnom Penh Autonomous Port (PPAP), Planning & Marketing Department",
      period: "Apr 2022 - Present",
      bullets: [
        "Prepare corporate plans, technical studies, procurement documents, reports and executive submissions.",
        "Coordinate RFQs, specifications, quotation requests, cost comparisons, supplier meetings and technical evaluations.",
        "Conduct detailed studies and standard operating procedures (SOPs) for heavy-machinery procurement.",
        "Support port infrastructure, heavy machinery, hydrographic and IT-related assignments, including GPS-based systems.",
        "Manage office communications and confidential records, including the office Telegram channel.",
        "Formally commended by management for diligence, reliability and strong inter-departmental cooperation.",
      ],
    },
  ] as ExperienceItem[],
} as const;

/* --------------------------------------------------------------- projects */

export const projects = {
  sectionTitle: "Projects",
  items: [
    {
      icon: "building",
      title: "Final-Year Thesis - ANATA Residence",
      tag: "Team Leader",
      description:
        "Full electrical and MEP design for a high-rise residential development - load estimation, transformer and generator sizing, distribution hierarchy (MDB, SDB, DB, final circuits), cable sizing, voltage-drop and short-circuit calculations, protection selection to IEC and Schneider Electric standards, lighting design (DIALux Evo), water pumps, lifts, earthing and lightning protection, plus BOQ and final presentation.",
      tags: ["MEP", "Electrical Design", "DIALux Evo", "IEC", "Schneider", "BOQ"],
    },
    {
      icon: "cubes",
      title: "BIM MEP Coordination",
      tag: "In progress 2026",
      description:
        "Revit MEP modelling of HVAC, electrical, plumbing and fire-fighting systems, coordination and Navisworks clash detection, quantity take-off (BOQ), shop drawings and Revit family creation.",
      tags: ["Revit MEP", "BIM", "Navisworks", "BOQ", "Shop Drawings"],
    },
    {
      icon: "anchor",
      title: "PPAP Technical Studies",
      tag: "Ongoing",
      description:
        "Port infrastructure, heavy machinery and hydrographic equipment studies - specifications, technical and commercial comparisons, and procurement documentation supporting management decisions.",
      tags: ["Port Infrastructure", "Heavy Machinery", "Hydrographic", "Procurement"],
    },
  ] as Project[],
} as const;

/* -------------------------------------------- education and certifications */

export const education = {
  sectionTitle: "Education & Certifications",
  educationTitle: "Education",
  certificationsTitle: "Certifications",
  items: [
    {
      degree: "B.Eng. in Electrical & Electronics Engineering",
      school: "Norton University, Faculty of Sciences",
      // TODO: confirm the graduation year - change "2026" here if the official
      // date on your certificate differs.
      period: "2022 - 2026",
      note: "Batch 22. Thesis team leader. Class Monitor (Years 3-5) and Sub-Class Monitor (Years 1-2).",
    },
    {
      degree: "BIM MEP Training",
      school: "Revit MEP, Navisworks and shop drawings",
      period: "In progress 2026",
      note: "Revit MEP modelling, coordination, Navisworks clash detection, BOQ, shop drawings and Revit family creation.",
    },
    {
      degree: "Upper Secondary Education Diploma (Bac II)",
      school: "Ministry of Education, Youth and Sport",
      period: "Graduated 2021",
      note: "Grade B, total score 96.846.",
    },
  ] as EducationItem[],
  rankingTitle: "Academic Ranking",
  ranking: [
    { year: "Y1", place: "5th" },
    { year: "Y2", place: "3rd" },
    { year: "Y3", place: "2nd" },
    { year: "Y4", place: "2nd" },
    { year: "Y5", place: "1st" },
  ] as RankingEntry[],
  languagesTitle: "Languages",
  languages: [
    { name: "Khmer", level: "Native" },
    { name: "English", level: "Professional working proficiency" },
  ] as Language[],
  certifications: [
    "Fundamentals of Electrical Design (2025)",
    "DIALux Evo, BOQ & Electrical Calculation and Design - Norton University",
    "Advanced DIALux Evo & ELV Systems",
    "Legrand Electrical Solutions - Distribution Panel & Protection Sizing (2026)",
    "TEM Intensive Technology Seminars - Plumbing, Fire Alarm & Fire-Fighting",
    "The AI Foundations - Prompt Engineering & Generative AI (2026)",
    "Electrical and MEP - selected professional courses (2023 - 2026)",
  ],
  certificationsMore: "...and more.",
} as const;

/* ---------------------------------------------------------------- contact */

export const contact = {
  sectionTitle: "Contact Me",
  topic: "Have a Project or an Opportunity?",
  body: "I'm open to electrical and MEP engineering and planning roles. Send me a message and I'll get back to you.",
  phone: "+855 76 678 3369",
  phoneLabel: "Phone / Telegram",
  // No Telegram URL here on purpose - the profile is private, like the social
  // icons. The number stays visible as a contact detail but links nowhere.
  email: "jessnophearak@gmail.com",
  location: "Phnom Penh, Cambodia",
  cvNote:
    "CV available on request - send me a message and I'll email it to you.",
  cta: "Let's Chat",
  // TODO: replace YOUR_FORM_ID with your real Formspree form id.
  formspreeEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
} as const;

/* ----------------------------------------------------------------- footer */

export const footer = {
  tagline: "Chhuon Phearak - Electrical & MEP Engineer, Phnom Penh, Cambodia",
  quickLinksTitle: "Quick Links",
  socialTitle: "Find Me",
  copyright: "© 2026 Chhuon Phearak. All Rights Reserved.",
} as const;
