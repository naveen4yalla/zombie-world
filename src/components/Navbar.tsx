import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import WalletButton from './WalletButton'
import { useGame } from '../context/GameContext'

const LINKS = [
  { to: '/army', label: 'Army' },
  { to: '/battle', label: 'Battle' },
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/leaderboard', label: 'Leaderboard' },
]

function BrandMark() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-biohazard-800 ring-1 ring-toxic-400/30">
        <svg viewBox="0 0 64 64" className="h-5 w-5 animate-pulseGlow">
          <g fill="none" stroke="#84dd1f" strokeWidth="5" strokeLinecap="round">
            <circle cx="32" cy="32" r="6.5" />
            <path d="M32 11a21 21 0 0 1 10.5 6M53 32a21 21 0 0 1-6 10.5M32 53a21 21 0 0 1-10.5-6M11 32a21 21 0 0 1 6-10.5" />
          </g>
          <circle cx="32" cy="32" r="2.6" fill="#84dd1f" />
        </svg>
      </span>
      <span className="font-display text-[15px] font-bold tracking-tight text-slate-100">
        ZOMBIE<span className="text-toxic-400">WORLD</span>
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { army } = useGame()
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-biohazard-950/80 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5">
        <div className="flex items-center gap-8">
          <BrandMark />
          <div className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-toxic-300' : 'text-slate-400 hover:text-slate-100'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {l.to === '/army' && army.length > 0 && (
                      <span className="ml-1.5 rounded-md bg-toxic-400/15 px-1.5 py-0.5 font-mono text-[10px] text-toxic-300">
                        {army.length}
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-toxic-400 shadow-toxic" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="hidden md:block">
          <WalletButton />
        </div>

        <button
          className="rounded-lg p-2 text-slate-300 hover:bg-white/5 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/[0.06] px-5 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive || location.pathname === l.to
                      ? 'bg-toxic-400/10 text-toxic-300'
                      : 'text-slate-300 hover:bg-white/5'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="mt-2">
              <WalletButton />
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
