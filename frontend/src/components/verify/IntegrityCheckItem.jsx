import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  CircleDot,
} from 'lucide-react'
import { getCheckColor } from '../../utils/verification'

const CheckIconMap = {
  CheckCircle2,
  XCircle,
  AlertCircle,
  CircleDot,
}

export default function IntegrityCheckItem({ check }) {
  const getIcon = () => {
    if (check.passed) return CheckCircle2
    if (check.severity === 'critical') return XCircle
    if (check.severity === 'warning') return AlertCircle
    return CircleDot
  }

  const Icon = getIcon()
  const color = getCheckColor(check.passed, check.severity)

  return (
    <div className="flex items-start gap-3 rounded-lg border border-slate-700/50 bg-slate-900/30 p-4 hover:bg-slate-900/50 transition-colors">
      <Icon className={`h-5 w-5 ${color} flex-shrink-0 mt-0.5`} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="font-mono text-sm font-semibold text-slate-300">
            {check.name.replace(/_/g, ' ').toLowerCase()}
          </p>
          {check.severity && check.severity !== 'info' && (
            <span
              className={`text-xs px-2 py-1 rounded uppercase font-semibold ${
                check.severity === 'critical'
                  ? 'bg-red-500/20 text-red-300'
                  : check.severity === 'warning'
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'bg-slate-500/20 text-slate-300'
              }`}
            >
              {check.severity}
            </span>
          )}
          <span
            className={`text-xs px-2 py-1 rounded font-mono ${
              check.passed
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'bg-slate-500/20 text-slate-300'
            }`}
          >
            {check.passed ? 'PASS' : 'FAIL'}
          </span>
        </div>
        <p className="text-sm text-slate-400 mt-1">{check.detail}</p>
      </div>
    </div>
  )
}
