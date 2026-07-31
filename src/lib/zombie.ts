import type { Rarity, Zombie, ZombieStats } from './types'

const PREFIX = [
  'Rot', 'Neo', 'Vex', 'Gore', 'Pale', 'Grim', 'Mort', 'Cryo', 'Toxo', 'Necro',
  'Vira', 'Hex', 'Ashen', 'Dread', 'Rift', 'Fang', 'Blight', 'Gnash', 'Skorn', 'Umbra',
]
const SUFFIX = [
  'gore', 'fang', 'maw', 'rot', 'shade', 'byte', 'crawler', 'husk', 'reaper', 'stalk',
  'grin', 'ling', 'wraith', 'jaw', 'claw', 'spore', 'vile', 'gloom', 'ripper', 'core',
]
const STRAINS = [
  'Patient Zero', 'Necrotic', 'Radioactive', 'Plaguebearer', 'Cryogenic',
  'Bioengineered', 'Feral', 'Cybernetic', 'Parasitic', 'Ancient',
]

export const RARITY_ORDER: Rarity[] = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary']

export const RARITY_META: Record<Rarity, { color: string; glow: string; ring: string; weight: number }> = {
  Common: { color: '#94a3b8', glow: 'rgba(148,163,184,0.5)', ring: 'ring-slate-500/40', weight: 46 },
  Uncommon: { color: '#84dd1f', glow: 'rgba(132,221,31,0.55)', ring: 'ring-toxic-400/50', weight: 28 },
  Rare: { color: '#38bdf8', glow: 'rgba(56,189,248,0.55)', ring: 'ring-sky-400/50', weight: 16 },
  Epic: { color: '#a855f7', glow: 'rgba(168,85,247,0.6)', ring: 'ring-purple-500/50', weight: 8 },
  Legendary: { color: '#f59e0b', glow: 'rgba(245,158,11,0.65)', ring: 'ring-amber-400/60', weight: 2 },
}

// Deterministic string hash → 32-bit
function hashStr(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

// Seeded PRNG (mulberry32)
function mulberry32(seed: number) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function randomDna(): string {
  let dna = ''
  for (let i = 0; i < 16; i++) dna += Math.floor(Math.random() * 16).toString(16)
  return dna
}

function rarityFromRng(rng: () => number): Rarity {
  const roll = rng() * 100
  let acc = 0
  for (const r of RARITY_ORDER) {
    acc += RARITY_META[r].weight
    if (roll < acc) return r
  }
  return 'Common'
}

const RARITY_BONUS: Record<Rarity, number> = {
  Common: 0,
  Uncommon: 12,
  Rare: 26,
  Epic: 44,
  Legendary: 70,
}

function statsFromDna(dna: string, rarity: Rarity, level: number): ZombieStats {
  const rng = mulberry32(hashStr(dna + ':stats'))
  const bonus = RARITY_BONUS[rarity]
  const lvl = (level - 1) * 6
  return {
    health: Math.round(70 + rng() * 60 + bonus + lvl),
    attack: Math.round(20 + rng() * 35 + bonus * 0.6 + lvl * 0.6),
    defense: Math.round(12 + rng() * 28 + bonus * 0.5 + lvl * 0.4),
    speed: Math.round(30 + rng() * 45 + bonus * 0.4 + lvl * 0.3),
  }
}

export function nameFromDna(dna: string): string {
  const rng = mulberry32(hashStr(dna + ':name'))
  const p = PREFIX[Math.floor(rng() * PREFIX.length)]
  const s = SUFFIX[Math.floor(rng() * SUFFIX.length)]
  const n = Math.floor(rng() * 900 + 100)
  return `${p}${s} #${n}`
}

export function strainFromDna(dna: string): string {
  const rng = mulberry32(hashStr(dna + ':strain'))
  return STRAINS[Math.floor(rng() * STRAINS.length)]
}

// Art: deterministic per-DNA via robohash (monster set)
export function artUrl(dna: string, size = 300): string {
  return `https://robohash.org/${dna}?set=set2&size=${size}x${size}&bgset=bg2`
}

export function powerScore(z: Zombie): number {
  const s = z.stats
  return Math.round(s.health * 0.5 + s.attack * 1.6 + s.defense * 1.2 + s.speed * 1.0 + z.level * 8)
}

export function xpForLevel(level: number): number {
  return level * 100
}

export function createZombie(opts?: { dna?: string; level?: number; rarity?: Rarity }): Zombie {
  const dna = opts?.dna ?? randomDna()
  const rng = mulberry32(hashStr(dna + ':meta'))
  const rarity = opts?.rarity ?? rarityFromRng(rng)
  const level = opts?.level ?? 1
  return {
    id: dna + '-' + Math.floor(rng() * 1e6).toString(36),
    name: nameFromDna(dna),
    dna,
    level,
    xp: 0,
    rarity,
    stats: statsFromDna(dna, rarity, level),
    wins: 0,
    losses: 0,
    mintedAt: Date.now(),
    strain: strainFromDna(dna),
  }
}

// Recompute stats after a level change while keeping identity
export function applyLevel(z: Zombie, level: number): Zombie {
  return { ...z, level, stats: statsFromDna(z.dna, z.rarity, level) }
}

export function shortDna(dna: string): string {
  return `0x${dna.slice(0, 4)}…${dna.slice(-4)}`
}
