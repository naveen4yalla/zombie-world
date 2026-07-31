import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Swords, Zap, Shuffle, RotateCcw, Trophy, Skull, ChevronRight } from 'lucide-react'
import { useGame } from '../context/GameContext'
import ZombieAvatar from '../components/ZombieAvatar'
import RarityBadge from '../components/RarityBadge'
import { opponentPool } from '../lib/mock'
import { simulateBattle } from '../lib/battle'
import { powerScore } from '../lib/zombie'
import type { BattleResult, Zombie } from '../lib/types'

type Phase = 'select' | 'fighting' | 'result'

function HealthBar({ hp, max, side }: { hp: number; max: number; side: 'you' | 'foe' }) {
  const pct = Math.max(0, (hp / max) * 100)
  const color = pct > 50 ? '#84dd1f' : pct > 25 ? '#f59e0b' : '#ef4444'
  return (
    <div className={`w-full ${side === 'foe' ? 'text-right' : ''}`}>
      <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
        <span className="text-slate-400">HP</span>
        <span style={{ color }}>{Math.max(0, Math.round(hp))}/{max}</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-biohazard-700">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color, boxShadow: `0 0 10px ${color}90` }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.35 }}
        />
      </div>
    </div>
  )
}

function Fighter({
  zombie,
  hp,
  max,
  side,
  hurt,
  attacking,
}: {
  zombie: Zombie
  hp: number
  max: number
  side: 'you' | 'foe'
  hurt: boolean
  attacking: boolean
}) {
  return (
    <div className={`flex flex-1 flex-col items-center gap-3 ${side === 'foe' ? 'sm:items-end' : 'sm:items-start'}`}>
      <div className="w-full max-w-[200px]">
        <HealthBar hp={hp} max={max} side={side} />
      </div>
      <motion.div
        animate={
          hurt
            ? { x: [0, -8, 8, -6, 0], filter: ['brightness(1)', 'brightness(2) sepia(1) hue-rotate(-40deg)', 'brightness(1)'] }
            : attacking
              ? { x: side === 'you' ? [0, 24, 0] : [0, -24, 0], scale: [1, 1.06, 1] }
              : {}
        }
        transition={{ duration: 0.4 }}
        className={side === 'foe' ? 'scale-x-[-1]' : ''}
      >
        <ZombieAvatar dna={zombie.dna} rarity={zombie.rarity} size={150} />
      </motion.div>
      <div className={`text-center ${side === 'foe' ? 'sm:text-right' : 'sm:text-left'}`}>
        <div className="font-display text-sm font-semibold text-slate-100">{zombie.name}</div>
        <div className="mt-1 flex items-center justify-center gap-1.5 sm:justify-start">
          <RarityBadge rarity={zombie.rarity} />
          <span className="font-mono text-[10px] text-slate-500">LV {zombie.level}</span>
        </div>
      </div>
    </div>
  )
}

