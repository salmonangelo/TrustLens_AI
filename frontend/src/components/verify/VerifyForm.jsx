import { Loader2 } from 'lucide-react'
import GlassPanel from '../ui/GlassPanel'
import { CyberButton } from '../ui/CyberButton'

export default function VerifyForm({
  hasManifest,
  paste,
  loading,
  onPasteChange,
  onVerifyLoaded,
  onVerifyPasted,
}) {
  return (
    <div className="mt-8 space-y-4">
      {hasManifest && (
        <CyberButton onClick={onVerifyLoaded} className="w-full sm:w-auto">
          Verify Loaded Manifest
        </CyberButton>
      )}

      <GlassPanel className="p-4">
        <label className="text-xs text-cyber-muted">Or paste manifest JSON</label>
        <textarea
          className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900/50 p-3 font-mono text-xs text-slate-300 focus:border-cyan-500/50 focus:outline-none"
          rows={6}
          placeholder='{"manifest_id": "...", ...}'
          value={paste}
          onChange={(e) => onPasteChange(e.target.value)}
        />
        <CyberButton
          variant="secondary"
          onClick={onVerifyPasted}
          disabled={!paste.trim() || loading}
          className="mt-3"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          Verify Pasted JSON
        </CyberButton>
      </GlassPanel>
    </div>
  )
}
