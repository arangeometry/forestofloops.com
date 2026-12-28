'use client'
import { useState } from 'react'
import { hopf, hopfExtent, latitude } from '../lib/maths'
import { PlayButton } from './Controls'
import Stage, { usePlaying } from './Stage'

const f = (v) => v.toFixed(1)
const N = 36

export function SmallHopf({ count = 16 }) {
  const theta = Math.PI * 0.42
  const k = 172 / hopfExtent(theta)
  return (
    <svg className="sphere" viewBox="-190 -180 380 360" role="img" aria-label="Linked circles winding around a torus.">
      {Array.from({ length: count }, (_, j) => (
        <polyline key={j} className={j === 11 ? 'link hot' : 'link'} points={Array.from({ length: 61 }, (_, i) => hopf(theta, (2 * Math.PI * j) / count, (2 * Math.PI * i) / 60)).map(([x, y, z]) => `${f(x * k)},${f(-(y * 0.54 + z * 0.84) * k)}`).join(' ')} />
      ))}
    </svg>
  )
}

export default function Hopf() {
  const [lat, setLat] = useState(45)
  const [playing, setPlaying] = usePlaying()
  const theta = latitude(lat)
  const y = -62 * Math.cos(theta)
  const rx = 62 * Math.sin(theta)
  return (
    <div className="panel">
      <div className="controls">
        <p>Every loop links every other loop exactly once.</p>
        <PlayButton playing={playing} setPlaying={setPlaying} />
      </div>
      <div className="hopf">
        <Stage scene="hopf" lat={lat} playing={playing} label="Thirty-six linked circles winding around a torus, slowly turning, with a bead travelling along each."><SmallHopf count={N} /></Stage>
        <div className="hopf-base">
          <svg viewBox="-80 -76 160 152" role="img" aria-label="The base sphere, with one coloured dot for each loop.">
            <defs><radialGradient id="base" cx=".38" cy=".3" r=".8"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#dedede" /></radialGradient></defs>
            <circle className="ball" r="62" style={{ fill: 'url(#base)' }} />
            {Array.from({ length: N }, (_, j) => {
              const a = (2 * Math.PI * j) / N
              return <circle key={j} cx={f(rx * Math.cos(a))} cy={f(y * 0.94 - rx * 0.34 * Math.sin(a))} r="3" fill={`hsl(${(j / N) * 360} 52% 42%)`} opacity={Math.sin(a) > 0 ? 0.35 : 1} />
            })}
          </svg>
          <label htmlFor="lat">Move the points on the sphere</label>
          <input id="lat" type="range" min="0" max="100" value={lat} onChange={(e) => setLat(Number(e.target.value))} />
        </div>
      </div>
    </div>
  )
}

// On the real points the Hopf map is the double cover of a circle by a circle.
export function DoubleCover() {
  const [playing, setPlaying] = usePlaying()
  return (
    <div className="panel">
      <div className="controls">
        <p>Two blue points above, one black point below.</p>
        <PlayButton playing={playing} setPlaying={setPlaying} />
      </div>
      <Stage scene="cover" playing={playing} label="A crimson closed curve winding twice around above a black circle. Two blue points on it lie over one point of the circle.">
        <svg className="sphere" viewBox="-160 -110 320 220"><ellipse className="link hot" cx="0" cy="-34" rx="118" ry="44" /><ellipse className="circle" cx="0" cy="52" rx="112" ry="40" /></svg>
      </Stage>
    </div>
  )
}
