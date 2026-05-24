import { Link } from 'react-router-dom'
import { Shield, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { NAV_ITEMS } from '../../utils/constants'
import { navExpand } from '../../animations/variants'
import NavLinks from './NavLinks'

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-cyber-border/50 bg-cyber-bg/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/40 bg-cyan-500/10">
            <Shield className="h-5 w-5 text-cyan-400" />
          </div>
          <div>
            <span className="font-display text-sm font-bold tracking-wider text-cyan-300 sm:text-base">
              TRUSTLENS
            </span>
            <span className="ml-1 font-display text-sm font-bold text-emerald-400 sm:text-base">
              AI
            </span>
            <p className="hidden text-[10px] text-cyber-muted sm:block">
              Prototype · Simulated Pipeline
            </p>
          </div>
        </Link>

        <NavLinks className="hidden md:flex" />

        <button
          type="button"
          className="rounded-lg border border-slate-700 p-2 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <motion.nav
          {...navExpand}
          className="border-t border-cyber-border/50 px-4 py-3 md:hidden"
        >
          <NavLinks mobile onNavigate={() => setMobileOpen(false)} />
        </motion.nav>
      )}
    </header>
  )
}
