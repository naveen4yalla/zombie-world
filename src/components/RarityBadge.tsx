import type { Rarity } from '../lib/types'
import { RARITY_META } from '../lib/zombie'

export default function RarityBadge({ rarity, size = 'sm' }: { rarity: Rarity; size?: 'sm' | 'md' }) {
  const meta = RARITY_META[rarity]
  const pad = size === 'md' ? 'px-2.5 py-1 text-xs' : 'px-2 py-0.5 text-[10px]'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md font-semibold uppercase tracking-wider ${pad}`}
      style={{
        color: meta.color,
        background: `${meta.color}18`,
        boxShadow: `inset 0 0 0 1px ${meta.color}40`,
      }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: meta.color, boxShadow: `0 0 6px ${meta.glow}` }} />
      {rarity}
    </span>
  )
}
