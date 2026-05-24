export function formatPercent(value, decimals = 1) {
  return `${(value * 100).toFixed(decimals)}%`
}

export function formatSignalName(name) {
  return name.replace(/_/g, ' ')
}

export function truncateId(id, length = 8) {
  if (!id) return '—'
  return `${id.slice(0, length)}…`
}
