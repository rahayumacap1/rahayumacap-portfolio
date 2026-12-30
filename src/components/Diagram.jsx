import { useEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'motion/react'
import { useMotionOn } from '../hooks/motionContext.js'
import { profile } from '../data/profile.js'
import Icon from './Icon.jsx'

// Posisi node dalam pecahan lebar/tinggi kanvas. Hub = foto.
const HUB = { x: 0.5, y: 0.55 }
const NODES = [
  { label: 'Analisis', filter: 'System Analysis', x: 0.14, y: 0.12, style: 'bg-blue text-white rounded-full' },
  { label: 'UI/UX', filter: 'UI/UX', x: 0.86, y: 0.22, style: 'bg-green text-white rounded-xl' },
  { label: 'Web', filter: 'Web', x: 0.11, y: 0.8, style: 'bg-white text-blue border-2 border-blue rounded-xl' },
  { label: 'Konten', filter: 'Social Media', x: 0.87, y: 0.9, style: 'bg-ember text-white rounded-full' },
]

function Node({ node, size, bounds, onPick, resetKey, index }) {
  const dx = useMotionValue(0)
  const dy = useMotionValue(0)
  const dragged = useRef(false)
  const on = useMotionOn()
  const d = useTransform([dx, dy], ([mx, my]) => {
    const x1 = HUB.x * size.w, y1 = HUB.y * size.h
    const x2 = node.x * size.w + mx, y2 = node.y * size.h + my
    const mid = (x1 + x2) / 2
    return `M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`
  })

  useEffect(() => {
    if (!resetKey) return
    animate(dx, 0, { type: 'spring', stiffness: 160, damping: 18 })
    animate(dy, 0, { type: 'spring', stiffness: 160, damping: 18 })
  }, [resetKey, dx, dy])

  return (
    <>
      <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <motion.path d={d} fill="none" stroke="var(--color-blue)" strokeWidth="2.5" strokeDasharray="7 7" className="dash" />
      </svg>
      <div className="absolute z-20 -translate-x-1/2 -translate-y-1/2" style={{ left: `${node.x * 100}%`, top: `${node.y * 100}%` }}>
        <motion.button type="button" drag dragConstraints={bounds} dragElastic={0.12} dragMomentum={false} style={{ x: dx, y: dy }}
          initial={on ? { scale: 0 } : false} animate={{ scale: 1 }} transition={{ delay: 0.6 + index * 0.12, type: 'spring' }}
          whileHover={on ? { scale: 1.1 } : undefined} whileDrag={{ scale: 1.15, rotate: -4 }}
          onPointerDown={() => { dragged.current = false }} onDragStart={() => { dragged.current = true }}
          onClick={() => !dragged.current && onPick(node.filter)} data-cursor="Geser"
          aria-label={`Lihat proyek ${node.label}`}
          className={`cursor-grab touch-none px-4 py-2.5 font-head text-base font-bold shadow-lg shadow-ink/20 select-none active:cursor-grabbing sm:px-5 sm:text-lg ${node.style}`}>
          {node.label}
        </motion.button>
      </div>
    </>
  )
}

export default function Diagram({ onPick }) {
  const ref = useRef(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [resetKey, setResetKey] = useState(0)

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])

  return (
    <div>
      <div ref={ref} className="relative mx-auto aspect-[4/5] w-full max-w-[34rem] lg:max-w-[min(34rem,calc((100svh-11rem)*.8))]">
        <div aria-hidden="true" className="absolute top-[55%] left-1/2 aspect-square w-[86%] -translate-x-1/2 -translate-y-1/2">
          <div className="spin-slow h-full w-full rounded-full border-2 border-dashed border-green/40" />
        </div>
        <div className="absolute top-[55%] left-1/2 z-10 aspect-[4/5] w-[54%] -translate-x-1/2 -translate-y-1/2">
          <div aria-hidden="true" className="blob absolute -inset-3 bg-leaf" />
          <div className="relative h-full overflow-hidden rounded-t-full rounded-b-[2.5rem] bg-blue">
            <img src={profile.photo} alt={`Foto ${profile.name}`} width="503" height="640" fetchPriority="high" draggable="false"
              className="absolute bottom-0 left-1/2 w-[108%] max-w-none -translate-x-1/2" />
          </div>
        </div>
        {size.w > 0 && NODES.map((n, i) => <Node key={n.label} node={n} index={i} size={size} bounds={ref} onPick={onPick} resetKey={resetKey} />)}
      </div>
      <p className="relative mt-2 flex flex-wrap items-center justify-center gap-x-3 text-sm text-soft lg:justify-start lg:pl-6">
        <span className="flex items-center gap-1.5"><Icon name="move" className="size-4" />Geser node, atau klik untuk melihat proyeknya</span>
        <button type="button" onClick={() => setResetKey((k) => k + 1)} className="flex min-h-11 cursor-pointer items-center gap-1.5 font-bold text-blue hover:text-ember">
          <Icon name="reset" className="size-4" />Rapikan
        </button>
      </p>
    </div>
  )
}
