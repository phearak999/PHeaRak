/* Maps the short string keys used in data/content.ts to react-icons
   components (Font Awesome 6 - the same icon set the original site used).
   These are plain SVG components, so they render fine in Server Components. */
import type { IconType } from 'react-icons';
import {
  // Brands (socials)
  FaFacebookF, FaInstagram, FaYoutube, FaTelegram, FaXTwitter,
  FaRedditAlien, FaLinkedinIn, FaWhatsapp, FaGithub, FaTiktok,
  // Solid (UI + section icons)
  FaGraduationCap, FaAnchor, FaAward, FaUsersGear,
  FaCompassDrafting, FaLaptopCode, FaPeopleArrows,
  FaBuildingCircleCheck, FaCubes, FaPlus, FaLock,
  FaCertificate, FaCheck, FaPhone, FaEnvelope, FaLocationDot,
  FaDownload, FaPaperPlane, FaArrowUp, FaAngleRight,
} from 'react-icons/fa6';

const ICONS: Record<string, IconType> = {
  // socials
  facebook: FaFacebookF,
  instagram: FaInstagram,
  youtube: FaYoutube,
  telegram: FaTelegram,
  x: FaXTwitter,
  reddit: FaRedditAlien,
  linkedin: FaLinkedinIn,
  whatsapp: FaWhatsapp,
  github: FaGithub,
  tiktok: FaTiktok,
  // chips
  'graduation-cap': FaGraduationCap,
  anchor: FaAnchor,
  award: FaAward,
  'users-gear': FaUsersGear,
  // skills
  'drafting-compass': FaCompassDrafting,
  'laptop-code': FaLaptopCode,
  'people-arrows': FaPeopleArrows,
  // projects
  'building-circle-check': FaBuildingCircleCheck,
  cubes: FaCubes,
  plus: FaPlus,
  lock: FaLock,
  // education / certs
  certificate: FaCertificate,
  check: FaCheck,
  // contact + misc
  phone: FaPhone,
  envelope: FaEnvelope,
  'location-dot': FaLocationDot,
  download: FaDownload,
  'paper-plane': FaPaperPlane,
  'arrow-up': FaArrowUp,
  'angle-right': FaAngleRight,
};

export default function Icon({
  name,
  className,
  title,
}: {
  name: string;
  className?: string;
  title?: string;
}) {
  const Cmp = ICONS[name];
  if (!Cmp) return null;
  return <Cmp className={className} title={title} aria-hidden />;
}
