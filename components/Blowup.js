import { Plane, Curve, cubicPath } from './Iso'
import { pt } from '../lib/iso'

const C = { cx: 92, cy: 100, scale: 44 }
const Z = 100

// amount 0..1 raises each point in proportion to the slope y/x of the line joining it to the node.
export default function Blowup({ amount = 1 }) {
  const lift = 34 * amount
  const node = pt(C.cx, C.cy, 0)
  const ends = [-1, 1].map((t) => pt(C.cx, C.cy, Z + lift * t))
  return (
    <svg className="iso" viewBox="-190 -150 380 370" role="img" aria-label="A looped curve floating above a plane. Its shadow on the plane crosses itself.">
      <Plane size={200} depth={6} />
      <Curve points={cubicPath(C)} className="curve shadow" />
      <path className="guide" d={`M${node.join(' ')}L${pt(C.cx, C.cy, Z + 34).join(' ')}`} />
      <Curve points={cubicPath({ ...C, z: Z, lift })} className="curve accent" />
      <circle className="dot" cx={node[0]} cy={node[1]} r="4.5" />
      {ends.map((p, i) => <circle key={i} className="dot accent" cx={p[0]} cy={p[1]} r="5.5" />)}
    </svg>
  )
}
