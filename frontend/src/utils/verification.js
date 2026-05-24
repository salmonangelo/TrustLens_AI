/**
 * Verification utilities for tamper-evidence display
 */

export const VERIFICATION_STATUS = {
  VERIFIED_AUTHENTIC: 'verified_authentic',
  INTEGRITY_COMPROMISED: 'integrity_compromised',
  VERIFICATION_FAILED: 'verification_failed',
}

export const getStatusConfig = (status) => {
  switch (status) {
    case VERIFICATION_STATUS.VERIFIED_AUTHENTIC:
      return {
        label: 'Verified Authentic',
        color: 'text-emerald-400',
        bgColor: 'bg-emerald-500/10',
        borderColor: 'border-emerald-500/30',
        icon: 'CheckCircle2',
        severity: 'success',
      }
    case VERIFICATION_STATUS.INTEGRITY_COMPROMISED:
      return {
        label: 'Integrity Compromised',
        color: 'text-red-400',
        bgColor: 'bg-red-500/10',
        borderColor: 'border-red-500/30',
        icon: 'AlertTriangle',
        severity: 'critical',
      }
    case VERIFICATION_STATUS.VERIFICATION_FAILED:
      return {
        label: 'Verification Failed',
        color: 'text-amber-400',
        bgColor: 'bg-amber-500/10',
        borderColor: 'border-amber-500/30',
        icon: 'AlertCircle',
        severity: 'warning',
      }
    default:
      return {
        label: 'Unknown',
        color: 'text-slate-400',
        bgColor: 'bg-slate-500/10',
        borderColor: 'border-slate-500/30',
        icon: 'HelpCircle',
        severity: 'info',
      }
  }
}

export const getCheckIcon = (passed, severity = 'info') => {
  if (passed) return 'CheckCircle2'
  if (severity === 'critical') return 'XCircle'
  if (severity === 'warning') return 'AlertCircle'
  return 'CircleDot'
}

export const getCheckColor = (passed, severity = 'info') => {
  if (passed) return 'text-emerald-400'
  if (severity === 'critical') return 'text-red-400'
  if (severity === 'warning') return 'text-amber-400'
  return 'text-slate-400'
}

/**
 * Truncate hash for display (show first 8 and last 8 chars)
 */
export const truncateHash = (hash, chars = 8) => {
  if (!hash || hash.length <= chars * 2 + 3) return hash
  return `${hash.substring(0, chars)}...${hash.substring(hash.length - chars)}`
}

/**
 * Format hash for display with visual separation
 */
export const formatHashDisplay = (hash, breakLength = 32) => {
  if (!hash) return 'N/A'
  // Break long hashes into readable chunks
  return hash
    .match(new RegExp(`.{1,${breakLength}}`, 'g'))
    ?.join(' ') || hash
}
