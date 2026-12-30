import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import SocialLinks from '../components/SocialLinks.jsx'
import Diagram from '../components/Diagram.jsx'
import { useMotionOn } from '../hooks/motionContext.js'
import { profile } from '../data/profile.js'

function Roles() {
  const on = useMotionOn()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!on) { setI(0); return }
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600)
    return () => clearInterval(t)
  }, [on])
  return (
    <p className="mt-5 flex min-h-20 items-start font-head text-2xl sm:min-h-14 sm:text-3xl">
      <span className="sr-only">{profile.title}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={i} aria-hidden="true" className="inline-block -rotate-1 rounded-lg bg-green px-4 py-1 text-white"
          initial={{ opacity: 0, y: 16, rotate: 3 }} animate={{ opacity: 1, y: 0, rotate: -1 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.28 }}>
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </p>
  )
}

export default function Hero({ onPick }) {
  const on = useMotionOn()
  const [first, ...rest] = profile.name.split(' ')
  const line = (delay) => on ? { initial: { y: '110%' }, animate: { y: 0 }, transition: { delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] } } : {}
  return (
    <section id="home" aria-labelledby="home-title" className="canvas relative overflow-hidden">
      <span aria-hidden="true" className="aurora -top-32 -left-32 size-[30rem] bg-sky" />
      <span aria-hidden="true" className="aurora right-0 bottom-0 size-[26rem] bg-mint [animation-delay:-7s]" />
      <div className="wrap relative grid items-center gap-10 pt-10 pb-6 lg:grid-cols-[1.05fr_.95fr] lg:py-6">
        <div>
          <h1 id="home-title" aria-label={profile.name} className="text-[clamp(4.5rem,13vw,9.5rem)] lg:text-[clamp(4.5rem,min(10.5vw,17svh),9.5rem)] leading-[.88] text-blue">
            <span aria-hidden="true" className="block overflow-hidden pt-2 pb-1"><motion.span className="block" {...line(0.05)}>{first}</motion.span></span>
            <span aria-hidden="true" className="relative inline-block">
              <svg viewBox="0 0 300 40" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-[.32em] w-full text-orange">
                <motion.path d="M4 28C70 10 190 8 296 20" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round"
                  {...(on ? { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { delay: 0.9, duration: 0.8 } } : {})} />
              </svg>
              <span className="relative block overflow-hidden pb-2 text-ink"><motion.span className="block" {...line(0.2)}>{rest.join(' ')}</motion.span></span>
            </span>
          </h1>
          <Roles />
          <p className="max-w-md text-lg text-soft">{profile.subtitle}. {profile.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-accent shine">View Portfolio</a>
            <a href="#contact" className="btn btn-line bg-white">Contact Me</a>
          </div>
          <SocialLinks className="mt-5 text-blue" />
        </div>
        <Diagram onPick={onPick} />
      </div>
    </section>
  )
}
