export default function HashField({
  label,
  value,
  valueClassName = 'text-slate-300',
  className = '',
}) {
  return (
    <GlassPanel className={`p-4 ${className}`}>
      <p className="text-xs text-cyber-muted">{label}</p>
      <p className={`mt-1 break-all font-mono text-[10px] sm:text-xs ${valueClassName}`}>
        {value}
      </p>
    </GlassPanel>
  )
}
