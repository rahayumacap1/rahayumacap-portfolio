import { motion } from 'motion/react'
import Title from '../components/Title.jsx'
import Showcase from '../components/Showcase.jsx'
import ProjectPanel from '../components/ProjectPanel.jsx'
import ProjectRows from '../components/ProjectRows.jsx'
import { filters, projects } from '../data/projects.js'

export default function Projects({ filter, onFilter, onOpenProject }) {
  const shown = projects.filter((p) => filter === 'Semua' || p.filters.includes(filter))
  const visual = shown.filter((p) => p.cover)
  const others = shown.filter((p) => !p.cover)
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-white py-20 md:py-28">
      <div className="wrap">
        <Title id="projects-title">Selected projects</Title>
        <p className="mt-3 text-lg text-soft">Karya di bidang analisis sistem, UI/UX, web, dan desain.</p>
        <div className="mt-10"><Showcase projects={projects} onOpen={onOpenProject} /></div>
        <div role="group" aria-label="Saring proyek" className="mb-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => onFilter(f)}
              className={`relative min-h-11 cursor-pointer rounded-full px-5 transition-colors ${filter === f ? 'text-white' : 'bg-mist hover:bg-sky'}`}>
              {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-blue" />}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
        <div key={filter}>
          {visual.map((p, i) => <ProjectPanel key={p.id} project={p} index={i} total={visual.length} onOpen={onOpenProject} />)}
          {others.length > 0 && (
            <div className="relative pt-10">
              <h3 className="mb-6 text-3xl">{visual.length ? 'Karya lainnya' : 'Karya'}</h3>
              <ProjectRows items={others} onOpen={onOpenProject} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
