/* Renders a row of circular social icons from data/content.ts.
   - `className` sets the list variant (e.g. "socials" or "socials socials--sm")
   - `only` optionally limits/orders which socials to show (used by the footer) */
import { socials, type SocialKey } from '@/data/content';
import Icon from './Icon';

export default function SocialLinks({
  className = 'socials',
  only,
  ariaLabel = 'Social links',
}: {
  className?: string;
  only?: SocialKey[];
  ariaLabel?: string;
}) {
  const items = only
    ? only
        .map((key) => socials.find((s) => s.key === key))
        .filter((s): s is (typeof socials)[number] => Boolean(s))
    : socials;

  return (
    <ul className={className} role="list" aria-label={ariaLabel}>
      {items.map((s) => (
        <li key={s.key}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
            <Icon name={s.key} />
          </a>
        </li>
      ))}
    </ul>
  );
}
