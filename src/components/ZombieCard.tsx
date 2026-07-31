import { Link } from 'react-router-dom'
import { Trophy } from 'lucide-react'
import type { Zombie } from '../lib/types'
import { powerScore, RARITY_META, shortDna } from '../lib/zombie'
import ZombieAvatar from './ZombieAvatar'
import RarityBadge from './RarityBadge'
import StatBars from './StatBar'

interface Props {
  zombie: Zombie
  to?: string
  footer?: React.ReactNode
  compact?: boolean
}

export default function ZombieCard({ zombie, to, footer, compact = false }: Props) {
  const meta = RARITY_META[zombie.rarity]
  const winRate =
    zombie.wins + zombie.losses > 0
      ? Math.round((zombie.wins / (zombie.wins + zombie.losses)) * 100)
      : 0

  const inner = (
    <div
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-biohazard-800/60 p-4 card-hover"
      style={{ boxShadow: 'var(--tw-shadow)' }}
    >
      {/* rarity top accent */}
      <div
        className="absolute inset-x-0 top-0 h-[2px] opacity-70 transition-opacity group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${meta.color}, transparent)` }}
      />
      <div className="flex items-start gap-3">
        <ZombieAvatar dna={zombie.dna} rarity={zombie.rarity} size={compact ? 64 : 84} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate font-display text-sm font-semibold text-slate-100">{zombie.name}</h3>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            <RarityBadge rarity={zombie.rarity} />
            <span className="rounded-md bg-biohazard-700/80 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              LV {zombie.level}
            </span>
          </div>
          <p className="mt-1.5 font-mono text-[10px] text-slate-500">{shortDna(zombie.dna)}</p>
        </div>
      </div>

      {!compact && (
        <div className="mt-3.5">
          <StatBars stats={zombie.stats} />
        </div>
      )}

      <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-2.5 text-[11px]">
        <span className="flex items-center gap-1.5 font-mono text-slate-400">
          <Trophy size={12} className="text-toxic-400" />
          {zombie.wins}W / {zombie.losses}L
        </span>
        <span className="font-mono text-slate-400">
          {winRate}% · <span className="text-toxic-300">{powerScore(zombie)} PWR</span>
        </span>
      </div>

      {footer && <div className="mt-3">{footer}</div>}
    </div>
  )

  if (to) {
    return (
      <Link to={to} className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-toxic-400/60 rounded-2xl">
        {inner}
      </Link>
    )
  }
  return inner
}
