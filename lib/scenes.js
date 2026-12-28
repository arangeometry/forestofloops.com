import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js'
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js'
import { LineMaterial } from 'three/addons/lines/LineMaterial.js'
import { actions, forest, hopf, hopfExtent, latitude, orbits } from './maths'

const V = (p) => new THREE.Vector3(...p)
const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * u * (u * (6 * u - 15) + 10))
const INK = '#0b0b0d'
const CRIMSON = '#8c0b42'
const AZURE = '#009db8'

const gloss = (color, more) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.22, ...more })

function studio(scene, { up = 'y', floor, size = 2.4, overhead = false, strength = 0.2 }) {
  const key = new THREE.DirectionalLight('#ffffff', 2.1)
  const p = overhead ? [0, 0, 6] : [2.6, 4.6, 3.4]
  key.position.set(...(up === 'z' && !overhead ? [p[0], -p[2], p[1]] : p))
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  key.shadow.radius = 5
  key.shadow.blurSamples = 16
  key.shadow.bias = -0.0006
  Object.assign(key.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: 0.5, far: 14 })
  scene.add(key)
  if (floor !== undefined) {
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity: strength }))
    if (up === 'y') { ground.rotation.x = -Math.PI / 2; ground.position.y = floor } else ground.position.z = floor
    ground.receiveShadow = true
    scene.add(ground)
  }
}

const tube = (pts, r, material, segments = 260, closed = false) => {
  const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed), segments, r, 18, closed), material)
  m.castShadow = true
  return m
}
const ball = (r, material) => {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), material)
  m.castShadow = true
  return m
}

