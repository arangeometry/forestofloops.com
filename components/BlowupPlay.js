'use client'
import { useState } from 'react'
import Blowup from './Blowup'

export default function BlowupPlay() {
  const [v, setV] = useState(35)
  return (
    <div className="panel">
      <Blowup amount={v / 100} />
      <div className="slider">
        <label htmlFor="lift">Pull the crossing apart</label>
        <input id="lift" type="range" min="0" max="100" value={v} onChange={(e) => setV(Number(e.target.value))} />
        <p aria-live="polite">{v === 0 ? 'Flat: the curve crosses itself at one point.' : 'Lifted: the crossing has become two separate points.'}</p>
      </div>
    </div>
  )
}
