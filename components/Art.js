import { Plane, Bar, Tree, Loop } from './Iso'
import { pt } from '../lib/iso'

const BOX = '-190 -150 380 330'

// A line bundle over a circle with a half twist: the Möbius bundle.
export function BundleArt() {
  const segs = []
  const N = 56
  for (let i = 0; i < N; i++) {
    const a = (2 * Math.PI * i) / N
    const L = 40
    const end = (s) => {
      const r = 92 + s * L * Math.sin(a / 2)
      return pt(r * Math.cos(a), r * Math.sin(a), 46 + s * L * Math.cos(a / 2))
    }
    segs.push({ a: end(1), b: end(-1), key: i, depth: Math.cos(a) + Math.sin(a) })
  }
  segs.sort((p, q) => p.depth - q.depth)
  return (
    <svg className="iso" viewBox="-190 -160 380 330" role="img" aria-label="Line segments standing on a circle, making a half twist as they go round.">
      {segs.map((s) => (
        <g key={s.key}>
          <path className={s.key === 7 ? 'fibre hot' : 'fibre'} d={`M${s.a.join(' ')}L${s.b.join(' ')}`} />
          <circle className="bead" cx={s.a[0]} cy={s.a[1]} r="2.4" /><circle className="bead" cx={s.b[0]} cy={s.b[1]} r="2.4" />
        </g>
      ))}
      <Loop x={0} y={0} z={46} r={92} w={3} />
    </svg>
  )
}

// A short exact sequence: the middle block is built from the outer two.
export function SequenceArt() {
  const s = 46
  return (
    <svg className="iso" viewBox={BOX} role="img" aria-label="Three blocks. The middle one is the first and third stacked together.">
      <Bar x={-129} y={-23} s={s} h={44} className="hot" />
      <path className="guide" d={`M${pt(-78, 0, 8).join(' ')}L${pt(-26, 0, 8).join(' ')}`} />
      <Bar x={-23} y={-23} s={s} h={44} className="hot" />
      <Bar x={-23} y={-23} s={s} h={70} z={44} />
      <path className="guide" d={`M${pt(26, 0, 8).join(' ')}L${pt(80, 0, 8).join(' ')}`} />
      <Bar x={83} y={-23} s={s} h={70} />
    </svg>
  )
}

// Approximating the volume under a hill by blocks.
export function MeasureArt() {
  const n = 6
  const s = 30
  const cells = []
  for (let d = 0; d <= 2 * (n - 1); d++) for (let x = 0; x < n; x++) { const y = d - x; if (y >= 0 && y < n) cells.push([x, y]) }
  return (
    <svg className="iso" viewBox="-190 -120 380 330" role="img" aria-label="A hill made of square columns. The tallest are crimson.">
      {cells.map(([x, y]) => {
        const r2 = (x - 2.2) ** 2 + (y - 2.2) ** 2
        const h = Math.round((8 + 118 * Math.exp(-r2 / 4.2)) / 4) * 4
        return <Bar key={`${x}${y}`} x={x * s} y={y * s} s={s} h={h} className={h > 92 ? 'hot' : ''} />
      })}
    </svg>
  )
}

export function Icon({ rings = 3, accent }) {
  return (
    <svg className="iso" viewBox="-44 -62 88 92" aria-hidden="true">
      <Plane size={44} depth={5} />
      <Tree x={22} y={22} rings={rings} r={14} gap={11} w={3} accent={accent} />
    </svg>
  )
}

const LETTERS = {
  L: ['100', '100', '100', '100', '111'],
  O: ['111', '101', '101', '101', '111'],
  P: ['111', '101', '111', '100', '100'],
  S: ['111', '100', '111', '001', '111'],
}
export function Wordmark() {
  const s = 18
  return (
    <svg className="iso wordmark" viewBox="-22 -100 452 152" role="img" aria-label="LOOPS, spelled in blocks.">
      {'LOOPS'.split('').map((ch, i) => (
        <g key={i} transform={`translate(${i * 86} 0)`}>
          {[4, 3, 2, 1, 0].map((row) => [0, 1, 2].map((col) => LETTERS[ch][row][col] === '1' && (
            <Bar key={`${row}${col}`} x={col * s} y={0} s={s} h={s} z={(4 - row) * s} className={i === 2 ? 'hot' : ''} />
          )))}
        </g>
      ))}
    </svg>
  )
}
