import { motion } from 'framer-motion'
import { slideInLeft } from '../../animations/variants'
import GlassPanel from '../ui/GlassPanel'

export default function ArchitectureLayer({ layer, index }) {
  const Icon = layer.icon

  return (
    <motion.div {...slideInLeft} transition={{ delay: index * 0.08 }}>
      <GlassPanel className="flex gap-4 p-5 sm:p-6">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10">
          <Icon className="h-6 w-6 text-cyan-400" />
        </div>
        <div>
          <h2 className="font-display font-semibold text-slate-100">{layer.title}</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-400">
            {layer.items.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-cyan-500">▸</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </GlassPanel>
    </motion.div>
  )
}
