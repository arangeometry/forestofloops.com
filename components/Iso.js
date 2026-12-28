import { pt, poly, arcs, r2 } from '../lib/iso'

export function Plane({ size, z = 0, step, className = 'plane', depth = 0 }) {
  const lines = []
  if (step) {
    for (let i = step; i < size; i += step) {
      lines.push([[i, 0, z], [i, size, z]], [[0, i, z], [size, i, z]])
    }
  }
  return (
    <g className={className}>
      {depth > 0 && (
        <>
          <polygon className="side" points={poly([[0, size, z], [size, size, z], [size, size, z - depth], [0, size, z - depth]])} />
          <polygon className="side dark" points={poly([[size, 0, z], [size, size, z], [size, size, z - depth], [size, 0, z - depth]])} />
        </>
      )}
      <polygon className="top" points={poly([[0, 0, z], [size, 0, z], [size, size, z], [0, size, z]])} />
      {lines.map((l, i) => (
        <polyline key={i} className="grid" points={poly(l)} />
      ))}
    </g>
  )
}

function Tube({ d, w }) {
  return (
    <>
      <path d={d} className="tube-ink" strokeWidth={w + 2.4} />
      <path d={d} className="tube-fill" strokeWidth={w} />
    </>
  )
}

export function Loop({ x, y, z = 0, r, w = 4 }) {
  const [cx, cy] = pt(x, y, z)
  const a = arcs(cx, cy, r)
  return (
    <>
      <Tube d={a.back} w={w} />
      <Tube d={a.front} w={w} />
    </>
  )
}

// A conifer: loops of shrinking radius threaded on a trunk, drawn bottom to top.
export function Tree({ x, y, z = 0, rings, r = 16, gap = 14, w = 4, accent, delay = 0 }) {
  const base = z + 14
  const top = Math.max(rings, 5)
  const parts = [<path key="t0" className="trunk" d={`M${pt(x, y, z).join(' ')}L${pt(x, y, base).join(' ')}`} />]
  for (let i = 0; i < rings; i++) {
    const h = base + i * gap
    const [cx, cy] = pt(x, y, h)
    const a = arcs(cx, cy, r2(r * (1 - (0.72 * i) / top)))
    const next = pt(x, y, h + (i === rings - 1 ? 12 : gap))
    parts.push(
      <g key={i} className="ring" style={{ animationDelay: `${delay + i * 70}ms` }}>
        <Tube d={a.back} w={w} />
        <path className="trunk" d={`M${cx} ${cy}L${next.join(' ')}`} />
        <Tube d={a.front} w={w} />
      </g>
    )
  }
  return <g className={accent ? 'tree accent' : 'tree'}>{parts}</g>
}

// The nodal cubic y² = x²(x + 1). With lift > 0 the height is the slope y/x,
// which is exactly the curve's strict transform after blowing up the origin.
export function cubicPath({ cx, cy, z = 0, scale, lift = 0 }) {
  const out = []
  for (let i = 0; i <= 80; i++) {
    const t = -1.5 + (3 * i) / 80
    out.push([cx + scale * (t * t - 1), cy + scale * t * (t * t - 1), z + lift * t])
  }
  return out
}
export function Curve({ points, className = 'curve' }) {
  return <polyline className={className} points={poly(points)} />
}

export function Bar({ x, y, s, h, z = 0, className = '' }) {
  const t = z + h
  return (
    <g className={`bar ${className}`}>
      <polygon className="left" points={poly([[x, y + s, z], [x + s, y + s, z], [x + s, y + s, t], [x, y + s, t]])} />
      <polygon className="right" points={poly([[x + s, y, z], [x + s, y + s, z], [x + s, y + s, t], [x + s, y, t]])} />
      <polygon className="cap" points={poly([[x, y, t], [x + s, y, t], [x + s, y + s, t], [x, y + s, t]])} />
    </g>
  )
}
