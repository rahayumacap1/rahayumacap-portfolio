import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// Smooth scroll. Dimatikan saat animasi dijeda; berhenti saat modal terbuka.
export function useLenis(enabled, locked) {
  const ref = useRef(null)
  useEffect(() => {
    if (!enabled) return
    ref.current = new Lenis({ autoRaf: true, anchors: true, lerp: 0.11 })
    return () => { ref.current.destroy(); ref.current = null }
  }, [enabled])
  useEffect(() => { ref.current?.[locked ? 'stop' : 'start']() }, [locked, enabled])
  return ref
}
