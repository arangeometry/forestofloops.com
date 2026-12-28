import { Bar } from './Iso'
import { pt } from '../lib/iso'

// Orders of the stable homotopy groups of spheres, stems 1 to 15.
const orders = [2, 2, 24, 1, 1, 2, 240, 4, 8, 6, 504, 1, 3, 4, 960]
const isJ = (n) => n % 4 === 3
const S = 30
const STEP = 46

export function SmallStems() {
  return (
    <svg className="stems-svg small" viewBox="-40 -170 380 360" role="img" aria-label="Isometric bars, with every fourth one tall.">
      {orders.slice(0, 7).map((o, k) => (
        <Bar key={k} x={k * STEP} y={0} s={S} h={5 + Math.log2(o) * 18} className={isJ(k + 1) ? 'hot' : ''} />
      ))}
    </svg>
  )
}

export default function Stems() {
  return (
    <figure className="stems">
      <div className="scroll" tabIndex={0} role="region" aria-label="Chart of stable stems">
        <svg viewBox="-40 -265 720 690" className="stems-svg" role="img" aria-label={`Number of elements in stable stems 1 to 15: ${orders.join(', ')}.`}>
          {orders.map((o, k) => {
            const n = k + 1
            const h = 5 + Math.log2(o) * 22
            const x = k * STEP
            const [cx, cy] = pt(x + S / 2, S / 2, h)
            const [lx, ly] = pt(x + S / 2, S + 26, 0)
            return (
              <g key={n}>
                <Bar x={x} y={0} s={S} h={h} className={isJ(n) ? 'hot' : ''} />
                <text className={isJ(n) ? 'val hot' : 'val'} x={cx} y={cy - 22} textAnchor="middle">{o}</text>
                <text className="axis" x={lx} y={ly + 6} textAnchor="middle">{n}</text>
              </g>
            )
          })}
        </svg>
      </div>
      <figcaption>
        Number of elements in the nth stable homotopy group of spheres, for n = 1 to 15. Bar heights use a log scale.
      </figcaption>
    </figure>
  )
}
