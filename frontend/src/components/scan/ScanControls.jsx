import { Play, Square, Loader2 } from 'lucide-react'
import { CyberButton } from '../ui/CyberButton'

export default function ScanControls({
  scanning,
  analyzing,
  onStart,
  onStop,
  onAnalyze,
}) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {!scanning ? (
        <CyberButton onClick={onStart}>
          <Play className="h-4 w-4" />
          Start Scan
        </CyberButton>
      ) : (
        <CyberButton variant="secondary" onClick={onStop}>
          <Square className="h-4 w-4" />
          Stop
        </CyberButton>
      )}

      <CyberButton onClick={onAnalyze} disabled={analyzing} className="disabled:opacity-40">
        {analyzing ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Analyzing…
          </>
        ) : (
          'Run Full Analysis'
        )}
      </CyberButton>
    </div>
  )
}
