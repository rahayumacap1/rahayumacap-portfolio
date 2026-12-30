import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

// Cincin pengikut kursor; menampilkan label di elemen ber-atribut data-cursor.
export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40 })
  const sy = useSpring(y, { stiffness: 500, damping: 40 })
  const [label, setLabel] = useState('')
  const [fine] = useState(() => window.matchMedia('(pointer: fine)').matches)

  useEffect(() => {
    if (!fine) return
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); setLabel(e.target.closest?.('[data-cursor]')?.dataset.cursor ?? '') }
    const clear = () => setLabel('') // label lama tidak ikut terbawa saat halaman di-scroll
    window.addEventListener('pointermove', move)
    window.addEventListener('scroll', clear, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', clear)
    }
  }, [fine, x, y])

  if (!fine) return null
  return (
    <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed top-0 left-0 z-[60]">
      <motion.div animate={{ width: label ? 76 : 30, height: label ? 76 : 30 }}
        className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-orange text-sm font-bold ${label ? 'bg-orange text-ink' : ''}`}>
        {label}
      </motion.div>
    </motion.div>
  )
}
