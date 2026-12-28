import { Plane, Tree } from './Iso'
import { forest } from '../lib/maths'

const U = 46
const few = [[0, 2, 3], [2, 0, 3], [1, 1, 5, true], [3, 1, 2], [1, 3, 2], [3, 3, 4]].sort((a, b) => a[0] + a[1] - b[0] - b[1])

export function ForestSvg() {
  return (
    <svg className="iso" viewBox="-292 -115 584 470" role="img" aria-label="A forest drawn in isometric view, where every tree is a stack of loops on a trunk. One tree is crimson.">
      <Plane size={U * 7} step={U} depth={10} />
      {forest.map(([x, y, n, accent], i) => (
        <Tree key={i} x={(x + 0.5) * U} y={(y + 0.5) * U} rings={n} accent={accent} delay={i * 45} />
      ))}
    </svg>
  )
}

export function SmallForest() {
  return (
    <svg className="iso" viewBox="-190 -140 380 360" role="img" aria-label="Six trees made of loops, arranged symmetrically.">
      <Plane size={200} step={50} depth={6} />
      {few.map(([x, y, n, accent], i) => <Tree key={i} x={(x + 0.5) * 50} y={(y + 0.5) * 50} rings={n} r={18} gap={15} accent={accent} />)}
    </svg>
  )
}