const scenes = {
  symmetry({ scene, state }) {
    studio(scene, { floor: -1.42, strength: 0.15 })
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.985, 128, 96), gloss('#f3f2ef', { roughness: 0.42 }))
    globe.castShadow = globe.receiveShadow = true
    scene.add(globe)
    const bead = new THREE.SphereGeometry(0.056, 28, 20)
    const mats = [gloss(CRIMSON), gloss('#85858d')]
    const blue = gloss(AZURE)
    let group
    let pairs
    let sets
    let kind
    const M = new THREE.Matrix4()
    const build = () => {
      if (group) { scene.remove(group); sets.forEach((s) => s.dispose()) }
      kind = state.current.kind
      pairs = orbits(actions[kind])
      group = new THREE.Group()
      sets = mats.map((m) => {
        const s = new THREE.InstancedMesh(bead, m, pairs.length)
        s.castShadow = true
        s.frustumCulled = false
        group.add(s)
        return s
      })
      if (kind === 'turn') {
        for (const y of [-1, 1]) { const b = ball(0.085, blue); b.position.y = y; group.add(b) }
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 2.7, 16), blue)
        group.add(rod)
      } else if (kind === 'mirror') {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.024, 24, 200), blue)
        ring.rotation.x = Math.PI / 2
        ring.castShadow = true
        const pane = new THREE.Mesh(new THREE.CircleGeometry(1.42, 128), new THREE.MeshBasicMaterial({ color: AZURE, transparent: true, opacity: 0.11, side: THREE.DoubleSide, depthWrite: false }))
        pane.rotation.x = Math.PI / 2
        group.add(ring, pane)
      }
      scene.add(group)
    }
    build()
    let start = 0
    return {
      radius: 1.52, from: [0.95, 0.72, 1.9],
      update(t) {
        if (state.current.kind !== kind) { build(); start = t }
        const T = 3.1
        const s = t - start
        const odd = Math.floor(s / T) % 2 === 1
        const u = ease(((s % T) - 0.8) / 1.7)
        pairs.forEach(([q, g], i) => {
          const a = actions[kind](odd ? g : q, u)
          const b = actions[kind](odd ? q : g, u)
          sets[0].setMatrixAt(i, M.makeTranslation(...a))
          sets[1].setMatrixAt(i, M.makeTranslation(...b))
        })
        sets.forEach((x) => { x.instanceMatrix.needsUpdate = true })
      },
    }
  },

  hopf({ scene, state }) {
    studio(scene, { up: 'z', floor: -0.95, strength: 0.16, size: 1.9 })
    const N = 36
    const root = new THREE.Group()
    scene.add(root)
    const mats = Array.from({ length: N }, (_, j) => gloss(new THREE.Color().setHSL(j / N, 0.68, 0.3), { roughness: 0.26 }))
    const rings = mats.map((m) => { const r = new THREE.Mesh(undefined, m); r.castShadow = r.receiveShadow = true; root.add(r); return r })
    const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.03, 24, 16), gloss('#ffffff'), N)
    beads.castShadow = true
    beads.frustumCulled = false
    root.add(beads)
    const M = new THREE.Matrix4()
    let shown = -1
    let lat = state.current.lat
    let theta
    let k
    const build = () => {
      theta = latitude(lat)
      k = 1 / hopfExtent(theta)
      rings[0].geometry?.dispose()
      let geo
      rings.forEach((ring, j) => {
        // Fibres are exact circles, so three points determine each one.
        const [a, b, c] = [0.3, 2.4, 4.5].map((psi) => V(hopf(theta, (2 * Math.PI * j) / N, psi)).multiplyScalar(k))
        const ab = b.clone().sub(a)
        const ac = c.clone().sub(a)
        const n = ab.clone().cross(ac)
        const centre = n.clone().cross(ab).multiplyScalar(ac.lengthSq()).add(ac.clone().cross(n).multiplyScalar(ab.lengthSq())).divideScalar(2 * n.lengthSq()).add(a)
        geo ||= new THREE.TorusGeometry(centre.distanceTo(a), 0.0145, 20, 220)
        ring.geometry = geo
        ring.position.copy(centre)
        ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n.normalize())
      })
      shown = lat
    }
    return {
      radius: 1.08, from: [1.15, -1.7, 1.25], up: 'z',
      update(t, dt) {
        lat += (state.current.lat - lat) * Math.min(1, dt * 9)
        if (Math.abs(lat - shown) > 0.02) build()
        root.rotation.z = t * 0.16
        for (let j = 0; j < N; j++) beads.setMatrixAt(j, M.makeTranslation(...hopf(theta, (2 * Math.PI * j) / N, t * 0.9 + j * 2.39996).map((x) => x * k)))
        beads.instanceMatrix.needsUpdate = true
      },
    }
  },

  blowup({ scene, state }) {
    studio(scene, { up: 'z', overhead: true, size: 2.7 })
    const side = new THREE.DirectionalLight('#ffffff', 0.9)
    side.position.set(3, -4, 2)
    scene.add(side)
    const slab = new THREE.Mesh(new THREE.BoxGeometry(4.6, 4.6, 0.1), new THREE.MeshStandardMaterial({ color: '#fbfbfa', roughness: 0.85 }))
    slab.position.set(-0.1, 0, -0.05)
    slab.receiveShadow = true
    scene.add(slab)
    scene.add(edges(slab, INK, 1.2))
    const pts = []
    for (let i = -2; i <= 2; i++) pts.push(i - 0.1, -2.3, 0.003, i - 0.1, 2.3, 0.003, -2.4, i, 0.003, 2.2, i, 0.003)
    scene.add(lines(pts, '#dcdcd9', 1))
    const at = (s, z) => new THREE.Vector3(s * s - 1, s * (s * s - 1), z)
    const S = Array.from({ length: 161 }, (_, i) => -1.5 + (3 * i) / 160)
    const flat = tube(S.map((s) => at(s, 0.006)), 0.012, new THREE.MeshBasicMaterial({ color: '#8d8d95' }))
    flat.castShadow = false
    scene.add(flat)
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.9, 16), gloss(AZURE))
    pole.rotation.x = Math.PI / 2
    pole.position.z = 0.95
    scene.add(pole)
    const red = gloss(CRIMSON)
    const ends = [-1.5, 1.5].map(() => { const b = ball(0.05, red); scene.add(b); return b })
    const beads = [-1, 1].map(() => { const b = ball(0.088, gloss(AZURE)); scene.add(b); return b })
    let curve
    let shown = -1
    let v = state.current.v
    const build = () => {
      if (curve) { scene.remove(curve); curve.geometry.dispose() }
      const z = (s) => 0.98 + 0.52 * v * s
      curve = tube(S.map((s) => at(s, z(s))), 0.05, red, 300)
      scene.add(curve)
      ends.forEach((b, i) => b.position.copy(at(i ? 1.5 : -1.5, z(i ? 1.5 : -1.5))))
      beads.forEach((b, i) => b.position.copy(at(i ? 1 : -1, z(i ? 1 : -1))))
      shown = v
    }
    return {
      radius: 2.75, from: [2.5, -3.1, 2.3], up: 'z', target: [0, 0, 0.35],
      update(t, dt) {
        v += (state.current.v - v) * Math.min(1, dt * 9)
        if (Math.abs(v - shown) > 0.0005) build()
      },
    }
  },

  cover({ scene }) {
    studio(scene, { up: 'z', floor: -0.62, size: 1.9 })
    const top = (a) => new THREE.Vector3((1 + 0.13 * Math.sin(a / 2)) * Math.cos(a), (1 + 0.13 * Math.sin(a / 2)) * Math.sin(a), 0.42 + 0.27 * Math.cos(a / 2))
    const base = (a) => new THREE.Vector3(Math.cos(a), Math.sin(a), -0.55)
    scene.add(tube(Array.from({ length: 160 }, (_, i) => top((4 * Math.PI * i) / 160)), 0.032, gloss(CRIMSON), 420, true))
    scene.add(tube(Array.from({ length: 80 }, (_, i) => base((2 * Math.PI * i) / 80)), 0.026, gloss('#2a2a2e'), 240, true))
    const beads = [ball(0.082, gloss(AZURE)), ball(0.082, gloss(AZURE)), ball(0.082, gloss('#0b0b0d'))]
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 1, 12), new THREE.MeshBasicMaterial({ color: '#8d8d95' }))
    rod.rotation.x = Math.PI / 2
    scene.add(rod, ...beads)
    return {
      radius: 1.34, from: [1.3, -1.9, 1.5], up: 'z',
      update(t) {
        const a = t * 0.8 + 0.6
        const p = [top(a), top(a + 2 * Math.PI), base(a)]
        beads.forEach((b, i) => b.position.copy(p[i]))
        const hi = p[0].z > p[1].z ? p[0] : p[1]
        rod.scale.y = hi.distanceTo(p[2])
        rod.position.copy(hi).add(p[2]).multiplyScalar(0.5)
        rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), hi.clone().sub(p[2]).normalize())
      },
    }
  },

  // Line-drawn forest: flat white solids with ink outlines, matched exactly to the SVG it replaces.
  forest({ scene, el }) {
    const U = 46
    const S = U * 7
    const root = new THREE.Group()
    root.position.set(S / 2, S / 2, 0)
    scene.add(root)
    const g = new THREE.Group()
    g.position.set(-S / 2, -S / 2, 0)
    root.add(g)
    const flat = (c) => new THREE.MeshBasicMaterial({ color: c, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })
    const slab = new THREE.Mesh(new THREE.BoxGeometry(S, S, 10), [flat('#ececea'), flat('#ececea'), flat('#d6d6d2'), flat('#d6d6d2'), flat('#ffffff'), flat('#ffffff')])
    slab.position.set(S / 2, S / 2, -5)
    g.add(slab, edges(slab, INK, 1.15))
    const grid = []
    for (let i = 1; i < 7; i++) grid.push(i * U, 0, 0.1, i * U, S, 0.1, 0, i * U, 0.1, S, i * U, 0.1)
    g.add(lines(grid, '#dfdfdc', 1))
    const sun = new THREE.DirectionalLight('#ffffff', 1)
    sun.position.set(S / 2 - 120, S / 2 + 260, 420)
    sun.target.position.set(S / 2, S / 2, 0)
    sun.castShadow = true
    sun.shadow.mapSize.set(2048, 2048)
    sun.shadow.radius = 7
    Object.assign(sun.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300, near: 10, far: 1000 })
    scene.add(sun, sun.target)
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(S, S), new THREE.ShadowMaterial({ opacity: 0.13 }))
    ground.position.set(S / 2, S / 2, 0.2)
    ground.receiveShadow = true
    g.add(ground)
    const ink = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide })
    const inkRed = new THREE.MeshBasicMaterial({ color: '#4d0424', side: THREE.BackSide })
    const line = new THREE.MeshBasicMaterial({ color: INK })
    const lineRed = new THREE.MeshBasicMaterial({ color: '#4d0424' })
    const white = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.62 })
    const red = new THREE.MeshLambertMaterial({ color: '#c02a66', emissive: '#a3144f', emissiveIntensity: 0.75 })
    const rings = []
    for (const [mx, my, n, accent] of forest) {
      const x = (my + 0.5) * U
      const y = (mx + 0.5) * U
      const height = 14 + (n - 1) * 14 + 12
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, height, 12), accent ? lineRed : line)
      trunk.rotation.x = Math.PI / 2
      trunk.position.set(x, y, height / 2)
      g.add(trunk)
      for (let i = 0; i < n; i++) {
        const r = 16 * (1 - (0.72 * i) / Math.max(n, 5))
        const ring = new THREE.Group()
        const body = new THREE.Mesh(new THREE.TorusGeometry(r, 2, 20, 72), accent ? red : white)
        body.castShadow = true
        ring.add(body, new THREE.Mesh(new THREE.TorusGeometry(r, 2.85, 20, 72), accent ? inkRed : ink))
        ring.position.set(x, y, 14 + i * 14)
        g.add(ring)
        rings.push({ ring, z: 14 + i * 14, i, d: Math.hypot(x - 4.5 * U, y - 3.5 * U), s: (mx * 7 + my) * 1.7 + i })
      }
    }
    let px = 0
    let py = 0
    const move = (e) => { px = e.clientX / window.innerWidth - 0.5; py = e.clientY / window.innerHeight - 0.5 }
    window.addEventListener('pointermove', move, { passive: true })
    return {
      ortho: [584, 470], target: [120, 120, 0], from: [1, 1, 1], up: 'z', plain: true,
      update(t, dt) {
        const p = (t % 6) - 1
        for (const o of rings) {
          const x = (p * 210 - o.d - o.i * 16) / 62
          const lift = p > 0 ? 13 * Math.exp(-x * x) : 0
          o.ring.position.z = o.z + lift
          o.ring.rotation.set(Math.sin(t * 1.1 + o.s) * 0.012 + lift * 0.006, Math.cos(t * 0.9 + o.s) * 0.012, 0)
        }
        const k = Math.min(1, dt * 3)
        root.rotation.z += (px * 0.16 - root.rotation.z) * k
        root.rotation.x += (py * 0.05 - root.rotation.x) * k
      },
      dispose: () => window.removeEventListener('pointermove', move),
    }
  },
}

