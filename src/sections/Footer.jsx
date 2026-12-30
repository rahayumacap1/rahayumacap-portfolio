import { navLinks, profile } from '../data/profile.js'
import SocialLinks from '../components/SocialLinks.jsx'

export default function Footer() {
  return (
    <footer className="bg-ink pt-12 pb-24 text-white">
      <div className="wrap space-y-8">
        <p aria-hidden="true" className="font-head text-[clamp(3rem,13.5vw,10rem)] leading-none font-bold whitespace-nowrap text-blue">{profile.name}</p>
        <div className="flex flex-wrap items-center justify-between gap-6">
          <p className="font-head text-2xl font-bold">{profile.name}</p>
          <SocialLinks />
        </div>
        <nav aria-label="Navigasi footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((l) => <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-orange">{l}</a></li>)}
          </ul>
        </nav>
        <p className="border-t border-white/20 pt-6 text-sky">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
