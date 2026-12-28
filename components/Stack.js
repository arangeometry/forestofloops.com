'use client'
import { useEffect, useRef, useState } from 'react'
import { layers } from '../lib/content'
import { pt } from '../lib/iso'
import { Plane, Tree, Loop, Curve, cubicPath } from './Iso'

const S = 200
const GAP = 96

function Motif({ i, z }) {
  if (i === 0) {
    const dots = []
    for (let a = 1; a < 5; a++) for (let b = 1; b < 5; b++) dots.push(pt(a * 40, b * 40, z))
    return dots.map(([cx, cy], k) => <circle key={k} className="dot" cx={cx} cy={cy} r="3" />)
  }
  if (i === 1) return <Curve points={cubicPath({ cx: 92, cy: 100, z, scale: 46 })} />
  if (i === 2) return (
    <>
      <Loop x={80} y={80} z={z + 3} r={36} />
      <Loop x={122} y={122} z={z + 3} r={36} />
    </>
  )
  return (
    <>
      <Tree x={60} y={60} z={z} rings={4} />
      <Tree x={140} y={70} z={z} rings={3} />
      <Tree x={95} y={140} z={z} rings={5} />
    </>
  )
}

export default function Stack() {
  const [active, setActive] = useState(0)
  const refs = useRef([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: '-45% 0px -45% 0px' }
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="stack">
      <ol className="stack-list">
        {layers.map((l, i) => (
          <li key={l.title} data-i={i} ref={(el) => { refs.current[i] = el }} className={active === i ? 'on' : ''}>
            <h3>{l.title}</h3>
            <p>{l.body}</p>
            <ul className="tags">{l.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </li>
        ))}
      </ol>
      <div className="stack-art">
        <svg className="iso" viewBox="-180 -365 360 580" role="img" aria-label="Four stacked planes: commutative algebra at the base, then algebraic geometry, algebraic topology and homotopy theory.">
          {layers.map((l, i) => (
            <g key={l.title} className={active === i ? 'layer on' : 'layer'}>
              <Plane size={S} z={i * GAP} depth={6} />
              <Motif i={i} z={i * GAP} />
            </g>
          ))}
        </svg>
      </div>
    </div>
  )
}
