import { useMemo, useState } from 'react'
import { ShoppingCart, Check, TrendingUp, Wallet } from 'lucide-react'
import { useGame } from '../context/GameContext'
import ZombieCard from '../components/ZombieCard'
import { marketListings } from '../lib/mock'
import { powerScore, RARITY_ORDER } from '../lib/zombie'
import type { Rarity } from '../lib/types'

type PriceSort = 'low' | 'high' | 'power'

export default function Marketplace() {
  const { army, balanceEth, buy, connected } = useGame()
  const listings = useMemo(() => marketListings(), [])
  const [filter, setFilter] = useState<Rarity | 'All'>('All')
  const [sort, setSort] = useState<PriceSort>('low')
  const [bought, setBought] = useState<Record<string, boolean>>({})
  const [error, setError] = useState('')

  const owned = useMemo(() => new Set(army.map((z) => z.id)), [army])

  const list = useMemo(() => {
    let out = listings.filter((l) => filter === 'All' || l.zombie.rarity === filter)
    out = [...out].sort((a, b) => {
      if (sort === 'low') return a.priceEth - b.priceEth
      if (sort === 'high') return b.priceEth - a.priceEth
      return powerScore(b.zombie) - powerScore(a.zombie)
    })
    return out
  }, [listings, filter, sort])

  const floor = Math.min(...listings.map((l) => l.priceEth))
  const totalListed = listings.length

  function handleBuy(id: string, price: number) {
    const listing = listings.find((l) => l.zombie.id === id)
    if (!listing) return
    setError('')
    if (!connected) {
      setError('Connect your (demo) wallet to purchase.')
      return
    }
    const ok = buy(listing.zombie, price)
    if (ok) setBought((b) => ({ ...b, [id]: true }))
    else setError('Insufficient balance for this specimen.')
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-50">Marketplace</h1>
          <p className="mt-1 text-sm text-slate-400">
            <span className="font-mono text-slate-300">{totalListed}</span> listed · floor{' '}
            <span className="font-mono text-toxic-300">{floor.toFixed(3)} ETH</span>
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-biohazard-800/50 px-4 py-2">
          <Wallet size={15} className="text-toxic-400" />
          <span className="font-mono text-sm text-slate-200">{balanceEth.toFixed(3)} ETH</span>
          <span className="text-xs text-slate-500">balance</span>
        </div>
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
          <TrendingUp size={14} className="text-slate-500" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as PriceSort)}
            className="rounded-lg border border-white/10 bg-biohazard-800 px-2.5 py-1.5 text-xs text-slate-200 focus:border-toxic-400/50 focus:outline-none"
          >
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="power">Power</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="mt-4 rounded-lg border border-rad-red/30 bg-rad-red/[0.08] px-4 py-2.5 text-sm text-rad-red">
          {error}
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((l) => {
          const isOwned = owned.has(l.zombie.id) || bought[l.zombie.id]
          return (
            <ZombieCard
              key={l.zombie.id}
              zombie={l.zombie}
              footer={
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-sm font-bold text-toxic-300">{l.priceEth.toFixed(3)} ETH</div>
                    <div className="font-mono text-[10px] text-slate-500">{l.seller}</div>
                  </div>
                  {isOwned ? (
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-toxic-400/10 px-3 py-2 text-xs font-semibold text-toxic-300">
                      <Check size={14} /> Owned
                    </span>
                  ) : (
                    <button
                      onClick={() => handleBuy(l.zombie.id, l.priceEth)}
                      disabled={balanceEth < l.priceEth}
                      className="btn-toxic px-3 py-2 text-xs"
                    >
                      <ShoppingCart size={14} /> Buy
                    </button>
                  )}
                </div>
              }
            />
          )
        })}
      </div>
    </div>
  )
}
