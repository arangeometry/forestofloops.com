// The mathematics behind the moving pictures, shared by the 3D scenes and their flat fallbacks.
export const turn = ([x, y, z], a) => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)]

// Slide a point of the unit sphere along its meridian from latitude φ to (1 - 2u)φ.
const flip = ([x, y, z], u) => {
  const lat = Math.asin(Math.max(-1, Math.min(1, y)))
  const c = Math.hypot(x, z) || 1e-9
  const k = Math.cos(lat * (1 - 2 * u)) / c
  return [x * k, Math.sin(lat * (1 - 2 * u)), z * k]
}

// Three actions of C₂ on the sphere. Each path runs from the identity (u = 0) to the generator (u = 1).
export const actions = {
  turn: (q, u) => turn(q, Math.PI * u),
  mirror: flip,
  antipodal: (q, u) => turn(flip(q, u), Math.PI * u),
}

export function orbits(path, N = 130) {
  const out = []
  const keep = []
  const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
  for (let i = 0; i < N; i++) {
    const y = 1 - (2 * (i + 0.5)) / N
    const r = Math.sqrt(1 - y * y)
    const a = i * 2.399963
    const q = [r * Math.cos(a), y, r * Math.sin(a)]
    const g = path(q, 1)
    if (far(q, g) < 0.3 || keep.some((k) => far(k, q) < 0.2 || far(k, g) < 0.2)) continue
    keep.push(q, g)
    out.push([q, g])
  }
  return out
}

// Point ψ on the Hopf fibre over the point (θ, φ) of S², after stereographic projection.
export function hopf(theta, phi, psi) {
  const c = Math.cos(theta / 2)
  const s = Math.sin(theta / 2)
  const k = 1 / (1 - s * Math.sin(psi))
  return [c * Math.cos(psi + phi) * k, c * Math.sin(psi + phi) * k, s * Math.cos(psi) * k]
}
export const hopfExtent = (theta) => (1 + Math.sin(theta / 2)) / Math.cos(theta / 2)
export const latitude = (v) => (0.12 + 0.6 * (v / 100)) * Math.PI

export const forest = [
  [0, 1, 4], [1, 0, 5], [0, 4, 3], [2, 2, 6], [4, 0, 4], [1, 5, 5], [3, 1, 3],
  [3, 4, 8, true], [5, 2, 5], [6, 0, 3], [2, 6, 3], [5, 5, 4], [6, 3, 3], [4, 6, 2], [6, 6, 2],
].sort((a, b) => a[0] + a[1] - b[0] - b[1])
