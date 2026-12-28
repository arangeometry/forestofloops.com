'use client'
import { useState } from 'react'
import { useClock } from '../lib/useClock'
import { Choice, PlayButton } from './Controls'

const X0 = 236
const STEMS = 60
const U = (980 - X0) / STEMS
const ROWS = [
  { n: 1, y: 96, c: 'h1' },
  { n: 2, y: 214, c: 'h2' },
  { n: 3, y: 332, c: 'h3' },
]
const f = (v) => v.toFixed(1)

export const degree = (p, n) => 2 * (p ** n - 1)

function wave(period, y, upto) {
  let d = ''
  const step = Math.min(0.5, period / 10)
  for (let s = 0; s <= upto + 1e-6; s += step) {
    d += `${d ? 'L' : 'M'}${f(X0 + s * U)} ${f(y - 15 * Math.cos((2 * Math.PI * s) / period))}`
  }
  return d
}

export function Prism({ rows = ROWS, mid = 214 }) {
  return (
    <g>
      <path className="beam" d={`M0 ${mid + 26}L92 ${mid + 4}`} />
      {rows.map((r) => <path key={r.n} className={`ray ${r.c}`} d={`M124 ${mid + (r.y - mid) * 0.1}L${X0} ${r.y}`} />)}
      <path className="prism" d={`M108 ${mid - 62}L166 ${mid + 44}L50 ${mid + 44}Z`} />
      <path className="prism-in" d={`M92 ${mid + 4}L124 ${mid - 8}M92 ${mid + 4}L126 ${mid + 1}M92 ${mid + 4}L130 ${mid + 10}`} />
    </g>
  )
}

export default function Chromatic() {
  const [p, setP] = useState(2)
  const { t, setT, playing, setPlaying, ref } = useClock(9.4)
  const head = Math.min(STEMS, (t * 6) % (STEMS + 10))

  return (
    <div className="panel night" ref={ref}>
      <div className="controls">
        <Choice label="Prime" value={p} onChange={setP} options={[2, 3, 5].map((v) => ({ value: v, label: `p = ${v}` }))} />
        <PlayButton playing={playing} setPlaying={setPlaying} />
      </div>
      <div className="scroll" tabIndex={0} role="region" aria-label="Chromatic layers">
        <svg className="chromatic" viewBox="0 0 1000 440" role="img" aria-label={`A beam enters a prism and splits into three layers. At p = ${p}, height 1 repeats every ${degree(p, 1)} stems, height 2 every ${degree(p, 2)} and height 3 every ${degree(p, 3)}.`}>
          <Prism />
          {ROWS.map((r) => {
            const d = degree(p, r.n)
            const marks = []
            for (let m = 0; m <= STEMS; m += d) marks.push(m)
            return (
              <g key={r.n} className={r.c}>
                <path className="rail" d={`M${X0} ${r.y}H980`} />
                <path className="wave" d={wave(d, r.y, head)} />
                {marks.map((m) => {
                  const age = head - m
                  const hit = age >= 0
                  const k = hit ? 1 + 0.9 * Math.exp(-age / 1.6) : 0.62
                  return <ellipse key={m} className={hit ? 'beat hit' : 'beat'} cx={f(X0 + m * U)} cy={r.y - 15} rx={f(5 * k)} ry={f(9 * k)} />
                })}
                <text className="row-label" x={X0} y={r.y + 42}>Height {r.n}: v{'₁₂₃'[r.n - 1]} has degree {d}{d > STEMS ? ', so its next beat is off the chart' : ''}</text>
              </g>
            )
          })}
          <path className="playhead" d={`M${f(X0 + head * U)} 56V384`} />
          {[0, 10, 20, 30, 40, 50, 60].map((s) => <text key={s} className="tick" x={X0 + s * U} y="420" textAnchor="middle">{s}</text>)}
        </svg>
      </div>
      <div className="scrub">
        <label htmlFor="stem">Stem {Math.round(head)}</label>
        <input id="stem" type="range" min="0" max={STEMS} step="0.5" value={head} onChange={(e) => { setPlaying(false); setT(Number(e.target.value) / 6) }} />
      </div>
    </div>
  )
}
