import type { BattleResult, BattleRound, Zombie } from './types'

function dmg(attacker: Zombie, defender: Zombie): { value: number; crit: boolean } {
  const base = attacker.stats.attack - defender.stats.defense * 0.4
  const variance = 0.75 + Math.random() * 0.5
  const crit = Math.random() < 0.12 + attacker.stats.speed / 800
  let value = Math.max(4, base * variance)
  if (crit) value *= 1.8
  return { value: Math.round(value), crit }
}

// Simulate a turn-based battle between two zombies.
export function simulateBattle(you: Zombie, foe: Zombie): BattleResult {
  const youMaxHp = you.stats.health
  const foeMaxHp = foe.stats.health
  let youHp = youMaxHp
  let foeHp = foeMaxHp
  const rounds: BattleRound[] = []

  // Faster zombie strikes first.
  let youFirst = you.stats.speed >= foe.stats.speed
  if (you.stats.speed === foe.stats.speed) youFirst = Math.random() < 0.5

  let turn = 1
  while (youHp > 0 && foeHp > 0 && turn < 40) {
    const order: ('you' | 'foe')[] = youFirst ? ['you', 'foe'] : ['foe', 'you']
    for (const who of order) {
      if (youHp <= 0 || foeHp <= 0) break
      if (who === 'you') {
        const d = dmg(you, foe)
        foeHp = Math.max(0, foeHp - d.value)
        rounds.push({ turn, attacker: 'you', damage: d.value, crit: d.crit, youHp, foeHp })
      } else {
        const d = dmg(foe, you)
        youHp = Math.max(0, youHp - d.value)
        rounds.push({ turn, attacker: 'foe', damage: d.value, crit: d.crit, youHp, foeHp })
      }
    }
    turn++
  }

  const win = youHp > 0 && (foeHp <= 0 || youHp >= foeHp)
  const xpGained = win ? 40 + Math.round(foe.level * 12) : 15
  return { win, rounds, xpGained, leveledUp: false, youMaxHp, foeMaxHp }
}
