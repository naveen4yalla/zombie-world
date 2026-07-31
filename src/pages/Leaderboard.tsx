import { useMemo } from 'react'
import { Crown, Medal } from 'lucide-react'
import ZombieAvatar from '../components/ZombieAvatar'
import RarityBadge from '../components/RarityBadge'
import { leaderboard } from '../lib/mock'

function rankStyle(rank: number) {
  if (rank === 1) return { color: '#f59e0b', label: 'text-amber-400' }
  if (rank === 2) return { color: '#cbd5e1', label: 'text-slate-300' }
  if (rank === 3) return { color: '#d97706', label: 'text-amber-600' }
  return { color: '#64748b', label: 'text-slate-500' }
}

export default function Leaderboard() {
  const entries = useMemo(() => leaderboard(), [])
  const podium = entries.slice(0, 3)
  const rest = entries.slice(3)

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-slate-50">Leaderboard</h1>
        <p className="mt-1 text-sm text-slate-400">The deadliest hunters and their champions this season.</p>
      </div>

      {/* podium */}
      <div className="mb-8 grid gap-3 sm:grid-cols-3">
        {podium.map((e) => {
          const rs = rankStyle(e.rank)
          return (
            <div
              key={e.zombie.id}
              className={`relative overflow-hidden rounded-2xl border bg-biohazard-800/50 p-5 text-center ${
                e.rank === 1 ? 'sm:-translate-y-2' : ''
              }`}
              style={{ borderColor: `${rs.color}40`, boxShadow: `0 0 40px -18px ${rs.color}` }}
            >
              <div className="absolute right-3 top-3">
                {e.rank === 1 ? <Crown size={18} className="text-amber-400" /> : <Medal size={16} style={{ color: rs.color }} />}
              </div>
              <div className={`font-display text-3xl font-bold ${rs.label}`}>#{e.rank}</div>
              <div className="mx-auto my-3 w-fit">
                <ZombieAvatar dna={e.zombie.dna} rarity={e.zombie.rarity} size={100} float={e.rank === 1} />
              </div>
              <div className="font-mono text-sm text-slate-100">{e.player}</div>
              <div className="mt-1 flex justify-center">
                <RarityBadge rarity={e.zombie.rarity} />
              </div>
              <div className="mt-3 flex justify-center gap-4 border-t border-white/5 pt-3 text-xs">
                <div>
                  <div className="stat-num font-bold text-toxic-300">{e.power}</div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-500">Power</div>
                </div>
                <div>
                  <div className="stat-num font-bold text-slate-200">{e.wins}</div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-500">Wins</div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* table */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.06]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/[0.06] bg-biohazard-800/60 text-left text-[11px] uppercase tracking-wider text-slate-500">
              <th className="px-4 py-3 font-medium">Rank</th>
              <th className="px-4 py-3 font-medium">Player</th>
              <th className="px-4 py-3 font-medium">Champion</th>
              <th className="hidden px-4 py-3 font-medium sm:table-cell">Rarity</th>
              <th className="px-4 py-3 text-right font-medium">Wins</th>
              <th className="px-4 py-3 text-right font-medium">Power</th>
            </tr>
          </thead>
          <tbody>
            {rest.map((e) => (
              <tr key={e.zombie.id} className="border-b border-white/[0.04] transition-colors last:border-0 hover:bg-white/[0.02]">
                <td className="px-4 py-3 font-mono font-semibold text-slate-500">#{e.rank}</td>
                <td className="px-4 py-3 font-mono text-slate-200">{e.player}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <ZombieAvatar dna={e.zombie.dna} rarity={e.zombie.rarity} size={36} />
                    <span className="font-display text-sm font-medium text-slate-100">{e.zombie.name}</span>
                  </div>
                </td>
                <td className="hidden px-4 py-3 sm:table-cell">
                  <RarityBadge rarity={e.zombie.rarity} />
                </td>
                <td className="px-4 py-3 text-right font-mono text-slate-300">{e.wins}</td>
                <td className="px-4 py-3 text-right font-mono font-bold text-toxic-300">{e.power}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
