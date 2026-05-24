import { motion } from 'framer-motion'
import { staggerItem } from '../../animations/variants'
import { LANDING_FEATURES } from '../../utils/content'
import GlassPanel from '../ui/GlassPanel'

export default function FeatureGrid() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {LANDING_FEATURES.map((feature, i) => (
        <motion.div key={feature.title} {...staggerItem(i)}>
          <GlassPanel className="h-full p-6 transition-colors hover:border-cyan-500/40">
            <feature.icon className="mb-4 h-8 w-8 text-cyan-400" />
            <h3 className="font-display text-sm font-semibold text-slate-100">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm text-slate-400">{feature.desc}</p>
          </GlassPanel>
        </motion.div>
      ))}
    </motion.section>
  )
}
