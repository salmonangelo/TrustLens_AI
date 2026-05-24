import { motion } from 'framer-motion'
import { formatPercent, formatSignalName } from '../../utils/format'

export default function SignalBars({ signals }) {
  return (
    <div className="space-y-3">
      {signals.map((sig, i) => (
        <motion.div
          key={sig.name}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
        >
          <div className="mb-1 flex justify-between text-xs">
            <span className="font-mono text-slate-400">{formatSignalName(sig.name)}</span>
            <span className="text-cyan-400">{formatPercent(sig.score)}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-cyan-600 to-emerald-500"
              initial={{ width: 0 }}
              animate={{ width: `${sig.score * 100}%` }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  )
}
