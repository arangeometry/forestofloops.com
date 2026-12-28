'use client'
import { useMemo, useState } from 'react'
import { ease, useClock } from '../lib/useClock'
import { Choice, PlayButton } from './Controls'

const R = 150
const f = (v) => v.toFixed(1)

// Each path(u) runs from the identity (u = 0) to the generator of C₂ (u = 1), so the motion can be seen.
const turn = ([x, y, z], a) => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)]
const ACTIONS = {
  turn: {
    label: 'Half turn', name: <>S<sup>2σ</sup></>,
    path: (q, u) => turn(q, Math.PI * u),
    text: 'Only the two poles stay put. The fixed points are two points, a zero-dimensional sphere.',
  },
  mirror: {
    label: 'Mirror', name: <>S<sup>1+σ</sup></>,
    path: ([x, y, z], u) => [x, y * (1 - 2 * u), z],
    text: 'The equator stays put while north and south trade places. The fixed points are a circle.',
  },
  antipodal: {
    label: 'Opposite points', name: <>S(3σ)</>,
    path: ([x, y, z], u) => turn([x, y * (1 - 2 * u), z], Math.PI * u),
    text: 'Every point moves to the opposite side, so nothing is fixed. This is a free action, and gluing each pair together gives the real projective plane.',
  },
}

function orbits(act) {
  const out = []
  const N = 90
  const keep = []
  for (let i = 0; i < N; i++) {
    const y = 1 - (2 * (i + 0.5)) / N
    const r = Math.sqrt(1 - y * y)
    const a = i * 2.399963
    const q = [r * Math.cos(a), y, r * Math.sin(a)]
    const g = act.path(q, 1)
    const far = (a1, b1) => Math.hypot(a1[0] - b1[0], a1[1] - b1[1], a1[2] - b1[2])
    if (far(q, g) < 0.3 || keep.some((k) => far(k, q) < 0.24 || far(k, g) < 0.24)) continue
    keep.push(q, g)
    out.push([q, g])
  }
  return out
}

const TILT = 0.42
const YAW = 0.5
function project(q) {
  const [x, y, z] = turn(q, YAW)
  const y2 = y * Math.cos(TILT) - z * Math.sin(TILT)
  const z2 = y * Math.sin(TILT) + z * Math.cos(TILT)
  return [x * R, -y2 * R, z2]
}

export function Sphere({ kind, u, odd }) {
  const act = ACTIONS[kind]
  const pairs = useMemo(() => orbits(act), [act])
  const dots = pairs.flatMap(([q, g], i) => [
    { key: `${i}a`, cls: 'a', at: act.path(odd ? g : q, u) },
    { key: `${i}b`, cls: 'b', at: act.path(odd ? q : g, u) },
  ]).map((d) => ({ ...d, p: project(d.at) })).sort((a, b) => a.p[2] - b.p[2])
  const back = dots.filter((d) => d.p[2] < 0)
  const front = dots.filter((d) => d.p[2] >= 0)
  const dot = (d) => <circle key={d.key} className={`pt ${d.cls}`} cx={f(d.p[0])} cy={f(d.p[1])} r={f(5 + 2.4 * d.p[2])} opacity={d.p[2] < 0 ? 0.28 : 1} />
  const ring = (from, to) => {
    let s = ''
    for (let i = 0; i <= 48; i++) {
      const a = from + ((to - from) * i) / 48
      const p = project([Math.cos(a), 0, Math.sin(a)])
      s += `${s ? 'L' : 'M'}${f(p[0])} ${f(p[1])}`
    }
    return s
  }
  // Angles where the tilted equator crosses the silhouette.
  const e0 = -YAW
  return (
    <g>
      <circle className="ball" r={R} />
      {kind === 'mirror' && <path className="fixed back" d={ring(e0 + Math.PI, e0 + 2 * Math.PI)} />}
      {back.map(dot)}
      {kind === 'turn' && <circle className="fixed-pt back" cx={f(project([0, -1, 0])[0])} cy={f(project([0, -1, 0])[1])} r="9" />}
      {front.map(dot)}
      {kind === 'mirror' && <path className="fixed" d={ring(e0, e0 + Math.PI)} />}
      {kind === 'turn' && <circle className="fixed-pt" cx={f(project([0, 1, 0])[0])} cy={f(project([0, 1, 0])[1])} r="9" />}
    </g>
  )
}

const PERIOD = 2.8
export default function Symmetry() {
  const [kind, setKind] = useState('turn')
  const { t, setT, playing, setPlaying, ref } = useClock()
  const cycle = Math.floor(t / PERIOD)
  const u = ease(((t % PERIOD) - 0.7) / 1.4)
  return (
    <div className="panel" ref={ref}>
      <div className="controls">
        <Choice label="How C₂ acts" value={kind} onChange={(k) => { setKind(k); setT(0) }} options={Object.entries(ACTIONS).map(([value, a]) => ({ value, label: a.label }))} />
        <PlayButton playing={playing} setPlaying={setPlaying} />
      </div>
      <svg className="sphere" viewBox="-200 -172 400 344" role="img" aria-label={`A dotted sphere. ${ACTIONS[kind].text}`}>
        <Sphere kind={kind} u={u} odd={cycle % 2 === 1} />
      </svg>
      <p className="panel-note"><b>{ACTIONS[kind].name}</b> {ACTIONS[kind].text}</p>
    </div>
  )
}

export function SmallSymmetry() {
  return (
    <svg className="sphere" viewBox="-200 -190 400 379" role="img" aria-label="A dotted sphere with its equator highlighted.">
      <Sphere kind="mirror" u={0} odd={false} />
    </svg>
  )
}

// The Euler class a: S⁰ → S^σ includes the two fixed points of a circle that C₂ flips left to right.
export function EulerClass() {
  const [keep, setKeep] = useState(true)
  const { t, setT, playing, setPlaying, ref } = useClock()
  const r = 105
  const at = (a) => [r * Math.sin(a), r * Math.cos(a)] // a = 0 is the bottom point, π the top
  const s = t % 4.2
  const slide = keep ? 0 : ease((s - 0.6) / 2.2) * Math.PI
  const tug = keep ? Math.max(0, Math.sin((s / 4.2) * 2 * Math.PI)) ** 2 * 0.55 : 0
  const [x, y] = at(slide)
  return (
    <div className="panel" ref={ref}>
      <div className="controls">
        <Choice label="The flip" value={keep} onChange={(v) => { setKeep(v); setT(0) }} options={[{ value: true, label: 'Keep it' }, { value: false, label: 'Forget it' }]} />
        <PlayButton playing={playing} setPlaying={setPlaying} />
      </div>
      <svg className="sphere euler" viewBox="-200 -150 400 300" role="img" aria-label="A circle with a marked point at the top and another at the bottom.">
        {keep && <path className="axis-line" d="M0 -140V140" />}
        <circle className="circle" r={r} />
        {keep && [-1, 1].map((k) => { const g = at(k * tug); return <circle key={k} className="ghost" cx={f(g[0])} cy={f(g[1])} r="10" /> })}
        <circle className="fixed-pt" cx="0" cy={-r} r="10" />
        <circle className="fixed-pt" cx={f(x)} cy={f(y)} r="10" />
        <text x="22" y={-r - 12}>∞</text>
        <text x="22" y={r + 26}>0</text>
      </svg>
      <p className="panel-note">
        {keep
          ? 'The flip pins both points. Any step to the right would have to be matched by a step to the left, and one point cannot do both.'
          : 'Without the flip, the lower point slides round to meet the upper one. The map can be shrunk away to nothing.'}
      </p>
    </div>
  )
}
