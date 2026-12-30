import { motion } from 'motion/react'
import { useMotionOn } from '../hooks/motionContext.js'

// Judul section: tiap kata naik dari balik garis (text reveal).
export default function Title({ id, children, className = '' }) {
  const on = useMotionOn()
  const cls = `text-5xl sm:text-6xl lg:text-7xl ${className}`
  if (!on) return <h2 id={id} className={cls}>{children}</h2>
  return (
    <motion.h2 id={id} className={cls} aria-label={children} initial="hide" whileInView="show" viewport={{ once: true }} transition={{ staggerChildren: 0.09 }}>
      {children.split(' ').map((word, i) => (
        <span key={i} aria-hidden="true" className="mr-[.25em] inline-block overflow-hidden pb-[.12em] align-bottom">
          <motion.span className="inline-block" variants={{ hide: { y: '115%' }, show: { y: 0 } }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>{word}</motion.span>
        </span>
      ))}
    </motion.h2>
  )
}
