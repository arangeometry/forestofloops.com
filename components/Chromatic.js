'use client'
import { useEffect, useRef, useState } from 'react'
import { useClock } from '../lib/useClock'
import { Choice, PlayButton } from './Controls'

const X0 = 236
const STEMS = 60
const U = (980 - X0) / STEMS
const MID = 214
const ROWS = [
  { n: 1, y: 96, c: 'h1', rgb: '143,176,255' },
  { n: 2, y: 214, c: 'h2', rgb: '103,224,184' },
  { n: 3, y: 332, c: 'h3', rgb: '255,154,110' },
]
const f = (v) => v.toFixed(1)
export const degree = (p, n) => 2 * (p ** n - 1)

function draw(cv, p, head, t) {
  const W = cv.clientWidth
  if (!W) return
  const dpr = Math.min(2.5, window.devicePixelRatio || 1)
  const w = Math.round(W * dpr)
  const h = Math.round(w * 0.44)
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h }
  const g = cv.getContext('2d')
  g.setTransform(w / 1000, 0, 0, w / 1000, 0, 0)
  g.clearRect(0, 0, 1000, 440)
  g.lineCap = 'round'
  g.lineJoin = 'round'
  const glow = (path, rgb, width, a = 1) => {
    g.globalCompositeOperation = 'lighter'
    for (const [k, o] of [[9, 0.035], [5.5, 0.07], [3, 0.16], [1, 1]]) {
      g.strokeStyle = typeof rgb === 'function' ? rgb(o * a) : `rgba(${rgb},${o * a})`
      g.lineWidth = width * k
      g.stroke(path)
    }
    g.globalCompositeOperation = 'source-over'
  }
  const line = (...q) => { const s = new Path2D(); q.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return s }

  // White light in
  const inX = 79
  const inY = MID + 6
  glow(line([-6, MID + 28], [inX, inY]), (o) => { const q = g.createLinearGradient(0, 0, inX, 0); q.addColorStop(0, `rgba(255,255,255,${o * 0.25})`); q.addColorStop(1, `rgba(255,255,255,${o})`); return q }, 3.2)

  ROWS.forEach((r) => {
    const outX = 137 - (r.n === 1 ? 12 : r.n === 2 ? 6 : 0)
    const outY = MID - 10 + (r.n - 1) * 12
    const y0 = r.y - 15
    glow(line([inX, inY], [outX, outY]), r.rgb, 1.6, 0.75)
    glow(line([outX, outY], [X0, y0]), r.rgb, 2.2, 0.9)

    g.strokeStyle = 'rgba(255,255,255,.1)'
    g.lineWidth = 1
    g.stroke(line([X0, r.y], [980, r.y]))

    const d = degree(p, r.n)
    const y = (s) => r.y - 15 * Math.cos((2 * Math.PI * s) / d)
    const wave = new Path2D()
    for (let s = 0; s <= head; s += 0.08) wave[s ? 'lineTo' : 'moveTo'](X0 + s * U, y(s))
    wave.lineTo(X0 + head * U, y(head))
    const hx = X0 + head * U
    glow(wave, (o) => { const q = g.createLinearGradient(hx - 330, 0, hx, 0); q.addColorStop(0, `rgba(${r.rgb},${o * 0.5})`); q.addColorStop(1, `rgba(${r.rgb},${o})`); return q }, 2.2)

    for (let m = 0; m <= STEMS; m += d) {
      const age = head - m
      const x = X0 + m * U
      const e = new Path2D()
      const k = age >= 0 ? 1 + 0.75 * Math.exp(-age / 1.5) : 0.62
      e.ellipse(x, y0, 4.8 * k, 8.6 * k, 0, 0, 7)
      if (age < 0) { g.strokeStyle = `rgba(${r.rgb},.35)`; g.lineWidth = 1.2; g.stroke(e); continue }
      g.fillStyle = '#111114'
      g.fill(e)
      glow(e, r.rgb, 2, 0.72 + 0.28 * Math.exp(-age / 2))
      if (age < 5) {
        const s = new Path2D()
        s.ellipse(x, y0, 5 + age * 7, 9 + age * 7, 0, 0, 7)
        g.strokeStyle = `rgba(${r.rgb},${0.5 * (1 - age / 5) ** 2})`
        g.lineWidth = 1.2
        g.stroke(s)
      }
    }
    // Bright point riding the front of each wave
    if (head < STEMS) {
      const q = g.createRadialGradient(hx, y(head), 0, hx, y(head), 17)
      q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(0.16, `rgba(${r.rgb},.9)`); q.addColorStop(1, `rgba(${r.rgb},0)`)
      g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.beginPath(); g.arc(hx, y(head), 17, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over'
    }
  })

  // Glass prism, with a slow glint
  const A = [108, MID - 62], B = [166, MID + 44], C = [50, MID + 44]
  const face = line(A, B, C); face.closePath()
  const q = g.createLinearGradient(60, MID - 60, 160, MID + 50)
  q.addColorStop(0, 'rgba(255,255,255,.24)'); q.addColorStop(0.45, 'rgba(255,255,255,.05)'); q.addColorStop(1, 'rgba(190,205,255,.17)')
  g.fillStyle = q; g.fill(face)
  g.save(); g.clip(face)
  const gx = 40 + ((t * 26) % 260)
  const s = g.createLinearGradient(gx, 0, gx + 34, 14)
  s.addColorStop(0, 'rgba(255,255,255,0)'); s.addColorStop(0.5, 'rgba(255,255,255,.13)'); s.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = s; g.fillRect(0, 100, 260, 200); g.restore()
  const rim = g.createLinearGradient(50, 0, 166, 0)
  rim.addColorStop(0, 'rgba(255,255,255,.95)'); rim.addColorStop(1, 'rgba(200,212,255,.6)')
  g.strokeStyle = rim; g.lineWidth = 1.7; g.stroke(face)
}

