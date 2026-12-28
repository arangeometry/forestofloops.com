'use client'
import { useState } from 'react'
import Blowup from './Blowup'
import Stage from './Stage'

export default function BlowupPlay() {
  const [v, setV] = useState(45)
  return (
    <div className="panel">
      <Stage scene="blowup" v={v / 100} label="A looped curve floating above a plane. Its shadow on the plane crosses itself."><Blowup amount={v / 100} /></Stage>
      <div className="slider">
        <label htmlFor="lift">Pull the crossing apart</label>
        <input id="lift" type="range" min="0" max="100" value={v} onChange={(e) => setV(Number(e.target.value))} />
        <p aria-live="polite">{v === 0 ? 'Flat: the curve crosses itself at one point.' : 'Lifted: the crossing has become two separate points.'}</p>
      </div>
    </div>
  )
}
