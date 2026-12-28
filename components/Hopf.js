'use client'
import { useEffect, useRef, useState } from 'react'
import { useClock } from '../lib/useClock'
import { PlayButton } from './Controls'

const FIBRES = 30
const SEG = 90

// Each fibre of the Hopf map, moved into ordinary space by stereographic projection.
function fibre(theta, phi) {
  const c = Math.cos(theta / 2)
  const s = Math.sin(theta / 2)
  const out = []
  for (let i = 0; i <= SEG; i++) {
    const psi = (2 * Math.PI * i) / SEG
    const k = 1 / (1 - s * Math.sin(psi))
    out.push([c * Math.cos(psi + phi) * k, c * Math.sin(psi + phi) * k, s * Math.cos(psi) * k])
  }
  return out
}

function draw(canvas, theta, t) {
  const box = canvas.getBoundingClientRect()
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  const W = Math.round(box.width * dpr)
  const H = Math.round(box.height * dpr)
  if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H }
  const g = canvas.getContext('2d')
  g.clearRect(0, 0, W, H)
  const c = Math.cos(theta / 2)
  const extent = (1 + Math.sin(theta / 2)) / c
  const scale = (Math.min(W, H) * 0.47) / extent
  const spin = t * 0.25
  const tilt = 1.0
  const cs = Math.cos(spin), sn = Math.sin(spin), ct = Math.cos(tilt), st = Math.sin(tilt)
  const segs = []
  for (let j = 0; j < FIBRES; j++) {
    const phi = (2 * Math.PI * j) / FIBRES
    const pts = fibre(theta, phi).map(([x, y, z]) => {
      const x1 = x * cs - y * sn
      const y1 = x * sn + y * cs
      return [W / 2 + x1 * scale, H / 2 - (y1 * ct + z * st) * scale, z * ct - y1 * st]
    })
    for (let i = 0; i < SEG; i++) segs.push([(pts[i][2] + pts[i + 1][2]) / 2, pts[i], pts[i + 1], j])
  }
  segs.sort((a, b) => a[0] - b[0])
  g.lineCap = 'round'
  for (const [z, a, b, j] of segs) {
    const near = Math.max(0, Math.min(1, (z / extent + 1) / 2))
    g.strokeStyle = `hsl(${(j / FIBRES) * 360} ${30 + near * 25}% ${74 - near * 36}%)`
    g.lineWidth = (0.9 + near * 1.9) * dpr
    g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke()
  }
}

export default function Hopf() {
  const [lat, setLat] = useState(45)
  const { t, playing, setPlaying, ref } = useClock()
  const cv = useRef(null)
  const theta = (0.12 + 0.6 * (lat / 100)) * Math.PI

  useEffect(() => { if (cv.current) draw(cv.current, theta, t) }, [theta, t])
  useEffect(() => {
    const again = () => cv.current && draw(cv.current, theta, t)
    window.addEventListener('resize', again)
    return () => window.removeEventListener('resize', again)
  }, [theta, t])

  const y = -62 * Math.cos(theta)
  const rx = 62 * Math.sin(theta)
  return (
    <div className="panel" ref={ref}>
      <div className="controls">
        <p>Every loop links every other loop exactly once.</p>
        <PlayButton playing={playing} setPlaying={setPlaying} />
      </div>
      <div className="hopf">
        <canvas ref={cv} role="img" aria-label="Thirty linked circles winding around a torus, slowly turning." />
        <div className="hopf-base">
          <svg viewBox="-80 -76 160 152" role="img" aria-label="The base sphere, with one coloured dot for each loop.">
            <circle className="ball" r="62" />
            {Array.from({ length: FIBRES }, (_, j) => {
              const a = (2 * Math.PI * j) / FIBRES
              const back = Math.sin(a) > 0
              return <circle key={j} cx={f(rx * Math.cos(a))} cy={f(y * 0.94 - rx * 0.34 * Math.sin(a))} r="3" fill={`hsl(${(j / FIBRES) * 360} 50% 42%)`} opacity={back ? 0.4 : 1} />
            })}
          </svg>
          <label htmlFor="lat">Move the points on the sphere</label>
          <input id="lat" type="range" min="0" max="100" value={lat} onChange={(e) => setLat(Number(e.target.value))} />
        </div>
      </div>
    </div>
  )
}
const f = (v) => v.toFixed(1)

// On the real points the Hopf map is the double cover of a circle by a circle.
export function DoubleCover() {
  const { t, playing, setPlaying, ref } = useClock(0.9)
  const a = t * 0.9
  const p = (r, ang, cx) => [cx + r * Math.cos(ang), -r * Math.sin(ang)]
  const up = p(92, a, -130)
  const op = p(92, a + Math.PI, -130)
  const down = p(62, 2 * a, 140)
  const laps = Math.round(((a / (2 * Math.PI)) % 1) * 20) / 20
  return (
    <div className="panel" ref={ref}>
      <div className="controls">
        <p>Upstairs: {laps.toFixed(2)} laps. Downstairs: {(2 * laps).toFixed(2)} laps.</p>
        <PlayButton playing={playing} setPlaying={setPlaying} />
      </div>
      <svg className="sphere cover" viewBox="-250 -125 500 250" role="img" aria-label="A point goes once round the left circle while its image goes twice round the right circle.">
        <circle className="circle" cx="-130" r="92" />
        <circle className="circle" cx="140" r="62" />
        <path className="arrow" d="M-14 0H54M45 -7L55 0L45 7" />
        <text x="20" y="-16" textAnchor="middle">×2</text>
        <path className="chord" d={`M${f(up[0])} ${f(up[1])}L${f(op[0])} ${f(op[1])}`} />
        <circle className="pt a" cx={f(op[0])} cy={f(op[1])} r="8" />
        <circle className="pt a" cx={f(up[0])} cy={f(up[1])} r="8" />
        <circle className="pt a" cx={f(down[0])} cy={f(down[1])} r="8" />
      </svg>
    </div>
  )
}

export function SmallHopf() {
  // A static ring of linked fibres for the card, projected the same way.
  const theta = Math.PI * 0.42
  const extent = (1 + Math.sin(theta / 2)) / Math.cos(theta / 2)
  const k = 172 / extent
  return (
    <svg className="sphere" viewBox="-190 -180 380 360" role="img" aria-label="Linked circles winding around a torus.">
      {Array.from({ length: 16 }, (_, j) => (
        <polyline key={j} className={j === 11 ? 'link hot' : 'link'} points={fibre(theta, (2 * Math.PI * j) / 16).filter((_, i) => i % 2 === 0).map(([x, y, z]) => `${f(x * k)},${f(-(y * 0.54 + z * 0.84) * k)}`).join(' ')} />
      ))}
    </svg>
  )
}