export default function Chromatic() {
  const [p, setP] = useState(2)
  const { t, setT, playing, setPlaying, ref } = useClock(5.4)
  const cv = useRef(null)
  const head = Math.min(STEMS, (t * 6) % (STEMS + 10))

  useEffect(() => { if (cv.current) draw(cv.current, p, head, t) }, [p, head, t])
  useEffect(() => {
    const ro = new ResizeObserver(() => cv.current && draw(cv.current, p, head, t))
    ro.observe(cv.current)
    return () => ro.disconnect()
  }, [p, head, t])

  return (
    <div className="panel night" ref={ref}>
      <div className="controls">
        <Choice label="Prime" value={p} onChange={setP} options={[2, 3, 5].map((v) => ({ value: v, label: `p = ${v}` }))} />
        <PlayButton playing={playing} setPlaying={setPlaying} />
      </div>
      <div className="scroll" tabIndex={0} role="region" aria-label="Chromatic layers">
        <div className="chroma">
          <canvas ref={cv} />
          <svg viewBox="0 0 1000 440" role="img" aria-label={`A beam enters a prism and splits into three layers. At p = ${p}, height 1 repeats every ${degree(p, 1)} stems, height 2 every ${degree(p, 2)} and height 3 every ${degree(p, 3)}.`}>
            {ROWS.map((r) => {
              const d = degree(p, r.n)
              return (
                <text key={r.n} className={`row-label ${r.c}`} x={X0} y={r.y + 44}>
                  Height {r.n}: <tspan fontStyle="italic">v</tspan><tspan fontSize="12" dy="4">{r.n}</tspan><tspan dy="-4"> has degree {d}{d > STEMS ? ', so its next beat is off the chart' : ''}</tspan>
                </text>
              )
            })}
            {[0, 10, 20, 30, 40, 50, 60].map((s) => <text key={s} className="tick" x={f(X0 + s * U)} y="424" textAnchor="middle">{s}</text>)}
          </svg>
        </div>
      </div>
      <div className="slider">
        <label htmlFor="stem">Stem {Math.round(head)}</label>
        <input id="stem" type="range" min="0" max={STEMS} step="0.25" value={head} onChange={(e) => { setPlaying(false); setT(Number(e.target.value) / 6) }} />
      </div>
    </div>
  )
}
