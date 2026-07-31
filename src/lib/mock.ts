import type { LeaderEntry, MarketListing, Zombie } from './types'
import { applyLevel, createZombie, powerScore } from './zombie'

// Fixed seeds → deterministic, repeatable creatures across reloads.
const STARTER_SEEDS = ['a1f4c93b20e7d658', '5e2b8d10f4a6c3e9', 'c7d0e1a2b3f45986']
const MARKET_SEEDS = [
  '9f8e7d6c5b4a3210', '1234abcd5678ef90', 'deadbeefcafe0011', 'aa11bb22cc33dd44',
  '0f1e2d3c4b5a6978', 'fedcba9876543210', '13579bdf2468ace0', 'c0ffee00b17e5eed',
  '77e5b1a9c3d0f284', 'e1d2c3b4a5960718', '4b8f2a6d9c7e0135', 'ab12cd34ef567890',
]
const OPPONENT_SEEDS = [
  'b3a1f0e9d8c7b6a5', '2468013579bdface', 'facefeed00112233', '99887766554433aa',
  '0a1b2c3d4e5f6071', 'cc00dd11ee22ff33',
]
const PLAYERS = [
  'wraithlord', 'bio_baron', '0xNecros', 'plaguewitch', 'toxic.eth', 'gravewalker',
  'mm_undead', 'patient_z', 'rot.queen', 'cryo_fang',
]

function seedZombie(seed: string, level: number): Zombie {
  const z = createZombie({ dna: seed, level })
  return applyLevel(z, level)
}

export function starterArmy(): Zombie[] {
  return STARTER_SEEDS.map((s, i) => {
    const z = seedZombie(s, 2 + i)
    z.wins = 3 + i * 2
    z.losses = i
    z.xp = 40 * i
    return z
  })
}

export function marketListings(): MarketListing[] {
  const sellers = ['0x7a3f…9c2b', '0x1e88…4dd0', '0xbeef…c0de', '0x9042…af17', '0x3311…7b6a']
  return MARKET_SEEDS.map((seed, i) => {
    const level = 1 + ((i * 3) % 9)
    const z = seedZombie(seed, level)
    z.wins = (i * 5) % 30
    z.losses = (i * 2) % 12
    const price = +(0.02 + powerScore(z) / 900 + (i % 4) * 0.03).toFixed(3)
    return { zombie: z, priceEth: price, seller: sellers[i % sellers.length] }
  })
}

export function leaderboard(): LeaderEntry[] {
  const seeds = [...MARKET_SEEDS, ...OPPONENT_SEEDS]
  const entries = seeds.slice(0, 10).map((seed, i) => {
    const level = 12 - i + (i % 3)
    const z = seedZombie(seed, Math.max(3, level))
    z.wins = 120 - i * 9 + (i % 4) * 3
    z.losses = 10 + i * 2
    return {
      player: PLAYERS[i % PLAYERS.length],
      zombie: z,
      power: powerScore(z),
      wins: z.wins,
    }
  })
  entries.sort((a, b) => b.power - a.power)
  return entries.map((e, i) => ({ ...e, rank: i + 1 }))
}

export function opponentPool(): Zombie[] {
  return OPPONENT_SEEDS.map((seed, i) => {
    const z = seedZombie(seed, 2 + ((i * 2) % 8))
    z.wins = (i * 7) % 25
    z.losses = (i * 3) % 10
    return z
  })
}

export const MOCK_WALLET = {
  address: '0x7A3f9c2bE41d8A0f5C6b2E9d4F1a8B3c0D5e6F71',
  balanceEth: 4.218,
}