export default function Battle() {
  const { army, recordBattle } = useGame()
  const [searchParams] = useSearchParams()
  const pool = useMemo(() => opponentPool(), [])
  const [youId, setYouId] = useState<string>('')
  const [foe, setFoe] = useState<Zombie | null>(null)
  const [phase, setPhase] = useState<Phase>('select')
  const demoStarted = useRef(false)
  const staticMode = searchParams.get('demo') === '1'

  const you = army.find((z) => z.id === youId) ?? null

  // battle animation state
  const [youHp, setYouHp] = useState(0)
  const [foeHp, setFoeHp] = useState(0)
  const [log, setLog] = useState<string[]>([])
  const [attacker, setAttacker] = useState<'you' | 'foe' | null>(null)
  const [hurtSide, setHurtSide] = useState<'you' | 'foe' | null>(null)
  const [result, setResult] = useState<BattleResult | null>(null)
  const [rewarded, setRewarded] = useState<Zombie | null>(null)
  const logRef = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])

  useEffect(() => {
    if (army.length && !youId) setYouId(army[0].id)
  }, [army, youId])

  useEffect(() => {
    return () => timers.current.forEach((t) => clearTimeout(t))
  }, [])

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight
  }, [log])

  // Auto-run a demo battle when ?demo=1 (used for documentation screenshots).
  useEffect(() => {
    if (searchParams.get('demo') !== '1' || demoStarted.current) return
    if (you && foe) {
      demoStarted.current = true
      startBattle()
    } else if (!foe) {
      // Strongest champion vs weakest opponent so the demo showcases a win.
      const champion = [...army].sort((a, b) => powerScore(b) - powerScore(a))[0]
      if (champion && youId !== champion.id) setYouId(champion.id)
      const weakest = [...pool].sort((a, b) => powerScore(a) - powerScore(b))[0]
      setFoe(weakest)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, you, foe])

  function pickRandomFoe() {
    setFoe(pool[Math.floor(Math.random() * pool.length)])
  }

  function startBattle() {
    if (!you || !foe) return
    const res = simulateBattle(you, foe)
    setResult(res)
    setYouHp(res.youMaxHp)
    setFoeHp(res.foeMaxHp)
    setLog([`Battle start — ${you.name} vs ${foe.name}!`])
    setPhase('fighting')
    setRewarded(null)

    timers.current.forEach((t) => clearTimeout(t))
    timers.current = []
    const step = 720

    res.rounds.forEach((r, i) => {
      const t = window.setTimeout(() => {
        setAttacker(r.attacker)
        setHurtSide(r.attacker === 'you' ? 'foe' : 'you')
        setYouHp(r.youHp)
        setFoeHp(r.foeHp)
        const who = r.attacker === 'you' ? you.name : foe.name
        const tgt = r.attacker === 'you' ? foe.name : you.name
        setLog((l) => [
          ...l,
          `${who} hits ${tgt} for ${r.damage}${r.crit ? ' ⚡CRIT!' : ''}`,
        ])
        const clear = window.setTimeout(() => {
          setAttacker(null)
          setHurtSide(null)
        }, 380)
        timers.current.push(clear)
      }, i * step + 500)
      timers.current.push(t)
    })

    const endT = window.setTimeout(
      () => {
        setLog((l) => [...l, res.win ? '🏆 Victory!' : '💀 Defeat.'])
        const updated = recordBattle(you.id, res)
        setRewarded(updated)
        setPhase('result')
      },
      res.rounds.length * step + 800,
    )
    timers.current.push(endT)
  }

  function reset() {
    timers.current.forEach((t) => clearTimeout(t))
    setPhase('select')
    setResult(null)
    setLog([])
    setAttacker(null)
    setHurtSide(null)
    setRewarded(null)
  }

  if (army.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center">
        <Skull size={40} className="mx-auto text-slate-600" />
        <h1 className="mt-4 font-display text-2xl font-bold text-slate-100">No fighters available</h1>
        <p className="mt-2 text-slate-400">Mint a zombie before entering the arena.</p>
        <Link to="/army" className="btn-toxic mt-6 inline-flex">Go to My Army</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-slate-50">Battle Arena</h1>
        <p className="mt-1 text-sm text-slate-400">Choose your champion, pick a rival, and let the outbreak decide.</p>
      </div>

      {/* SELECTION */}
      {phase === 'select' && (
        <div className="space-y-6">
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Your champion</h2>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {army.map((z) => (
                <button
                  key={z.id}
                  onClick={() => setYouId(z.id)}
                  className={`flex w-32 shrink-0 flex-col items-center rounded-2xl border p-3 transition-all ${
                    youId === z.id
                      ? 'border-toxic-400/60 bg-toxic-400/[0.07] shadow-toxic'
                      : 'border-white/[0.06] bg-biohazard-800/40 hover:border-white/15'
                  }`}
                >
                  <ZombieAvatar dna={z.dna} rarity={z.rarity} size={80} />
                  <div className="mt-2 w-full truncate text-center font-display text-xs font-semibold text-slate-100">
                    {z.name}
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-toxic-300">{powerScore(z)} PWR</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Choose a rival</h2>
              <button onClick={pickRandomFoe} className="flex items-center gap-1.5 text-xs text-toxic-300 hover:text-toxic-200">
                <Shuffle size={13} /> Random
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {pool.map((z) => (
                <button
                  key={z.id}
                  onClick={() => setFoe(z)}
                  className={`flex flex-col items-center rounded-2xl border p-3 transition-all ${
                    foe?.id === z.id
                      ? 'border-rad-red/60 bg-rad-red/[0.07]'
                      : 'border-white/[0.06] bg-biohazard-800/40 hover:border-white/15'
                  }`}
                >
                  <ZombieAvatar dna={z.dna} rarity={z.rarity} size={64} />
                  <div className="mt-2 w-full truncate text-center font-mono text-[10px] text-slate-300">{z.name}</div>
                  <div className="font-mono text-[10px] text-slate-500">{powerScore(z)}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-center pt-2">
            <button onClick={startBattle} disabled={!you || !foe} className="btn-toxic px-8 py-3 text-base">
              <Swords size={18} /> Fight!
            </button>
          </div>
        </div>
      )}

      {/* FIGHT + RESULT */}
      {(phase === 'fighting' || phase === 'result') && you && foe && (
        <div>
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-biohazard-850/60 p-6">
            <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
            <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:justify-between">
              <Fighter zombie={you} hp={youHp} max={result?.youMaxHp ?? you.stats.health} side="you" hurt={hurtSide === 'you'} attacking={attacker === 'you'} />
              <div className="flex shrink-0 flex-col items-center pt-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-biohazard-900 ring-1 ring-toxic-400/30">
                  <Zap size={20} className="text-toxic-400" />
                </div>
                <span className="mt-1 font-display text-xs font-bold text-slate-500">VS</span>
              </div>
              <Fighter zombie={foe} hp={foeHp} max={result?.foeMaxHp ?? foe.stats.health} side="foe" hurt={hurtSide === 'foe'} attacking={attacker === 'foe'} />
            </div>
          </div>

          {/* combat log */}
          <div
            ref={logRef}
            className="mt-4 h-32 overflow-y-auto rounded-2xl border border-white/[0.06] bg-biohazard-900/70 p-3 font-mono text-[12px]"
          >
            {log.map((line, i) => (
              <motion.div
                key={i}
                initial={staticMode ? false : { opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex items-center gap-1.5 py-0.5 ${
                  line.includes('CRIT') ? 'text-amber-300' : line.includes('Victory') ? 'text-toxic-300' : line.includes('Defeat') ? 'text-rad-red' : 'text-slate-400'
                }`}
              >
                <ChevronRight size={12} className="shrink-0 text-slate-600" />
                {line}
              </motion.div>
            ))}
          </div>

          {/* result */}
          <AnimatePresence>
            {phase === 'result' && result && (
              <motion.div
                initial={staticMode ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-4 overflow-hidden rounded-2xl border p-5 text-center ${
                  result.win ? 'border-toxic-400/40 bg-toxic-400/[0.06]' : 'border-rad-red/40 bg-rad-red/[0.06]'
                }`}
              >
                {result.win ? (
                  <Trophy size={32} className="mx-auto text-amber-400" />
                ) : (
                  <Skull size={32} className="mx-auto text-rad-red" />
                )}
                <h2 className={`mt-2 font-display text-2xl font-bold ${result.win ? 'text-toxic-300' : 'text-rad-red'}`}>
                  {result.win ? 'Victory!' : 'Defeated'}
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  +{result.xpGained} XP earned
                  {rewarded && ` · ${you.name} is now level ${rewarded.level}`}
                </p>
                <div className="mt-4 flex justify-center gap-2">
                  <button onClick={reset} className="btn-ghost">
                    <RotateCcw size={15} /> New battle
                  </button>
                  <Link to={`/zombie/${you.id}`} className="btn-toxic">
                    View champion
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
