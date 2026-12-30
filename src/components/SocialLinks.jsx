import { profile } from '../data/profile.js'
import Icon from './Icon.jsx'

const items = [
  { key: 'email', icon: 'mail', label: 'Email', href: `mailto:${profile.email}` },
  { key: 'linkedin', icon: 'linkedin', label: 'LinkedIn', href: profile.linkedin },
  { key: 'instagram', icon: 'instagram', label: 'Instagram', href: profile.instagram },
  { key: 'github', icon: 'github', label: 'GitHub', href: profile.github },
]

// Hanya kontak yang terisi yang ditampilkan, jadi tidak ada tautan kosong.
export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex gap-3 ${className}`}>
      {items.filter((i) => profile[i.key]).map((i) => (
        <li key={i.key}>
          <a href={i.href} aria-label={i.label} target={i.key === 'email' ? undefined : '_blank'} rel="noreferrer"
            className="grid size-11 place-items-center rounded-full border-2 border-current transition hover:-translate-y-0.5 hover:border-orange hover:bg-orange hover:text-ink">
            <Icon name={i.icon} />
          </a>
        </li>
      ))}
    </ul>
  )
}
