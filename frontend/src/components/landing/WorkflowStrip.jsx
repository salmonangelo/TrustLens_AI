import { ArrowRight } from 'lucide-react'
import { WORKFLOW_STEPS } from '../../utils/constants'
import GlassPanel from '../ui/GlassPanel'

export default function WorkflowStrip() {
  return (
    <section className="mt-20">
      <GlassPanel className="p-8">
        <h2 className="font-display text-lg font-semibold text-cyan-300">Workflow</h2>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {WORKFLOW_STEPS.map((step, i) => (
            <div key={step} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan-500/50 bg-cyan-500/10 font-display text-sm font-bold text-cyan-300">
                {i + 1}
              </span>
              <span className="text-sm font-medium text-slate-300">{step}</span>
              {i < WORKFLOW_STEPS.length - 1 && (
                <ArrowRight className="hidden h-4 w-4 text-slate-600 sm:block" />
              )}
            </div>
          ))}
        </div>
      </GlassPanel>
    </section>
  )
}
