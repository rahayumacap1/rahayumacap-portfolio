import { useState } from 'react'
import { navLinks, profile } from '../data/profile.js'
import { useActiveSection } from '../hooks/useActiveSection.js'
import Icon from './Icon.jsx'

const ids = navLinks.map((l) => l.toLowerCase())

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)
  return (
    <header className="sticky top-0 z-40 border-b border-sky bg-white/95 backdrop-blur" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <nav aria-label="Navigasi utama" className="wrap flex h-18 items-center justify-between">
        <a href="#home" className="font-head text-2xl font-bold text-blue" onClick={() => setOpen(false)}>
          {profile.name}<span className="ml-1 inline-block size-2.5 rounded-full bg-orange" />
        </a>
        <button type="button" className="grid size-11 cursor-pointer place-items-center rounded-full bg-mist lg:hidden"
          aria-expanded={open} aria-controls="menu" aria-label={open ? 'Tutup menu' : 'Buka menu'} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <ul id="menu" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-1 border-b border-sky bg-white p-4 lg:static lg:flex lg:flex-row lg:border-0 lg:p-0`}>
          {navLinks.map((label) => {
            const on = active === label.toLowerCase()
            return (
              <li key={label}>
                <a href={`#${label.toLowerCase()}`} aria-current={on ? 'true' : undefined} onClick={() => setOpen(false)}
                  className={`block rounded-full px-4 py-2 transition-colors ${on ? 'bg-blue text-white' : 'hover:bg-sky'}`}>{label}</a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
