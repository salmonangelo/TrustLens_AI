import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { copyText } from '../../utils/clipboard'
import GlassPanel from './GlassPanel'

export default function JsonBlock({ data, title = 'JSON Manifest' }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await copyText(JSON.stringify(data, null, 2))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <GlassPanel className="overflow-hidden p-0">
      <div className="flex items-center justify-between border-b border-cyber-border/50 px-4 py-2">
        <span className="text-xs font-medium text-slate-400">{title}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="max-h-96 overflow-auto p-4 font-mono text-[11px] leading-relaxed text-slate-400">
        {JSON.stringify(data, null, 2)}
      </pre>
    </GlassPanel>
  )
}
