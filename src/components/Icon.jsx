import { ArrowUpRight, Check, Copy, FileText, Mail, Menu, Move, Pause, Play, RotateCcw, X } from 'lucide-react'

// Lucide tidak menyediakan logo merek, jadi tiga ikon sosial digambar sendiri.
const brand = (paths) => ({ className = 'size-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">{paths}</svg>
)

const icons = {
  mail: Mail, file: FileText, menu: Menu, close: X, copy: Copy, check: Check, arrow: ArrowUpRight, move: Move, reset: RotateCcw, pause: Pause, play: Play,
  linkedin: brand(<><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 11v6M8 7.5v.01M12 17v-6m0 2.5c0-3.5 5-3.5 5 0V17" /></>),
  instagram: brand(<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7v.01" /></>),
  github: brand(<path d="M9 20c-4.5 1.4-4.5-2.2-6-2.7M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />),
}

export default function Icon({ name, className = 'size-5' }) {
  const Glyph = icons[name]
  return <Glyph className={className} aria-hidden="true" />
}
