import { useState } from 'react'
import { FlaskConical } from 'lucide-react'
import { useGame } from '../context/GameContext'
import type { Zombie } from '../lib/types'
import MintModal from './MintModal'

export default function MintButton({
  className = 'btn-toxic',
  label = 'Mint your zombie',
}: {
  className?: string
  label?: string
}) {
  const { mint } = useGame()
  const [minted, setMinted] = useState<Zombie | null>(null)

  return (
    <>
      <button
        className={className}
        onClick={() => setMinted(mint())}
      >
        <FlaskConical size={16} />
        {label}
      </button>
      {minted && <MintModal zombie={minted} onClose={() => setMinted(null)} />}
    </>
  )
}
