import SignalBars from '../scan/SignalBars'
import GlassPanel from '../ui/GlassPanel'

export default function SignalPanel({ signals }) {
  return (
    <GlassPanel className="mt-8 p-6">
      <h3 className="font-display text-sm font-semibold text-cyan-300">Signal Breakdown</h3>
      <div className="mt-4">
        <SignalBars signals={signals} />
      </div>
    </GlassPanel>
  )
}
