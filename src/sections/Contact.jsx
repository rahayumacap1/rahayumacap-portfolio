import { useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import Title from '../components/Title.jsx'
import Icon from '../components/Icon.jsx'
import { useMotionOn } from '../hooks/motionContext.js'
import { profile } from '../data/profile.js'

// Tombol "magnet": sedikit tertarik ke arah kursor.
function Magnetic({ children }) {
  const on = useMotionOn()
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 14 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 14 })
  const move = (e) => {
    if (!on || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.35); y.set((e.clientY - r.top - r.height / 2) * 0.35)
  }
  return <motion.span onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }} style={{ x, y }} className="inline-block">{children}</motion.span>
}

export default function Contact() {
  const [status, setStatus] = useState('')
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setStatus('Email tersalin') }
    catch { setStatus('Gagal menyalin, silakan salin manual') }
    setTimeout(() => setStatus(''), 2500)
  }
  const rows = [
    { icon: 'linkedin', label: 'LinkedIn', url: profile.linkedin },
    { icon: 'instagram', label: 'Instagram', url: profile.instagram },
    { icon: 'file', label: 'Resume', url: profile.resume },
  ]
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-blue py-20 text-white md:py-28">
      <span aria-hidden="true" className="blob absolute -right-24 -bottom-24 size-96 bg-green" />
      <span aria-hidden="true" className="spin-slow absolute -top-20 -left-20 size-64 rounded-full border-[14px] border-dashed border-orange" />
      <div className="wrap relative text-center">
        <Title id="contact-title" className="!text-6xl sm:!text-8xl lg:!text-9xl">Let’s connect</Title>
        <p className="mx-auto mt-6 max-w-xl text-xl">Punya peluang kerja atau ide kolaborasi di bidang teknologi? Saya senang mendengarnya.</p>
        <div className="mt-10">
          <Magnetic>
            <a href={`mailto:${profile.email}`} data-cursor="Kirim" className="flex items-center gap-3 rounded-full bg-white px-6 py-5 font-head text-lg font-bold text-blue [overflow-wrap:anywhere] hover:bg-orange hover:text-ink sm:px-10 sm:text-3xl">
              <Icon name="mail" className="size-7 shrink-0" />{profile.email}
            </a>
          </Magnetic>
        </div>
        <button type="button" onClick={copy} className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2 underline underline-offset-4">
          <Icon name={status === 'Email tersalin' ? 'check' : 'copy'} className="size-4" />Salin email
        </button>
        <p role="status" className="min-h-7">{status}</p>
        <ul className="mt-6 flex flex-wrap justify-center gap-3">
          {rows.map((r) => (
            <li key={r.label}>
              {r.url ? (
                <a href={r.url} target="_blank" rel="noreferrer" className="btn border-2 border-white hover:bg-white hover:text-blue"><Icon name={r.icon} />{r.label}</a>
              ) : (
                <span className="btn border-2 border-dashed border-white/70 hover:!translate-y-0"><Icon name={r.icon} />{r.label}: segera ditambahkan</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
