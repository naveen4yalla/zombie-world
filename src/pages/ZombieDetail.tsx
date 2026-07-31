import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Swords, Pencil, Check, Dna } from 'lucide-react'
import { useState } from 'react'
import { useGame } from '../context/GameContext'
import ZombieAvatar from '../components/ZombieAvatar'
import RarityBadge from '../components/RarityBadge'
import StatBars from '../components/StatBar'
import { powerScore, RARITY_META, xpForLevel } from '../lib/zombie'

export default function ZombieDetail() {
  const { id } = useParams()
  const { getZombie, rename } = useGame()
  const navigate = useNavigate()
  const zombie = id ? getZombie(id) : undefined
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')

  if (!zombie) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-100">Specimen not found</h1>
        <p className="mt-2 text-slate-400">This zombie isn't in your crypt.</p>
        <Link to="/army" className="btn-toxic mt-6 inline-flex">Back to Army</Link>
      </div>
    )
  }

  const meta = RARITY_META[zombie.rarity]
  const total = zombie.wins + zombie.losses
  const winRate = total > 0 ? Math.round((zombie.wins / total) * 100) : 0
  const xpNeeded = xpForLevel(zombie.level)
  const xpPct = Math.min(100, (zombie.xp / xpNeeded) * 100)

  const dnaSegments = zombie.dna.match(/.{1,2}/g) ?? []

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <button onClick={() => navigate(-1)} className="mb-6 flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-100">
        <ArrowLeft size={15} /> Back
      </button>

      <div className="grid gap-8 md:grid-cols-[320px_1fr]">
        {/* left: art */}
        <div>
          <div
            className="rounded-3xl border bg-biohazard-850/60 p-6"
            style={{ borderColor: `${meta.color}30`, boxShadow: `0 0 50px -20px ${meta.glow}` }}
          >
            <ZombieAvatar dna={zombie.dna} rarity={zombie.rarity} size={268} float />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[
              ['POWER', powerScore(zombie)],
              ['LEVEL', zombie.level],
              ['WIN %', `${winRate}%`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-white/[0.06] bg-biohazard-800/50 py-3">
                <div className="stat-num text-lg font-bold text-toxic-300">{v}</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-500">{k}</div>
              </div>
            ))}
          </div>
        </div>

        {/* right: details */}
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <RarityBadge rarity={zombie.rarity} size="md" />
            <span className="rounded-md bg-biohazard-700 px-2.5 py-1 font-mono text-xs text-slate-300">{zombie.strain}</span>
          </div>

          <div className="mt-3 flex items-center gap-3">
            {editing ? (
              <div className="flex items-center gap-2">
                <input
                  autoFocus
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="rounded-lg border border-toxic-400/40 bg-biohazard-800 px-3 py-1.5 font-display text-2xl font-bold text-slate-50 focus:outline-none"
                />
                <button
                  onClick={() => {
                    if (draft.trim()) rename(zombie.id, draft.trim())
                    setEditing(false)
                  }}
                  className="rounded-lg bg-toxic-400 p-2 text-biohazard-950"
                >
                  <Check size={16} />
                </button>
              </div>
            ) : (
              <>
                <h1 className="font-display text-3xl font-bold text-slate-50">{zombie.name}</h1>
                <button
                  onClick={() => {
                    setDraft(zombie.name)
                    setEditing(true)
                  }}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-white/5 hover:text-toxic-300"
                  title="Rename"
                >
                  <Pencil size={15} />
                </button>
              </>
            )}
          </div>

          {/* XP */}
          <div className="mt-5 rounded-xl border border-white/[0.06] bg-biohazard-800/40 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-300">Level {zombie.level}</span>
              <span className="font-mono text-slate-500">
                {zombie.xp} / {xpNeeded} XP
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-biohazard-700">
              <div
                className="h-full rounded-full bg-toxic-400 transition-all duration-500"
                style={{ width: `${xpPct}%`, boxShadow: '0 0 10px rgba(132,221,31,0.6)' }}
              />
            </div>
          </div>

          {/* stats */}
          <div className="mt-4 rounded-xl border border-white/[0.06] bg-biohazard-800/40 p-4">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Combat stats</h3>
            <StatBars stats={zombie.stats} />
            <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 text-sm">
              <span className="font-mono text-toxic-300">{zombie.wins} wins</span>
              <span className="font-mono text-rad-red">{zombie.losses} losses</span>
            </div>
          </div>

          {/* DNA */}
          <div className="mt-4 rounded-xl border border-white/[0.06] bg-biohazard-800/40 p-4">
            <h3 className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <Dna size={13} /> Genome · 0x{zombie.dna}
            </h3>
            <div className="grid grid-cols-8 gap-1.5">
              {dnaSegments.map((seg, i) => (
                <div
                  key={i}
                  className="flex aspect-square items-center justify-center rounded-md font-mono text-[11px] font-medium"
                  style={{
                    background: `hsl(${(parseInt(seg, 16) / 255) * 120 + 60}, 60%, 22%)`,
                    color: `hsl(${(parseInt(seg, 16) / 255) * 120 + 60}, 80%, 70%)`,
                  }}
                >
                  {seg}
                </div>
              ))}
            </div>
          </div>

          <Link to="/battle" className="btn-toxic mt-5 w-full">
            <Swords size={16} /> Send to the Arena
          </Link>
        </div>
      </div>
    </div>
  )
}
