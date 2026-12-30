import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import Title from '../components/Title.jsx'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'
import { useMotionOn } from '../hooks/motionContext.js'
import { profile } from '../data/profile.js'
import { education } from '../data/experience.js'
import { focusAreas } from '../data/skills.js'

function Word({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

// Teks menyala kata demi kata mengikuti scroll.
function ScrollText({ text }) {
  const ref = useRef(null)
  const on = useMotionOn()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className="font-head text-2xl leading-snug sm:text-3xl">
      {on ? words.map((w, i) => <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>) : text}
    </p>
  )
}

const colors = ['bg-blue text-white', 'bg-green text-white', 'bg-sky text-ink', 'bg-ink text-white']

export default function About({ onPickFocus }) {
  return (
    <section id="about" aria-labelledby="about-title" className="overflow-x-clip bg-white py-20 md:py-28">
      <div className="wrap">
        <Title id="about-title">Get to know me</Title>
        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.35fr_1fr]">
          <div className="space-y-8">{profile.about.map((p) => <ScrollText key={p} text={p} />)}</div>

          {/* Profil dalam bentuk class diagram, salah satu artefak yang ia buat */}
          <Reveal from={{ x: 60, rotate: 4 }} className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-2xl border-2 border-ink bg-white shadow-[10px_10px_0_var(--color-leaf)]">
              <h3 className="border-b-2 border-ink bg-blue px-6 py-4 text-center text-2xl text-white">{profile.name}</h3>
              <dl className="space-y-3 border-b-2 border-ink px-6 py-5">
                {education.map((e) => (
                  <div key={e.school} className="flex gap-3">
                    <dt><Icon name="check" className="mt-1 size-5 text-green" /><span className="sr-only">Pendidikan</span></dt>
                    <dd><span className="block font-bold">{e.school}</span><span className="text-soft">Lulusan {e.major}</span></dd>
                  </div>
                ))}
              </dl>
              <ul aria-label="Kemampuan utama" className="space-y-1 px-6 py-5 font-head text-lg text-blue">
                <li>+ analisisKebutuhan()</li><li>+ rancangSistem()</li><li>+ desainAntarmuka()</li>
              </ul>
            </div>
          </Reveal>
        </div>

        <h3 className="mt-24 mb-6 text-3xl">Fokus kompetensi</h3>
        <ul className="flex flex-col gap-3 md:h-72 md:flex-row">
          {focusAreas.map((f, i) => (
            <Reveal as="li" key={f.title} delay={i * 0.1} className="focus-panel md:min-w-0">
              <button type="button" onClick={() => onPickFocus(f.filter)} data-cursor="Lihat"
                className={`group flex h-full w-full cursor-pointer flex-col justify-between gap-6 rounded-3xl p-6 text-left ${colors[i]}`}>
                <Icon name="arrow" className="size-10 self-end transition-transform duration-300 group-hover:rotate-45" />
                <span>
                  <span className="block font-head text-2xl font-bold">{f.title}</span>
                  <span className="mt-2 block">{f.text}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
