import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import Navbar from './components/Navbar.jsx'
import Cursor from './components/Cursor.jsx'
import Wave from './components/Wave.jsx'
import ProjectModal from './components/ProjectModal.jsx'
import { MotionToggle, ScrollProgress } from './components/MotionControls.jsx'
import Hero from './sections/Hero.jsx'
import Ribbon from './sections/Ribbon.jsx'
import About from './sections/About.jsx'
import Experience from './sections/Experience.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import Certificates from './sections/Certificates.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'
import { MotionOn } from './hooks/motionContext.js'
import { useMotion } from './hooks/useMotion.js'
import { useLenis } from './hooks/useLenis.js'
import { projects } from './data/projects.js'

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [filter, setFilter] = useState('Semua')
  const [motion, toggleMotion] = useMotion()
  const project = projects.find((p) => p.id === openId)
  const lenis = useLenis(motion, !!project)

  const pickFocus = (value) => {
    setFilter(value)
    const target = document.getElementById('projects')
    if (lenis.current) lenis.current.scrollTo(window.scrollY + target.getBoundingClientRect().top - 72, { force: true })
    else target.scrollIntoView()
  }

  return (
    <MotionOn.Provider value={motion}>
      <MotionConfig reducedMotion={motion ? 'never' : 'always'}>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Lewati ke konten</a>
        <ScrollProgress />
        {motion && !project && <Cursor />}
        <Navbar />
        <main id="main">
          <Hero onPick={pickFocus} />
          <Ribbon />
          <About onPickFocus={pickFocus} />
          <Wave className="bg-white text-mist" />
          <Experience onOpenProject={setOpenId} />
          <Wave className="bg-mist text-blue" flip />
          <Skills />
          <Wave className="bg-blue text-white" />
          <Projects filter={filter} onFilter={setFilter} onOpenProject={setOpenId} />
          <Wave className="bg-white text-mist" flip />
          <Certificates />
          <Wave className="bg-mist text-blue" />
          <Contact />
        </main>
        <Footer />
        <MotionToggle motion={motion} onToggle={toggleMotion} />
        {project && <ProjectModal key={project.id} project={project} onClose={() => setOpenId(null)} />}
      </MotionConfig>
    </MotionOn.Provider>
  )
}
