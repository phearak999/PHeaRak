/* ==============================================================
   content.ts - EDIT EVERYTHING HERE
   --------------------------------------------------------------
   All text, the typing roles, and every link live in this one
   file. Components import from it, so you can update the whole
   site without touching any component code.

   Icons are referenced by short string keys (e.g. "youtube").
   The key -> icon mapping lives in components/Icon.tsx.
   ============================================================== */

export type SocialKey =
  | 'facebook' | 'instagram' | 'youtube' | 'telegram' | 'x'
  | 'reddit' | 'linkedin' | 'whatsapp' | 'github' | 'tiktok';

export interface SocialLink {
  key: SocialKey;
  label: string;
  href: string;
}

export interface NavItem { id: string; label: string; }
export interface Chip { icon: string; label: string; }
export interface SkillGroup { icon: string; title: string; skills: string[]; }
export interface ExperienceItem { role: string; org: string; date: string; points: string[]; }
export interface Project {
  icon: string;
  badge?: string;
  badgeVariant?: 'default' | 'progress';
  title: string;
  description: string;
  tags: string[];
  linkLabel?: string;   // shown as a muted "Link coming soon" chip when there is no href
  href?: string;        // real link, if you have one
  placeholder?: boolean;
}
export interface EducationItem { title: string; org: string; date: string; note?: string; }
export interface Certification { title: string; meta?: string; }
export interface ContactInfo { icon: string; label: string; value: string; href?: string; }

/* -------------------------------------------------------------- */
/*  Site basics                                                   */
/* -------------------------------------------------------------- */
export const site = {
  name: 'Chhuon Phearak',
  logo: 'PHeaRak',
  role: 'Electrical & MEP Engineer',
  location: 'Phnom Penh, Cambodia',
  email: 'jessnophearak@gmail.com',
  phone: '076 678 3369',
  phoneHref: 'tel:+8550766783369',
  cvPath: '/CV_Chhuon_Phearak.pdf',
  photo: '/profile.jpg',
};

/* SEO / social preview (used by the Metadata API in app/layout.tsx) */
export const meta = {
  title: 'Chhuon Phearak - Electrical & MEP Engineer',
  description:
    'Chhuon Phearak (PHeaRak) - Electrical & Electronics Engineer and MEP designer ' +
    'in Phnom Penh, Cambodia. 2D and 3D MEP design, ELV and outdoor Dialux lighting, ' +
    'planning and procurement.',
  ogImage: '/profile.jpg',
};

/* -------------------------------------------------------------- */
/*  Navigation                                                    */
/* -------------------------------------------------------------- */
export const nav: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

/* -------------------------------------------------------------- */
/*  Hero                                                          */
/* -------------------------------------------------------------- */
export const hero = {
  greetingName: 'PHeaRak',
  // Roles that type and delete on a loop, in order.
  roles: [
    'Electrical and Electronics Engineer',
    '2D Designer for MEP (Mechanical, Electrical, and Plumbing)',
    '3D Designer for Electrical and Plumbing Systems',
    'ELV (Extra Low Voltage) and Outdoor Dialux Lighting Designer',
    'Youtuber | Creator | Researcher | Developer | Technology Enthusiast | Gamer | Anime Enthusiast',
  ],
  // Static summary read by screen readers (the typing text is aria-hidden).
  rolesSummary:
    'Electrical and Electronics Engineer, MEP 2D and 3D designer, ELV and outdoor ' +
    'Dialux lighting designer, and content creator.',
  intro:
    "I'm a final-year Electrical and Electronics Engineering student at Norton " +
    'University and a Deputy Section Head at the Phnom Penh Autonomous Port. I design ' +
    'electrical and MEP systems - from 2D and 3D layouts to ELV and outdoor lighting - ' +
    'and I love research, new technology and turning ideas into things that actually ' +
    'work. Off the clock, I create on YouTube and dive into science, gaming and anime.',
};

