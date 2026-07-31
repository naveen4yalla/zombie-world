import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { X, Sparkles, ArrowRight } from 'lucide-react'
import type { Zombie } from '../lib/types'
import ZombieAvatar from './ZombieAvatar'
import RarityBadge from './RarityBadge'
import StatBars from './StatBar'
import { RARITY_META, shortDna } from '../lib/zombie'

export default function MintModal({ zombie, onClose }: { zombie: Zombie; onClose: () => void }) {
  const [phase, setPhase] = useState<'incubating' | 'revealed'>('incubating')
  const meta = RARITY_META[zombie.rarity]

  useEffect(() => {
    const t = setTimeout(() => setPhase('revealed'), 1400)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-biohazard-950/85 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative w-full max-w-sm overflow-hidden rounded-2xl border bg-biohazard-850 p-6 text-center"
        style={{ borderColor: `${meta.color}40`, boxShadow: `0 0 60px -12px ${meta.glow}` }}
      >
        <button
          onClick={onClose}
          className="absolute right-3 top-3 rounded-lg p-1.5 text-slate-500 hover:bg-white/5 hover:text-slate-200"
        >
          <X size={16} />
        </button>

        {phase === 'incubating' ? (
          <div className="py-10">
            <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-2 border-toxic-400/40">
              <Sparkles size={40} className="animate-pulseGlow text-toxic-400" />
            </div>
            <p className="mt-6 font-display text-lg font-semibold text-slate-100">Incubating specimen…</p>
            <p className="mt-1 font-mono text-xs text-slate-500">Sequencing DNA on-chain</p>
          </div>
        ) : (
          <div className="animate-[fadeIn_0.4s_ease]">
            <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-toxic-400">Mint successful</p>
            <div className="mx-auto my-3 w-fit">
              <ZombieAvatar dna={zombie.dna} rarity={zombie.rarity} size={140} float />
            </div>
            <h3 className="font-display text-xl font-bold text-slate-100">{zombie.name}</h3>
            <div className="mt-2 flex items-center justify-center gap-2">
              <RarityBadge rarity={zombie.rarity} size="md" />
              <span className="rounded-md bg-biohazard-700 px-2 py-0.5 font-mono text-[11px] text-slate-400">
                {zombie.strain}
              </span>
            </div>
            <p className="mt-2 font-mono text-[11px] text-slate-500">DNA {shortDna(zombie.dna)}</p>
            <div className="mt-4 rounded-xl bg-biohazard-900/60 p-3 text-left">
              <StatBars stats={zombie.stats} />
            </div>
            <div className="mt-5 flex gap-2">
              <button onClick={onClose} className="btn-ghost flex-1">
                Mint another
              </button>
              <Link to={`/zombie/${zombie.id}`} className="btn-toxic flex-1" onClick={onClose}>
                View <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
