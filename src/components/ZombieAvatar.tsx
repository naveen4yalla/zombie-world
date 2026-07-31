import { useState } from 'react'
import type { Rarity } from '../lib/types'
import { artUrl, RARITY_META } from '../lib/zombie'

interface Props {
  dna: string
  rarity: Rarity
  size?: number
  className?: string
  float?: boolean
}

export default function ZombieAvatar({ dna, rarity, size = 120, className = '', float = false }: Props) {
  const [loaded, setLoaded] = useState(false)
  const meta = RARITY_META[rarity]
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-xl ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 50% 35%, ${meta.color}22, transparent 70%), #0a0f18`,
        boxShadow: loaded ? `inset 0 0 0 1px ${meta.color}30` : undefined,
      }}
    >
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-biohazard-700/60" />
      )}
      <img
        src={artUrl(dna, Math.max(200, Math.round(size)))}
        alt={`Zombie ${dna}`}
        width={size}
        height={size}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-contain p-1 transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${float ? 'animate-float' : ''}`}
        style={{ filter: `drop-shadow(0 6px 14px ${meta.glow})` }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-white/5 to-transparent" />
    </div>
  )
}
