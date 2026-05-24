import PageContainer from '../components/ui/PageContainer'
import PageHeader from '../components/ui/PageHeader'
import ErrorBanner from '../components/ui/ErrorBanner'
import ScanVisualizer from '../components/scan/ScanVisualizer'
import ProcessingRing from '../components/scan/ProcessingRing'
import ScanControls from '../components/scan/ScanControls'
import ScanStatusBar from '../components/scan/ScanStatusBar'
import { useLiveScan } from '../state/useLiveScan'
import { useAnalysis } from '../state/useAnalysis'

export default function LiveScanPage() {
  const scan = useLiveScan()
  const { loading: analyzing, error: analysisError, runAnalysis } = useAnalysis()

  const error = scan.error || analysisError

  return (
    <PageContainer size="lg">
      <PageHeader
        title="Live Scan Simulation"
        subtitle="Simulates on-device frame analysis with temporal consistency and landmark deltas."
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <ScanVisualizer active={scan.scanning} metrics={scan.metrics} />

        <div className="flex flex-col items-center justify-center gap-6">
          <ProcessingRing
            progress={scan.progress}
            label={scan.scanning ? 'Scanning frames' : 'Ready'}
          />

          <ScanControls
            scanning={scan.scanning}
            analyzing={analyzing}
            onStart={scan.startScan}
            onStop={scan.stopScan}
            onAnalyze={runAnalysis}
          />

          {scan.progress < 100 && !scan.scanning && (
            <p className="text-center text-xs text-slate-500">
              Tip: complete a live scan for the full demo flow, or run analysis directly.
            </p>
          )}
        </div>
      </div>

      <ErrorBanner message={error} className="mt-4" />

      <ScanStatusBar
        frameIndex={scan.frameIndex}
        frameTotal={scan.frameTotal}
        sessionId={scan.sessionId}
      />
    </PageContainer>
  )
}
