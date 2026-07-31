import { Code2, Biohazard } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/[0.06] bg-biohazard-950/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm sm:flex-row">
        <div className="flex items-center gap-2 text-slate-500">
          <Biohazard size={16} className="text-toxic-400" />
          <span className="font-display font-semibold text-slate-300">Zombie World</span>
          <span className="hidden sm:inline">— self-contained demo. No wallet or contracts required.</span>
        </div>
        <div className="flex items-center gap-5 text-slate-500">
          <a
            href="https://github.com/naveen4yalla/zombie-world"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-toxic-300"
          >
            <Code2 size={15} /> GitHub
          </a>
          <span className="font-mono text-xs text-slate-600">v1.0.0</span>
        </div>
      </div>
    </footer>
  )
}
