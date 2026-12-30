import { motion, useScroll, useSpring } from 'motion/react'
import Icon from './Icon.jsx'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 })
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-orange" />
}

export function MotionToggle({ motion: on, onToggle }) {
  return (
    <button type="button" onClick={onToggle}
      className="fixed right-4 bottom-4 z-30 flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-3 text-sm text-white shadow-lg shadow-ink/30 hover:bg-blue sm:px-4">
      <Icon name={on ? 'pause' : 'play'} className="size-4" />
      <span className="max-sm:sr-only">{on ? 'Jeda animasi' : 'Putar animasi'}</span>
    </button>
  )
}
