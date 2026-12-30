import { useRef } from 'react'
import { motion, useScroll } from 'motion/react'
import Title from '../components/Title.jsx'
import Reveal from '../components/Reveal.jsx'
import { work, organizations } from '../data/experience.js'

const all = [...work.map((w) => ({ ...w, type: 'Kerja' })), ...organizations.map((o) => ({ ...o, type: 'Organisasi' }))]
// Dikelompokkan menurut tahun (tahun akhir periode), terbaru di atas.
const years = [...new Set(all.map((e) => e.period.slice(-4)))].sort((a, b) => b - a)

export default function Experience({ onOpenProject }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.7'] })
  return (
    <section id="experience" aria-labelledby="experience-title" className="overflow-x-clip bg-mist py-20 md:py-28">
      <div className="wrap">
        <Title id="experience-title">Experience</Title>
        <p className="mt-3 flex flex-wrap gap-5 text-lg text-soft">
          <span className="flex items-center gap-2"><i className="size-3 rounded-full bg-blue" />Pengalaman kerja</span>
          <span className="flex items-center gap-2"><i className="size-3 rounded-sm bg-green" />Organisasi & kepanitiaan</span>
        </p>
        <div ref={ref} className="relative mt-14">
          <div aria-hidden="true" className="absolute top-0 bottom-0 left-1.5 w-1 rounded bg-sky md:left-56">
            <motion.div style={{ scaleY: scrollYProgress }} className="h-full w-full origin-top rounded bg-orange" />
          </div>
          {years.map((year) => (
            <div key={year} className="grid gap-4 pb-14 pl-8 last:pb-0 md:grid-cols-[12rem_1fr] md:gap-20 md:pl-0">
              <h3 className="self-start text-6xl text-blue md:sticky md:top-28 md:text-7xl">{year}</h3>
              <ol className="grid gap-4 lg:grid-cols-2">
                {all.filter((e) => e.period.endsWith(year)).map((e, i) => (
                  <Reveal as="li" key={e.place} delay={i * 0.1} from={{ x: 50 }} className={`relative ${e.type === 'Kerja' ? 'lg:col-span-2' : ''}`}>
                    <article className={`h-full rounded-2xl p-6 transition-transform duration-300 hover:-rotate-1 ${e.type === 'Kerja' ? 'bg-blue text-white' : 'border-2 border-green bg-white'}`}>
                      <p className={`text-sm font-bold ${e.type === 'Kerja' ? 'text-sky' : 'text-green'}`}>{e.type}, <time>{e.period}</time></p>
                      <h4 className="mt-1 text-2xl">{e.place}</h4>
                      <p className="font-bold">{e.role}</p>
                      {e.description && <p className="mt-3 max-w-xl text-sky">{e.description}</p>}
                      {e.projectId && <button type="button" onClick={() => onOpenProject(e.projectId)} className="btn mt-4 bg-white text-blue">Lihat karya</button>}
                    </article>
                  </Reveal>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
