'use client'
import { useRef, useState } from 'react'
import { poly } from '../lib/iso'
import { Tree } from './Iso'

const N = 6
const U = 52
const MAX = 7
const start = { '2,2': 4, '3,1': 2, '1,4': 3 }

export default function Plant() {
  const [trees, setTrees] = useState(start)
  const [cur, setCur] = useState([2, 2])
  const [c2, setC2] = useState(false)
  const tiles = useRef({})
  const total = Object.values(trees).reduce((a, b) => a + b, 0)

  // C₂ acts by swapping the two ground coordinates, which flips the picture left to right.
  const twin = (k) => k.split(',').reverse().join(',')
  const add = (k) => setTrees((t) => {
    const n = Math.min(MAX, (t[k] || 0) + 1)
    return c2 ? { ...t, [k]: n, [twin(k)]: n } : { ...t, [k]: n }
  })
  const toggle = () => {
    if (!c2) {
      setTrees((t) => {
        const out = { ...t }
        Object.keys(t).forEach((k) => { out[k] = out[twin(k)] = Math.max(t[k], t[twin(k)] || 0) })
        return out
      })
    }
    setC2(!c2)
  }
  const fixed = Object.keys(trees).filter((k) => k === twin(k)).reduce((a, k) => a + trees[k], 0)
  const onKey = (e, x, y) => {
    const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key]
    if (d) {
      e.preventDefault()
      const nx = Math.max(0, Math.min(N - 1, x + d[0]))
      const ny = Math.max(0, Math.min(N - 1, y + d[1]))
      setCur([nx, ny])
      tiles.current[`${nx},${ny}`]?.focus()
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      add(`${x},${y}`)
    }
  }

  const cells = []
  for (let s = 0; s <= 2 * (N - 1); s++) for (let x = 0; x < N; x++) if (s - x >= 0 && s - x < N) cells.push([x, s - x])
  const g = 3

  return (
    <div className="panel plant">
      <div className="plant-bar">
        <p aria-live="polite">
          <b>{total}</b> {total === 1 ? 'loop' : 'loops'}
          <span className="pi">
            π<sub>1</sub> = {total === 0 ? 'trivial' : total === 1 ? 'ℤ' : <>F<sub>{total}</sub></>}
          </span>
        </p>
        <div className="plant-btns">
          <button type="button" aria-pressed={c2} onClick={toggle}>C<sub>2</sub> symmetry</button>
          <button type="button" onClick={() => setTrees({})} disabled={total === 0}>Clear</button>
        </div>
      </div>
      <svg className="iso" viewBox="-285 -105 570 430" role="group" aria-label="Six by six field. Use arrow keys to move and Enter to add a loop.">
        {cells.map(([x, y]) => {
          const k = `${x},${y}`
          const c = [[x * U + g, y * U + g], [(x + 1) * U - g, y * U + g], [(x + 1) * U - g, (y + 1) * U - g], [x * U + g, (y + 1) * U - g]]
          return (
            <polygon
              key={k}
              ref={(el) => { tiles.current[k] = el }}
              className={c2 && x === y ? 'tile fixed' : 'tile'}
              points={poly(c)}
              role="button"
              tabIndex={cur[0] === x && cur[1] === y ? 0 : -1}
              aria-label={`Row ${y + 1}, column ${x + 1}: ${trees[k] || 0} ${trees[k] === 1 ? 'loop' : 'loops'}`}
              onClick={() => { setCur([x, y]); add(k) }}
              onKeyDown={(e) => onKey(e, x, y)}
            />
          )
        })}
        <g pointerEvents="none">
          {cells.filter(([x, y]) => trees[`${x},${y}`]).map(([x, y]) => (
            <Tree key={`${x},${y}`} x={(x + 0.5) * U} y={(y + 0.5) * U} rings={trees[`${x},${y}`]} r={18} accent />
          ))}
        </g>
      </svg>
      <p className="plant-note">
        {c2 ? (
          <>C<sub>2</sub> swaps the two halves of the field. Trees on the shaded line go to themselves ({fixed} {fixed === 1 ? 'loop' : 'loops'}), and every other tree trades places with its twin.</>
        ) : (
          'Tie each loop to its trunk and the whole forest shrinks to a bouquet of circles, so its fundamental group is free with one generator per loop.'
        )}
      </p>
    </div>
  )
}
