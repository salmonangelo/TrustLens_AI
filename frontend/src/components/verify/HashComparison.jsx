import { Copy, Check } from 'lucide-react'
import { useState } from 'react'
import { truncateHash } from '../../utils/verification'

export default function HashComparison({
  label,
  computed,
  stored,
  match,
}) {
  const [copiedComputed, setCopiedComputed] = useState(false)
  const [copiedStored, setCopiedStored] = useState(false)

  const copyToClipboard = (text, setSetter) => {
    navigator.clipboard.writeText(text)
    setSetter(true)
    setTimeout(() => setSetter(false), 2000)
  }

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-slate-300">{label}</h4>
      
      <div className="space-y-2">
        {/* Computed Hash */}
        <div className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-3">
          <p className="text-xs text-slate-500 mb-2">Computed</p>
          <div className="flex items-center gap-2">
            <code className="flex-1 text-xs font-mono text-cyan-400 break-all overflow-hidden">
              {truncateHash(computed, 12)}
            </code>
            <button
              onClick={() => copyToClipboard(computed, setCopiedComputed)}
              className="flex-shrink-0 p-1.5 hover:bg-slate-700 rounded transition-colors"
              title="Copy computed hash"
            >
              {copiedComputed ? (
                <Check className="h-4 w-4 text-emerald-400" />
              ) : (
                <Copy className="h-4 w-4 text-slate-500 hover:text-slate-300" />
              )}
            </button>
          </div>
        </div>

        {/* Stored Hash */}
        <div className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-3">
          <p className="text-xs text-slate-500 mb-2">Stored</p>
          <div className="flex items-center gap-2">
            <code className="flex-1 text-xs font-mono text-emerald-400 break-all overflow-hidden">
              {truncateHash(stored, 12)}
            </code>
            <button
              onClick={() => copyToClipboard(stored, setCopiedStored)}
              className="flex-shrink-0 p-1.5 hover:bg-slate-700 rounded transition-colors"
              title="Copy stored hash"
            >
              {copiedStored ? (
                <Check className="h-4 w-4 text-emerald-400" />
              ) : (
                <Copy className="h-4 w-4 text-slate-500 hover:text-slate-300" />
              )}
            </button>
          </div>
        </div>

        {/* Match Status */}
        <div
          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold ${
            match
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              : 'bg-red-500/10 text-red-400 border border-red-500/20'
          }`}
        >
          <span className={`h-2 w-2 rounded-full ${match ? 'bg-emerald-400' : 'bg-red-400'}`} />
          {match ? 'Hashes Match' : 'Hashes Do Not Match'}
        </div>
      </div>
    </div>
  )
}
