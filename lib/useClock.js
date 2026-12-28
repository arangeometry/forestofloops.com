'use client'
import { useEffect, useRef, useState } from 'react'

// Seconds elapsed while playing and on screen. Starts paused for visitors who prefer reduced motion.
export function useClock(start = 0) {
  const [t, setT] = useState(start)
  const [playing, setPlaying] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true)
  }, [])

  useEffect(() => {
    if (!playing || !ref.current) return
    let raf = 0
    let last = 0
    const tick = (now) => {
      if (last) setT((v) => v + Math.min(0.05, (now - last) / 1000))
      last = now
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      last = 0
      if (e.isIntersecting) raf = requestAnimationFrame(tick)
    })
    io.observe(ref.current)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [playing])

  return { t, setT, playing, setPlaying, ref }
}

export const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u))
