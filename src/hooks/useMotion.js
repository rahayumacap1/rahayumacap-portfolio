import { useEffect, useState } from 'react'

const KEY = 'motion'
const initial = () => {
  try { const saved = localStorage.getItem(KEY); if (saved) return saved === 'on' } catch { /* abaikan */ }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Animasi mengikuti pengaturan perangkat, dan bisa diubah lewat tombol di pojok layar.
export function useMotion() {
  const [motion, setMotion] = useState(initial)
  useEffect(() => { document.documentElement.dataset.motion = motion ? 'on' : 'off' }, [motion])
  const toggle = () => setMotion((m) => {
    try { localStorage.setItem(KEY, m ? 'off' : 'on') } catch { /* abaikan */ }
    return !m
  })
  return [motion, toggle]
}
