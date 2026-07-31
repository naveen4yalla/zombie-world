import { Heart, Swords, Shield, Zap } from 'lucide-react'
import type { ZombieStats } from '../lib/types'

const CONFIG = {
  health: { label: 'HP', icon: Heart, color: '#84dd1f', max: 220 },
  attack: { label: 'ATK', icon: Swords, color: '#ef4444', max: 130 },
  defense: { label: 'DEF', icon: Shield, color: '#38bdf8', max: 110 },
  speed: { label: 'SPD', icon: Zap, color: '#f59e0b', max: 130 },
} as const

export function StatRow({ stat, value }: { stat: keyof ZombieStats; value: number }) {
  const c = CONFIG[stat]
  const Icon = c.icon
  const pct = Math.min(100, (value / c.max) * 100)
  return (
    <div className="flex items-center gap-2">
      <Icon size={13} style={{ color: c.color }} className="shrink-0" />
      <span className="w-8 shrink-0 font-mono text-[11px] text-slate-500">{c.label}</span>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-biohazard-700">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: c.color, boxShadow: `0 0 8px ${c.color}80` }}
        />
      </div>
      <span className="w-7 shrink-0 text-right font-mono text-[11px] font-medium text-slate-300">{value}</span>
    </div>
  )
}

export default function StatBars({ stats }: { stats: ZombieStats }) {
  return (
    <div className="space-y-1.5">
      <StatRow stat="health" value={stats.health} />
      <StatRow stat="attack" value={stats.attack} />
      <StatRow stat="defense" value={stats.defense} />
      <StatRow stat="speed" value={stats.speed} />
    </div>
  )
}
