import { AlertTriangle, CheckCircle2, HelpCircle } from 'lucide-react'

export const VERDICT_CONFIG = {
  authentic: {
    icon: CheckCircle2,
    color: 'text-emerald-400',
    border: 'border-emerald-500/40',
    bg: 'bg-emerald-500/10',
    label: 'Likely Authentic',
  },
  suspicious: {
    icon: HelpCircle,
    color: 'text-amber-400',
    border: 'border-amber-500/40',
    bg: 'bg-amber-500/10',
    label: 'Suspicious — Review Recommended',
  },
  likely_synthetic: {
    icon: AlertTriangle,
    color: 'text-red-400',
    border: 'border-red-500/40',
    bg: 'bg-red-500/10',
    label: 'Likely Synthetic',
  },
}

export function getVerdictConfig(verdict) {
  return VERDICT_CONFIG[verdict] ?? VERDICT_CONFIG.suspicious
}
