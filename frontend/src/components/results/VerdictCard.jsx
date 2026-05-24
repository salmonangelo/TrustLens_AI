import AnimatedSection from '../../animations/AnimatedSection'
import { getVerdictConfig } from '../../utils/verdict'
import { formatPercent } from '../../utils/format'
import GlassPanel from '../ui/GlassPanel'

export default function VerdictCard({ analysis }) {
  const cfg = getVerdictConfig(analysis.verdict)
  const Icon = cfg.icon

  return (
    <AnimatedSection variant="scaleIn">
      <GlassPanel className={`border-2 p-8 ${cfg.border} ${cfg.bg}`}>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <Icon className={`h-16 w-16 ${cfg.color}`} />
          <div className="w-full text-center sm:text-left">
            <h2 className={`font-display text-xl font-bold ${cfg.color}`}>{cfg.label}</h2>
            <p className="mt-2 text-3xl font-bold text-white">
              {formatPercent(analysis.confidence)}
              <span className="ml-2 text-sm font-normal text-slate-400">confidence</span>
            </p>
            <p className="mt-1 text-sm capitalize text-slate-400">
              Risk level: {analysis.risk_level} · Processed in {analysis.processing_ms}ms
            </p>
            {analysis.analysis_summary && (
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {analysis.analysis_summary}
              </p>
            )}
          </div>
        </div>
      </GlassPanel>
    </AnimatedSection>
  )
}
