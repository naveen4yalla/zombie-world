import { Link } from 'react-router-dom'
import { Swords, Store, Trophy, Dna, Zap, ShieldCheck, ArrowRight } from 'lucide-react'
import ZombieAvatar from '../components/ZombieAvatar'
import RarityBadge from '../components/RarityBadge'
import MintButton from '../components/MintButton'
import { leaderboard, marketListings } from '../lib/mock'
import { powerScore } from '../lib/zombie'

const HERO_DNA = 'c0ffee00b17e5eed'

const STATS = [
  { label: 'Zombies Minted', value: '48,201' },
  { label: 'Battles Fought', value: '312,489' },
  { label: 'Volume', value: '1,204 Ξ' },
  { label: 'Undead Holders', value: '9,847' },
]

const FEATURES = [
  {
    icon: Dna,
    title: 'Procedural DNA',
    body: 'Every zombie is generated from a unique 16-char DNA seed that deterministically derives its art, strain, rarity and combat stats.',
  },
  {
    icon: Swords,
    title: 'Turn-based Arena',
    body: 'Pit your specimen against rivals in a simulated battle engine. Speed decides initiative, crits swing momentum, XP levels you up.',
  },
  {
    icon: Store,
    title: 'Open Marketplace',
    body: 'Browse listed creatures, filter by rarity and price, and acquire new mutants with your (demo) ETH balance instantly.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Setup',
    body: 'No MetaMask, no gas, no contracts. Everything runs client-side with a cosmetic wallet so you can just play.',
  },
]

export default function Landing() {
  const top = leaderboard().slice(0, 3)
  const featured = marketListings().slice(0, 4)

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 grid-bg animate-gridDrift opacity-40" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[52rem] -translate-x-1/2 rounded-full bg-toxic-400/10 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-toxic-400/25 bg-toxic-400/[0.06] px-3 py-1 text-xs font-medium text-toxic-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-toxic-400" />
              Outbreak live · Season 1
            </div>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] tracking-tight text-slate-50 sm:text-6xl">
              Breed. Battle.
              <br />
              <span className="text-toxic-400 text-glow">Dominate the undead.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-400">
              Zombie World is an on-chain-themed collectible battle game. Mint mutant creatures from raw DNA,
              level them through the arena, and climb the leaderboard — all in a slick, self-contained demo.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MintButton />
              <Link to="/battle" className="btn-ghost">
                <Swords size={16} /> Enter the Arena
              </Link>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="stat-num text-2xl font-bold text-slate-100">{s.value}</div>
                  <div className="mt-0.5 text-[11px] uppercase tracking-wider text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero zombie */}
          <div className="relative flex justify-center">
            <div className="absolute inset-0 m-auto h-64 w-64 rounded-full bg-toxic-400/15 blur-3xl" />
            <div className="relative">
              <div className="animate-scanline pointer-events-none absolute inset-x-6 top-0 z-10 h-px bg-gradient-to-r from-transparent via-toxic-400/70 to-transparent" />
              <div className="rounded-3xl border border-toxic-400/20 bg-biohazard-850/60 p-6 backdrop-blur">
                <ZombieAvatar dna={HERO_DNA} rarity="Legendary" size={280} float />
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <div className="font-display text-lg font-bold text-slate-100">Genesis Ω</div>
                    <div className="font-mono text-[11px] text-slate-500">Strain: Patient Zero</div>
                  </div>
                  <RarityBadge rarity="Legendary" size="md" />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  {[
                    ['PWR', '412'],
                    ['LV', '18'],
                    ['W/L', '96/4'],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-lg bg-biohazard-900/70 py-2">
                      <div className="stat-num text-sm font-bold text-toxic-300">{v}</div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-500">{k}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-5 py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => {
            const Icon = f.icon
            return (
              <div
                key={f.title}
                className="rounded-2xl border border-white/[0.06] bg-biohazard-800/40 p-5 card-hover"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-toxic-400/10 ring-1 ring-toxic-400/20">
                  <Icon size={18} className="text-toxic-400" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-slate-100">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{f.body}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* FEATURED + TOP */}
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-slate-100">Hot on the market</h2>
            <Link to="/marketplace" className="flex items-center gap-1 text-sm text-toxic-300 hover:text-toxic-200">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {featured.map((l) => (
              <Link
                key={l.zombie.id}
                to="/marketplace"
                className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-biohazard-800/50 p-3 card-hover"
              >
                <ZombieAvatar dna={l.zombie.dna} rarity={l.zombie.rarity} size={60} />
                <div className="min-w-0 flex-1">
                  <div className="truncate font-display text-sm font-semibold text-slate-100">{l.zombie.name}</div>
                  <div className="mt-1">
                    <RarityBadge rarity={l.zombie.rarity} />
                  </div>
                  <div className="mt-1.5 font-mono text-xs text-toxic-300">{l.priceEth.toFixed(3)} ETH</div>
                </div>
                <Zap size={16} className="text-slate-600" />
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-slate-100">Top hunters</h2>
            <Trophy size={16} className="text-amber-400" />
          </div>
          <div className="space-y-2">
            {top.map((e) => (
              <div
                key={e.zombie.id}
                className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-biohazard-800/50 p-3"
              >
                <span className="w-5 text-center font-mono text-sm font-bold text-amber-400">#{e.rank}</span>
                <ZombieAvatar dna={e.zombie.dna} rarity={e.zombie.rarity} size={44} />
                <div className="min-w-0 flex-1">
                  <div className="truncate font-mono text-sm text-slate-100">{e.player}</div>
                  <div className="font-mono text-[11px] text-slate-500">{e.wins} wins</div>
                </div>
                <span className="font-mono text-sm font-bold text-toxic-300">{powerScore(e.zombie)}</span>
              </div>
            ))}
            <Link to="/leaderboard" className="btn-ghost mt-1 w-full">
              Full leaderboard <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="relative overflow-hidden rounded-3xl border border-toxic-400/20 bg-gradient-to-br from-biohazard-800 to-biohazard-900 p-10 text-center">
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold text-slate-50">Your first mutant is free.</h2>
            <p className="mx-auto mt-3 max-w-md text-slate-400">
              No wallet, no gas, no waiting. Sequence a fresh zombie and throw it into the arena.
            </p>
            <div className="mt-6 flex justify-center">
              <MintButton label="Mint a free zombie" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
