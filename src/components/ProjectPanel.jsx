import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import Cover from './Cover.jsx'
import Icon from './Icon.jsx'
import { useMotionOn } from '../hooks/motionContext.js'

const themes = [
  { box: 'bg-blue text-white', art: 'bg-deep', chip: 'border-white/50', btn: 'bg-white text-blue' },
  { box: 'bg-green text-white', art: 'bg-leaf', chip: 'border-white/50', btn: 'bg-white text-green' },
  { box: 'bg-sky text-ink', art: 'bg-white', chip: 'border-ink/40', btn: 'bg-ink text-white' },
  { box: 'bg-ink text-white', art: 'bg-blue', chip: 'border-white/50', btn: 'bg-orange text-ink' },
]

// Panel besar yang menumpuk saat di-scroll; panel di bawahnya mengecil sedikit.
export default function ProjectPanel({ project, index, total, onOpen }) {
  const ref = useRef(null)
  const on = useMotionOn()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 100px', 'end 100px'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, index === total - 1 ? 1 : 0.93])
  const t = themes[index % themes.length]
  const flip = index % 2 === 1
  return (
    <div ref={ref} className="stack-item pb-8" style={{ '--i': index }}>
      <motion.article style={on ? { scale } : undefined} className={`group grid origin-top overflow-hidden rounded-[2rem] shadow-2xl shadow-ink/20 lg:h-[30rem] lg:grid-cols-2 ${t.box}`}>
        <div className={`h-72 sm:h-96 lg:h-full ${t.art} ${flip ? 'lg:order-2' : ''}`}><Cover project={project} /></div>
        <div className="flex flex-col justify-center p-7 sm:p-10">
          <p className="font-bold">{project.category}, {project.year}</p>
          <h3 className="mt-2 text-3xl sm:text-4xl">{project.title}</h3>
          <p className="mt-4 text-lg">{project.summary}</p>
          <ul aria-label="Teknologi" className="mt-5 flex flex-wrap gap-2">
            {project.tools.map((x) => <li key={x} className={`rounded-full border px-3 py-1 text-sm ${t.chip}`}>{x}</li>)}
          </ul>
          <button type="button" onClick={() => onOpen(project.id)} aria-haspopup="dialog" data-cursor="Buka" className={`btn mt-7 self-start ${t.btn}`}>
            Lihat detail<span className="sr-only"> {project.title}</span><Icon name="arrow" />
          </button>
        </div>
      </motion.article>
    </div>
  )
}
