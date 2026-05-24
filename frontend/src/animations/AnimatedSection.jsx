import { motion } from 'framer-motion'

export default function AnimatedSection({
  children,
  className = '',
  variant = 'fadeIn',
  delay = 0,
  as: Component = motion.section,
  ...props
}) {
  const presets = {
    fadeIn: { initial: { opacity: 0 }, animate: { opacity: 1 } },
    fadeInUp: { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } },
    fadeInDown: { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } },
    scaleIn: { initial: { scale: 0.95, opacity: 0 }, animate: { scale: 1, opacity: 1 } },
    slideInLeft: { initial: { opacity: 0, x: -16 }, animate: { opacity: 1, x: 0 } },
  }

  const motionProps = presets[variant] ?? presets.fadeIn

  return (
    <Component
      className={className}
      {...motionProps}
      transition={{ delay, ...props.transition }}
      {...props}
    >
      {children}
    </Component>
  )
}
