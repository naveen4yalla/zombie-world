export type Rarity = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary'

export interface ZombieStats {
  health: number
  attack: number
  defense: number
  speed: number
}

export interface Zombie {
  id: string
  name: string
  dna: string
  level: number
  xp: number
  rarity: Rarity
  stats: ZombieStats
  wins: number
  losses: number
  mintedAt: number
  strain: string
}

export interface MarketListing {
  zombie: Zombie
  priceEth: number
  seller: string
}

export interface LeaderEntry {
  rank: number
  player: string
  zombie: Zombie
  power: number
  wins: number
}

export interface BattleRound {
  turn: number
  attacker: 'you' | 'foe'
  damage: number
  crit: boolean
  youHp: number
  foeHp: number
}

export interface BattleResult {
  win: boolean
  rounds: BattleRound[]
  xpGained: number
  leveledUp: boolean
  youMaxHp: number
  foeMaxHp: number
}
