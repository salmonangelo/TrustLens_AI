import { CyberButton } from './CyberButton'

export default function EmptyState({ message, actionLabel, actionTo }) {
  return (
    <div className="py-20 text-center">
      <p className="text-slate-400">{message}</p>
      {actionLabel && actionTo && (
        <CyberButton to={actionTo} className="mt-6 inline-flex">
          {actionLabel}
        </CyberButton>
      )}
    </div>
  )
}
