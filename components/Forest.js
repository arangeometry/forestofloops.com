import { Plane, Tree } from './Iso'

const U = 46
const full = [
  [0, 1, 4], [1, 0, 5], [0, 4, 3], [2, 2, 6], [4, 0, 4], [1, 5, 5], [3, 1, 3],
  [3, 4, 8, true], [5, 2, 5], [6, 0, 3], [2, 6, 3], [5, 5, 4], [6, 3, 3], [4, 6, 2], [6, 6, 2],
].sort((a, b) => a[0] + a[1] - b[0] - b[1])
const few = [[0, 2, 3], [2, 0, 3], [1, 1, 5, true], [3, 1, 2], [1, 3, 2], [3, 3, 4]].sort((a, b) => a[0] + a[1] - b[0] - b[1])

export function HeroForest() {
  return (
    <svg className="iso hero-art" viewBox="-292 -100 584 440" role="img" aria-label="A forest drawn in isometric view, where every tree is a stack of loops on a trunk. One tree is crimson.">
      <Plane size={U * 7} step={U} depth={10} />
      {full.map(([x, y, n, accent], i) => (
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