/* -------------------------------------------------------------- */
/*  Social links (used in hero, contact and footer)              */
/*  Order matters - this is the display order.                    */
/* -------------------------------------------------------------- */
export const socials: SocialLink[] = [
  { key: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/share/14hJZW4upBD/?mibextid=wwXIfr' },
  { key: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/phea_rak66' },
  { key: 'youtube', label: 'YouTube', href: 'https://youtube.com/@bslo_official?si=L46xZYZiIPmyz7l2' },
  { key: 'telegram', label: 'Telegram', href: 'https://t.me/PHeaRak770' },
  { key: 'x', label: 'X', href: 'https://x.com/godphearak' },
  { key: 'reddit', label: 'Reddit', href: 'https://www.reddit.com/u/PHea_Rak_770' },
  { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/chhuon-phearak-019b0337b' },
  { key: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/qr/XTIPP5C47C6MM1' },
  // TODO: replace YOUR_USERNAME with your real GitHub username (or remove this entry).
  { key: 'github', label: 'GitHub', href: 'https://github.com/YOUR_USERNAME' },
  // TODO: replace YOUR_USERNAME with your real TikTok username (or remove this entry).
  { key: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@YOUR_USERNAME' },
];

// Footer shows a compact subset of the socials (includes YouTube).
export const footerSocialKeys: SocialKey[] = ['facebook', 'instagram', 'youtube', 'telegram', 'linkedin'];

/* -------------------------------------------------------------- */
/*  About                                                         */
/* -------------------------------------------------------------- */
export const about = {
  paragraph:
    'I am a final-year Electrical and Electronics Engineering student at Norton ' +
    'University (Batch 22), consistently top-ranked in my department, with more than ' +
    'three years at the Phnom Penh Autonomous Port as Deputy Section Head - Planning ' +
    '& Statistics Office. I combine hands-on technical design with real planning, ' +
    'procurement and coordination experience. I work equally well independently and ' +
    'as a team leader, I learn fast, and I care about accuracy and clear documentation.',
  chips: [
    { icon: 'graduation-cap', label: '5 years engineering study' },
    { icon: 'anchor', label: '3+ years at PPAP' },
    { icon: 'award', label: 'Top-ranked every year' },
    { icon: 'users-gear', label: 'Team leader' },
  ] as Chip[],
};

/* -------------------------------------------------------------- */
/*  Skills                                                        */
/* -------------------------------------------------------------- */
export const skills: SkillGroup[] = [
  {
    icon: 'drafting-compass',
    title: 'Engineering & Design',
    skills: [
      'AutoCAD',
      'DIALux Evo (Advanced)',
      'Revit MEP / BIM (learning)',
      'Electrical design & calculation',
      'Lighting design',
      'Power distribution & protection sizing',
      'Plumbing & fire-fighting systems',
      'Bill of Quantity (BOQ)',
    ],
  },
  {
    icon: 'laptop-code',
    title: 'Tools & Software',
    skills: [
      'Microsoft Project',
      'Microsoft Word',
      'Microsoft Excel',
      'Microsoft PowerPoint',
      'Foxit PDF Editor',
    ],
  },
  {
    icon: 'people-arrows',
    title: 'Professional',
    skills: [
      'Planning & statistics',
      'Procurement & SOP studies',
      'Reporting & documentation',
      'Team leadership',
      'Research & development',
      'Communication',
    ],
  },
];

/* -------------------------------------------------------------- */
/*  Experience                                                    */
/* -------------------------------------------------------------- */
export const experience: ExperienceItem[] = [
  {
    role: 'Deputy Section Head - Planning & Statistics Office',
    org: 'Phnom Penh Autonomous Port (PPAP) - Planning & Marketing Department',
    date: 'Apr 2022 - Present',
    points: [
      'Prepare and process official reports, technical studies and confidential files; support management on confidential and priority tasks.',
      'Conduct detailed studies and standard operating procedures (SOPs) for heavy-machinery procurement.',
      'Coordinate with the Hydrographic Department (channel dredging & maintenance, aids to navigation, topographic-hydrographic survey) and the IT Office, including GPS-based systems.',
      'Manage procurement communications - requesting quotations, arranging supplier meetings and supporting negotiations.',
      "Administer the office's Telegram channel for planning and statistics coordination.",
      'Formally commended by management for diligence, reliability and strong inter-departmental cooperation.',
    ],
  },
];

/* -------------------------------------------------------------- */
/*  Projects                                                      */
/* -------------------------------------------------------------- */
export const projects: Project[] = [
  {
    icon: 'building-circle-check',
    badge: 'Team Leader',
    title: 'Final-Year Thesis - Electrical Power Supply System for a 25-Storey High-Rise',
    description:
      'Led the team designing the complete MEP electrical system - load estimation, ' +
      'transformer and generator sizing, and the full distribution hierarchy ' +
      '(MDB, SDB, DB, final circuits). Performed cable sizing, voltage-drop and ' +
      'short-circuit calculations, and selected protection devices to IEC and ' +
      'Schneider Electric standards. Covered lighting design (DIALux Evo), water-pump ' +
      'and lift systems, and earthing & lightning protection.',
    tags: ['MEP', 'Electrical Design', 'DIALux Evo', 'IEC', 'Schneider'],
    linkLabel: 'Link coming soon',
  },
  {
    icon: 'cubes',
    badge: 'In progress',
    badgeVariant: 'progress',
    title: 'BIM MEP Coordination',
    description:
      'Revit MEP modelling of HVAC, electrical, plumbing and fire-fighting systems, ' +
      'clash detection and coordination (Navisworks), quantity take-off (BOQ) and ' +
      'shop drawings.',
    tags: ['Revit MEP', 'BIM', 'Navisworks', 'BOQ'],
    linkLabel: 'Link coming soon',
  },
  {
    icon: 'plus',
    title: 'Coming soon',
    description: 'A new project will go here - I will add the next one soon.',
    tags: ['Placeholder'],
    placeholder: true,
  },
];

/* -------------------------------------------------------------- */
/*  Education & Certifications                                    */
/* -------------------------------------------------------------- */
export const education: EducationItem[] = [
  {
    title: 'B.Eng. in Electrical & Electronics Engineering',
    org: 'Norton University',
    date: '2021 - 2026',
    note: 'Consistently top-ranked; Class President (Years 3-5).',
  },
  {
    title: 'Upper Secondary Education Diploma (Bac II)',
    org: 'Grade B',
    date: '2021',
    note: 'Total score 96.846.',
  },
];

export const certifications: Certification[] = [
  { title: 'Fundamentals of Electrical Design', meta: '2025' },
  { title: 'DIALux Evo, BOQ & Electrical Calculation and Design', meta: 'Norton University' },
  { title: 'Advanced DIALux Evo & ELV Systems' },
  { title: 'Legrand Electrical Solutions - Distribution Panel & Protection Sizing', meta: '2026' },
  { title: 'TEM Intensive Technology Seminars - Plumbing, Fire Alarm & Fire-Fighting' },
  { title: 'The AI Foundations - Prompt Engineering & Generative AI', meta: '2026' },
];
export const certificationsMore = '...and more.';

/* -------------------------------------------------------------- */
/*  Contact                                                       */
/* -------------------------------------------------------------- */
export const contact = {
  info: [
    { icon: 'phone', label: 'Phone / Telegram', value: '076 678 3369', href: 'tel:+8550766783369' },
    { icon: 'envelope', label: 'Email', value: 'jessnophearak@gmail.com', href: 'mailto:jessnophearak@gmail.com' },
    { icon: 'location-dot', label: 'Location', value: 'Phnom Penh, Cambodia' },
  ] as ContactInfo[],
  // Client-side default: submit to Formspree. Replace YOUR_FORM_ID with your form id.
  // (Or switch to the server Route Handler at app/api/contact/route.ts using Resend.)
  formspreeAction: 'https://formspree.io/f/YOUR_FORM_ID',
};

/* -------------------------------------------------------------- */
/*  Footer                                                        */
/* -------------------------------------------------------------- */
export const footer = {
  roleLine: 'Electrical & MEP Engineer - Phnom Penh, Cambodia',
  copyright: '© 2026 Chhuon Phearak. All rights reserved.',
};
