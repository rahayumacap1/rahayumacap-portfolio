import { motion } from 'motion/react'
import { useMotionOn } from '../hooks/motionContext.js'

// Muncul saat masuk layar. Saat animasi dimatikan, konten tampil apa adanya.
export default function Reveal({ as = 'div', from = { y: 40 }, delay = 0, children, ...rest }) {
  const on = useMotionOn()
  const Tag = on ? motion[as] : as
  const anim = on ? {
    initial: { opacity: 0, ...from },
    whileInView: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  } : {}
  return <Tag {...rest} {...anim}>{children}</Tag>
}
