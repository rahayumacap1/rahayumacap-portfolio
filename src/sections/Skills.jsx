import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import Title from '../components/Title.jsx'
import Reveal from '../components/Reveal.jsx'
import { useMotionOn } from '../hooks/motionContext.js'
import { hardSkills, softSkills, toolGroups } from '../data/skills.js'

const tilt = ['-rotate-3', 'rotate-2', '-rotate-1', 'rotate-3', '-rotate-2', 'rotate-1', '-rotate-3']
const pill = ['bg-white text-blue', 'bg-ember text-white', 'bg-sky text-ink', 'bg-white text-green', 'bg-ink text-white', 'bg-mint text-ink', 'bg-white text-ink']

// Tools berputar mengelilingi pusat; tiap cincin = satu kelompok.
function Orbit({ active }) {
  return (
    <div aria-hidden="true" className="orbit relative mx-auto hidden aspect-square w-full max-w-md md:block">
      {toolGroups.map((g, ring) => {
        const size = [42, 69, 96][ring]
        return (
          <div key={g.label} className={`absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 transition-opacity ${active === null || active === ring ? '' : 'opacity-25'}`} style={{ width: `${size}%` }}>
            <div className="orbit-ring relative h-full w-full rounded-full border border-white/40" style={{ animationDuration: `${30 + ring * 14}s`, animationDirection: ring % 2 ? 'reverse' : 'normal' }}>
              {g.tools.map((tool, i) => {
                const a = (i / g.tools.length) * Math.PI * 2 + ring
                return (
                  <span key={tool} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}>
                    <span className="orbit-label block rounded-full bg-white px-3 py-1 text-xs font-bold whitespace-nowrap text-ink shadow-md" style={{ animationDuration: `${30 + ring * 14}s`, animationDirection: ring % 2 ? 'normal' : 'reverse' }}>{tool.replace('Microsoft ', '').replace('Visual Studio Code', 'VS Code')}</span>
                  </span>
                )
              })}
            </div>
          </div>
        )
      })}
      <span className="absolute top-1/2 left-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-orange font-head text-xl font-bold text-ink">Tools</span>
    </div>
  )
}

export default function Skills() {
  const box = useRef(null)
  const on = useMotionOn()
  const [active, setActive] = useState(null)
  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-blue py-16 text-white md:py-24">
      <div className="wrap">
        <Title id="skills-title">Skills & Expertise</Title>

        <h3 className="sr-only">Hard skills</h3>
        <ul className="mt-12 border-t border-white/30">
          {hardSkills.map((s, i) => (
            <Reveal as="li" key={s} from={{ x: i % 2 ? 80 : -80 }} className="border-b border-white/30">
              <span className="skill-row block py-4 font-head text-3xl font-bold sm:text-5xl lg:text-6xl">{s}</span>
            </Reveal>
          ))}
        </ul>

        <div className="mt-20 grid items-center gap-12 md:grid-cols-2">
          <div>
            <h3 className="text-3xl">Tools</h3>
            <dl className="mt-6 space-y-5">
              {toolGroups.map((g, i) => (
                <div key={g.label} onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)} className="rounded-2xl border border-white/30 p-4 hover:border-orange hover:bg-deep">
                  <dt className="font-head text-lg text-sky">{g.label}</dt>
                  <dd className="mt-1">{g.tools.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Orbit active={active} />
        </div>

        <h3 className="mt-20 text-3xl">Soft skills</h3>
        <p className="mt-1 text-sky">Silakan geser dan susun sesuka Anda.</p>
        <div ref={box} className="relative mt-5 rounded-3xl border-2 border-dashed border-white/40 bg-deep px-5 py-10">
          <ul className="flex flex-wrap justify-center gap-4">
            {softSkills.map((s, i) => (
              <motion.li key={s} drag dragConstraints={box} dragElastic={0.2} dragMomentum={on} whileDrag={{ scale: 1.12, zIndex: 10 }} whileHover={on ? { y: -6 } : undefined}
                initial={on ? { opacity: 0, y: -120 } : false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ type: 'spring', bounce: 0.55, delay: i * 0.08 }}
                data-cursor="Geser" className="cursor-grab touch-none select-none active:cursor-grabbing">
                <span className={`block rounded-full px-6 py-3 font-head text-xl font-bold ${tilt[i]} ${pill[i]}`}>{s}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
