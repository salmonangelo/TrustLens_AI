import { ShieldCheck, ShieldX } from 'lucide-react'
import AnimatedSection from '../../animations/AnimatedSection'
import GlassPanel from '../ui/GlassPanel'
import { formatPercent } from '../../utils/format'

export default function VerifyResultCard({ result }) {
  if (!result) return null

  return (
    <AnimatedSection variant="fadeInDown" className="mt-8">
      <GlassPanel
        className={`border-2 p-6 ${
          result.valid ? 'border-emerald-500/40' : 'border-red-500/40'
        }`}
      >
        <div className="flex items-center gap-4">
          {result.valid ? (
            <ShieldCheck className="h-12 w-12 text-emerald-400" />
          ) : (
            <ShieldX className="h-12 w-12 text-red-400" />
          )}
          <div>
            <h2
              className={`font-display text-lg font-bold ${
                result.valid ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {result.valid ? 'Integrity Verified' : 'Verification Failed'}
            </h2>
            <p className="text-sm text-slate-400">{result.message}</p>
            <p className="mt-1 text-sm text-cyan-300">
              Score: {formatPercent(result.integrity_score, 0)}
            </p>
          </div>
        </div>

        <ul className="mt-6 space-y-2">
          {result.checks?.map((check) => (
            <li
              key={check.name}
              className="flex items-center justify-between rounded-lg bg-slate-900/50 px-3 py-2 text-sm"
            >
              <span className="font-mono text-slate-400">{check.name}</span>
              <span className={check.passed ? 'text-emerald-400' : 'text-red-400'}>
                {check.passed ? 'PASS' : 'FAIL'}
              </span>
            </li>
          ))}
        </ul>
      </GlassPanel>
    </AnimatedSection>
  )
}
