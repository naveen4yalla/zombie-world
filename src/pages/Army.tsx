import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Swords, Skull } from 'lucide-react'
import { useGame } from '../context/GameContext'
import ZombieCard from '../components/ZombieCard'
import MintButton from '../components/MintButton'
import { powerScore, RARITY_ORDER } from '../lib/zombie'
import type { Rarity } from '../lib/types'

type SortKey = 'power' | 'level' | 'recent' | 'rarity'

export default function Army() {
  const { army } = useGame()
  const [sort, setSort] = useState<SortKey>('power')
  const [filter, setFilter] = useState<Rarity | 'All'>('All')

  const list = useMemo(() => {
    let out = [...army]
    if (filter !== 'All') out = out.filter((z) => z.rarity === filter)
    out.sort((a, b) => {
      switch (sort) {
        case 'level':
          return b.level - a.level
        case 'recent':
          return b.mintedAt - a.mintedAt
        case 'rarity':
          return RARITY_ORDER.indexOf(b.rarity) - RARITY_ORDER.indexOf(a.rarity)
        default:
          return powerScore(b) - powerScore(a)
      }
    })
    return out
  }, [army, sort, filter])

  const totalPower = army.reduce((n, z) => n + powerScore(z), 0)
  const wins = army.reduce((n, z) => n + z.wins, 0)

  return (
    <div className="mx-auto max-w-7xl px-5 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-50">My Army</h1>
          <p className="mt-1 text-sm text-slate-400">
            <span className="font-mono text-slate-300">{army.length}</span> specimens ·{' '}
            <span className="font-mono text-toxic-300">{totalPower}</span> total power ·{' '}
            <span className="font-mono text-slate-300">{wins}</span> career wins
          </p>
        </div>
        <MintButton />
      </div>

      {/* controls */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <div className="flex overflow-hidden rounded-lg border border-white/10">
          {(['All', ...RARITY_ORDER] as const).map((r) => (
            <button
              key={r}
              onClick={() => setFilter(r)}
              className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                filter === r ? 'bg-toxic-400/15 text-toxic-300' : 'text-slate-400 hover:bg-white/5'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-slate-500">Sort</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-lg border border-white/10 bg-biohazard-800 px-2.5 py-1.5 text-xs text-slate-200 focus:border-toxic-400/50 focus:outline-none"
          >
            <option value="power">Power</option>
            <option value="level">Level</option>
            <option value="rarity">Rarity</option>
            <option value="recent">Recently minted</option>
          </select>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="mt-16 flex flex-col items-center rounded-2xl border border-dashed border-white/10 py-16 text-center">
          <Skull size={36} className="text-slate-600" />
          <p className="mt-4 text-slate-300">
            {army.length === 0 ? 'Your crypt is empty.' : `No ${filter} zombies yet.`}
          </p>
          <p className="mt-1 text-sm text-slate-500">Mint your first mutant to start your army.</p>
          <div className="mt-5">
            <MintButton />
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((z) => (
            <ZombieCard
              key={z.id}
              zombie={z}
              to={`/zombie/${z.id}`}
              footer={
                <Link
                  to="/battle"
                  onClick={(e) => e.stopPropagation()}
                  className="btn-ghost w-full py-2 text-xs"
                >
                  <Swords size={13} /> Send to arena
                </Link>
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}
