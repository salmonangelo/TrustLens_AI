import PageContainer from '../components/ui/PageContainer'
import PageHeader from '../components/ui/PageHeader'
import ArchitectureLayer from '../components/architecture/ArchitectureLayer'
import DataFlowDiagram from '../components/architecture/DataFlowDiagram'
import { ARCHITECTURE_LAYERS } from '../utils/content'

export default function ArchitecturePage() {
  return (
    <PageContainer size="lg">
      <PageHeader
        title="Architecture Overview"
        subtitle="Conceptual on-device deepfake detection with provenance — designed for hackathon demonstration, not production deployment."
      />

      <div className="mt-10 space-y-4">
        {ARCHITECTURE_LAYERS.map((layer, i) => (
          <ArchitectureLayer key={layer.title} layer={layer} index={i} />
        ))}
      </div>

      <DataFlowDiagram />

      <div className="mt-8 rounded-lg border border-amber-500/20 bg-amber-500/5 p-4 text-xs text-amber-200/70">
        This prototype intentionally avoids fake SDK integrations, blockchain claims, or
        enterprise API mocks. All AI outputs are simulated with realistic latency and
        confidence distributions for credible demo storytelling.
      </div>
    </PageContainer>
  )
}
