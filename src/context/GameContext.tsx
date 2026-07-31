import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { BattleResult, Zombie } from '../lib/types'
import { applyLevel, createZombie, xpForLevel } from '../lib/zombie'
import { MOCK_WALLET, starterArmy } from '../lib/mock'

const STORAGE_KEY = 'zombie-world.v1'

interface PersistState {
  army: Zombie[]
  connected: boolean
  balanceEth: number
}

interface GameContextValue {
  army: Zombie[]
  connected: boolean
  address: string
  balanceEth: number
  mint: () => Zombie
  buy: (z: Zombie, price: number) => boolean
  recordBattle: (zombieId: string, result: BattleResult) => Zombie | null
  rename: (zombieId: string, name: string) => void
  connect: () => void
  disconnect: () => void
  getZombie: (id: string) => Zombie | undefined
  resetGame: () => void
}

const GameContext = createContext<GameContextValue | null>(null)

function load(): PersistState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as PersistState
      if (Array.isArray(parsed.army)) return parsed
    }
  } catch {
    // ignore corrupted storage
  }
  return { army: starterArmy(), connected: false, balanceEth: MOCK_WALLET.balanceEth }
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistState>(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // storage may be unavailable; non-fatal for a demo
    }
  }, [state])

  const mint = useCallback((): Zombie => {
    const z = createZombie()
    setState((s) => ({ ...s, army: [z, ...s.army] }))
    return z
  }, [])

  const buy = useCallback((z: Zombie, price: number): boolean => {
    let ok = false
    setState((s) => {
      if (s.balanceEth < price) return s
      if (s.army.some((a) => a.id === z.id)) return s
      ok = true
      return { ...s, army: [{ ...z }, ...s.army], balanceEth: +(s.balanceEth - price).toFixed(3) }
    })
    return ok
  }, [])

  const recordBattle = useCallback((zombieId: string, result: BattleResult): Zombie | null => {
    let updated: Zombie | null = null
    setState((s) => {
      const army = s.army.map((z) => {
        if (z.id !== zombieId) return z
        let xp = z.xp + result.xpGained
        let level = z.level
        while (xp >= xpForLevel(level)) {
          xp -= xpForLevel(level)
          level += 1
        }
        const leveled = applyLevel(z, level)
        updated = {
          ...leveled,
          xp,
          wins: z.wins + (result.win ? 1 : 0),
          losses: z.losses + (result.win ? 0 : 1),
        }
        return updated
      })
      return { ...s, army }
    })
    return updated
  }, [])

  const rename = useCallback((zombieId: string, name: string) => {
    setState((s) => ({
      ...s,
      army: s.army.map((z) => (z.id === zombieId ? { ...z, name } : z)),
    }))
  }, [])

  const connect = useCallback(() => setState((s) => ({ ...s, connected: true })), [])
  const disconnect = useCallback(() => setState((s) => ({ ...s, connected: false })), [])
  const resetGame = useCallback(() => {
    setState({ army: starterArmy(), connected: false, balanceEth: MOCK_WALLET.balanceEth })
  }, [])

  const getZombie = useCallback((id: string) => state.army.find((z) => z.id === id), [state.army])

  const value = useMemo<GameContextValue>(
    () => ({
      army: state.army,
      connected: state.connected,
      address: MOCK_WALLET.address,
      balanceEth: state.balanceEth,
      mint,
      buy,
      recordBattle,
      rename,
      connect,
      disconnect,
      getZombie,
      resetGame,
    }),
    [state, mint, buy, recordBattle, rename, connect, disconnect, getZombie, resetGame],
  )

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useGame(): GameContextValue {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used within GameProvider')
  return ctx
}
