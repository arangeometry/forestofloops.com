'use client'
import { ForestSvg } from './Forest'
import Stage, { usePlaying } from './Stage'

export default function HeroForest() {
  const [playing] = usePlaying()
  return (
    <div className="hero-art">
      <Stage scene="forest" drag={false} playing={playing} label="A forest drawn in isometric view, where every tree is a stack of loops on a trunk. One tree is crimson.">
        <ForestSvg />
      </Stage>
    </div>
  )
}
