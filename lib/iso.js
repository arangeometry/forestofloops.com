// Isometric projection helpers shared by every drawing on the site.
const C = Math.cos(Math.PI / 6)
export const r2 = (n) => Math.round(n * 100) / 100
export const pt = (x, y, z = 0) => [r2((x - y) * C), r2((x + y) * 0.5 - z)]
export const poly = (points) => points.map((p) => pt(...p).join(',')).join(' ')

// A circle lying flat in the ground plane projects to an axis-aligned ellipse.
export const RX = Math.sqrt(2) * C
export const RY = Math.SQRT1_2
export function arcs(cx, cy, r) {
  const rx = r2(r * RX)
  const ry = r2(r * RY)
  const a = r2(cx - rx)
  const b = r2(cx + rx)
  return {
    back: `M${a} ${cy}A${rx} ${ry} 0 0 1 ${b} ${cy}`,
    front: `M${a} ${cy}A${rx} ${ry} 0 0 0 ${b} ${cy}`,
  }
}
