'use client'
import { useEffect, useRef, useState } from 'react'

// Plays by default, except for visitors who prefer reduced motion.
export function usePlaying() {
  const [playing, setPlaying] = useState(false)
  useEffect(() => { if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true) }, [])
  return [playing, setPlaying]
}

// Loads the 3D scene when it is about to scroll into view. The flat drawing shows until then, or if WebGL is missing.
export default function Stage({ scene, label, drag = true, children, ...params }) {
  const el = useRef(null)
  const state = useRef(params)
  const [ready, setReady] = useState(false)
  state.current = params

  useEffect(() => {
    let dispose
    let gone = false
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      import('../lib/scenes').then(({ mount }) => {
        if (gone) return
        dispose = mount(el.current, scene, state, { drag })
        setReady(true)
      }).catch(() => {})
    }, { rootMargin: '300px' })
    io.observe(el.current)
    return () => { gone = true; io.disconnect(); dispose?.() }
  }, [scene, drag])

  return (
    <div ref={el} className={ready ? 'stage ready' : 'stage'} role="img" aria-label={label}>
      <div className="fallback" aria-hidden="true">{children}</div>
    </div>
  )
}
