import { Link, useLocation } from 'react-router-dom'
import { NAV_ITEMS } from '../../utils/constants'

export default function NavLinks({ className = '', mobile = false, onNavigate }) {
  const { pathname } = useLocation()

  return (
    <nav className={`items-center gap-1 ${className}`}>
      {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
        <Link
          key={to}
          to={to}
          onClick={onNavigate}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-2 font-medium transition-colors ${
            mobile ? 'mb-1 gap-2 py-2.5 text-sm' : 'text-xs'
          } ${
            pathname === to
              ? 'bg-cyan-500/15 text-cyan-300'
              : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
          }`}
        >
          <Icon className={mobile ? 'h-4 w-4' : 'h-3.5 w-3.5'} />
          {label}
        </Link>
      ))}
    </nav>
  )
}
