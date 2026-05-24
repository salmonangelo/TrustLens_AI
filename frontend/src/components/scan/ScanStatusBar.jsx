import GlassPanel from '../ui/GlassPanel'
import { truncateId } from '../../utils/format'

export default function ScanStatusBar({ frameIndex, frameTotal, sessionId }) {
  return (
    <GlassPanel className="mt-8 p-4 font-mono text-xs text-slate-500">
      Frame: {frameIndex} / {frameTotal} · Session: {truncateId(sessionId)}
    </GlassPanel>
  )
}
