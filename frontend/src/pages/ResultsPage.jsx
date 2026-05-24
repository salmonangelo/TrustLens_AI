import { FileJson } from 'lucide-react'
import PageContainer from '../components/ui/PageContainer'
import PageHeader from '../components/ui/PageHeader'
import EmptyState from '../components/ui/EmptyState'
import { CyberButton } from '../components/ui/CyberButton'
import VerdictCard from '../components/results/VerdictCard'
import SignalPanel from '../components/results/SignalPanel'
import { useAnalysis } from '../state/useAnalysis'

export default function ResultsPage() {
  const { analysis } = useAnalysis()

  if (!analysis) {
    return (
      <PageContainer size="sm">
        <EmptyState
          message="No analysis results yet."
          actionLabel="Run Live Scan"
          actionTo="/scan"
        />
      </PageContainer>
    )
  }

  return (
    <PageContainer>
      <PageHeader title="Detection Results" meta={`Job: ${analysis.job_id}`} />

      <div className="mt-8">
        <VerdictCard analysis={analysis} />
      </div>

      <SignalPanel signals={analysis.signals} />

      <p className="mt-6 rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-xs text-amber-200/80">
        {analysis.disclaimer}
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <CyberButton to="/manifest">
          <FileJson className="h-4 w-4" />
          Generate Provenance Manifest
        </CyberButton>
        <CyberButton to="/scan" variant="secondary">
          New Scan
        </CyberButton>
      </div>
    </PageContainer>
  )
}
