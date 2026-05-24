import GlassPanel from '../ui/GlassPanel'
import { DATA_FLOW_DIAGRAM } from '../../utils/content'

export default function DataFlowDiagram() {
  return (
    <GlassPanel className="mt-12 p-6">
      <h3 className="font-display text-sm font-semibold text-emerald-400">Data Flow</h3>
      <pre className="mt-4 overflow-x-auto font-mono text-[11px] leading-relaxed text-slate-400">
        {DATA_FLOW_DIAGRAM}
      </pre>
    </GlassPanel>
  )
}