function lines(points, color, width) {
  const geo = new LineSegmentsGeometry()
  geo.setPositions(points)
  return new LineSegments2(geo, new LineMaterial({ color, linewidth: width }))
}
function edges(mesh, color, width) {
  const e = new THREE.EdgesGeometry(mesh.geometry)
  const l = lines(e.attributes.position.array, color, width)
  l.position.copy(mesh.position)
  return l
}

export function mount(el, name, state, { drag }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  const scene = new THREE.Scene()
  const it = scenes[name]({ scene, state, el })
  let env
  if (!it.plain) {
    renderer.toneMapping = THREE.NeutralToneMapping
    const pm = new THREE.PMREMGenerator(renderer)
    env = pm.fromScene(new RoomEnvironment(), 0.04).texture
    pm.dispose()
    scene.environment = env
    scene.environmentIntensity = 0.5
  }
  const target = V(it.target || [0, 0, 0])
  const dir = V(it.from).normalize()
  const camera = it.ortho ? new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 4000) : new THREE.PerspectiveCamera(26, 1, 0.1, 60)
  if (it.up === 'z') camera.up.set(0, 0, 1)
  el.append(renderer.domElement)
  const controls = drag ? new OrbitControls(camera, renderer.domElement) : null
  if (controls) {
    Object.assign(controls, { enableZoom: false, enablePan: false, enableDamping: true, dampingFactor: 0.07, rotateSpeed: 0.8 })
    controls.target.copy(target)
    renderer.domElement.style.touchAction = 'pan-y' // let phones scroll past the picture
  }
  let placed = false
  const fit = () => {
    const w = el.clientWidth || 1
    const h = el.clientHeight || 1
    renderer.setSize(w, h, false)
    if (it.ortho) {
      const k = Math.sqrt(1.5) // true isometric foreshortening against the SVG's units
      const s = Math.max(it.ortho[0] / w, it.ortho[1] / h) / k / 2
      Object.assign(camera, { left: -w * s, right: w * s, top: h * s, bottom: -h * s })
      camera.position.copy(target).addScaledVector(dir, 1500)
    } else {
      camera.aspect = w / h
      const half = THREE.MathUtils.degToRad(camera.fov / 2)
      const reach = it.radius / Math.sin(Math.min(half, Math.atan(Math.tan(half) * camera.aspect)))
      const now = camera.position.clone().sub(target)
      camera.position.copy(target).addScaledVector(placed ? now.normalize() : dir, reach)
      placed = true
    }
    camera.lookAt(target)
    camera.updateProjectionMatrix()
  }
  fit()
  const ro = new ResizeObserver(fit)
  ro.observe(el)
  let t = 0
  let last = 0
  const frame = (now) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016
    last = now
    if (state.current.playing) t += dt
    it.update(t, dt)
    controls?.update()
    renderer.render(scene, camera)
  }
  const io = new IntersectionObserver(([e]) => { last = 0; renderer.setAnimationLoop(e.isIntersecting ? frame : null) })
  io.observe(el)
  frame(performance.now())
  return () => {
    renderer.setAnimationLoop(null)
    io.disconnect()
    ro.disconnect()
    controls?.dispose()
    it.dispose?.()
    env?.dispose()
    scene.traverse((o) => { o.geometry?.dispose(); [].concat(o.material || []).forEach((m) => m.dispose()) })
    renderer.dispose()
    renderer.domElement.remove()
  }
}
