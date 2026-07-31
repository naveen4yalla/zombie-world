import { Wallet, LogOut } from 'lucide-react'
import { useGame } from '../context/GameContext'

export default function WalletButton() {
  const { connected, address, balanceEth, connect, disconnect } = useGame()

  if (!connected) {
    return (
      <button onClick={connect} className="btn-toxic">
        <Wallet size={15} />
        Connect Wallet
      </button>
    )
  }

  return (
    <div className="flex items-center gap-2 rounded-xl border border-toxic-400/25 bg-toxic-400/[0.06] py-1 pl-3 pr-1">
      <div className="text-right leading-tight">
        <div className="font-mono text-xs font-medium text-toxic-200">{balanceEth.toFixed(3)} ETH</div>
        <div className="font-mono text-[10px] text-slate-500">
          {address.slice(0, 6)}…{address.slice(-4)}
        </div>
      </div>
      <span className="h-2 w-2 rounded-full bg-toxic-400 shadow-toxic" />
      <button
        onClick={disconnect}
        title="Disconnect"
        className="ml-1 rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-white/5 hover:text-rad-red"
      >
        <LogOut size={14} />
      </button>
    </div>
  )
}
