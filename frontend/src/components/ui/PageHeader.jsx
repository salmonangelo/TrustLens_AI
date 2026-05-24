import AnimatedSection from '../../animations/AnimatedSection'

export default function PageHeader({
  title,
  subtitle,
  meta,
  variant = 'fadeInDown',
}) {
  return (
    <AnimatedSection variant={variant}>
      <h1 className="font-display text-2xl font-bold text-cyan-300 sm:text-3xl">
        {title}
      </h1>
      {subtitle && <p className="mt-2 text-sm text-slate-400">{subtitle}</p>}
      {meta && <p className="mt-1 font-mono text-xs text-slate-500">{meta}</p>}
    </AnimatedSection>
  )
}
