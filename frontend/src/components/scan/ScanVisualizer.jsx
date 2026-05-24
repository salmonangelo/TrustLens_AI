import { motion } from 'framer-motion'
import { scanLineSweep, pulseRing } from '../../animations/variants'

const CORNERS = {
  tl: 'left-3 top-3 border-l-2 border-t-2',
  tr: 'right-3 top-3 border-r-2 border-t-2',
  bl: 'bottom-3 left-3 border-b-2 border-l-2',
  br: 'bottom-3 right-3 border-b-2 border-r-2',
}

export default function ScanVisualizer({ active, metrics }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-cyan-500/30 bg-black/60">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative h-32 w-32 rounded-full border-2 border-dashed border-cyan-500/40 sm:h-40 sm:w-40">
          <motion.div
            className="absolute inset-2 rounded-full border border-emerald-500/30"
            {...(active ? pulseRing : {})}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-[10px] text-cyan-500/60 sm:text-xs">
              SIMULATED FEED
            </span>
          </div>
        </div>
      </div>

      {Object.entries(CORNERS).map(([key, position]) => (
        <div
          key={key}
          className={`absolute h-8 w-8 border-cyan-400/60 ${position}`}
        />
      ))}

      {active && (
        <motion.div
          className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#22d3ee]"
          {...scanLineSweep}
        />
      )}

      {metrics && (
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2 font-mono text-[10px] sm:text-xs">
          <span className="rounded bg-black/70 px-2 py-1 text-cyan-400">
            anomaly: {metrics.anomaly_score?.toFixed(3)}
          </span>
          <span className="rounded bg-black/70 px-2 py-1 text-emerald-400">
            temporal: {metrics.temporal_consistency?.toFixed(3)}
          </span>
          <span className="rounded bg-black/70 px-2 py-1 text-amber-400">
            landmarks: {metrics.facial_landmark_delta?.toFixed(3)}
          </span>
        </div>
      )}
    </div>
  )
}
