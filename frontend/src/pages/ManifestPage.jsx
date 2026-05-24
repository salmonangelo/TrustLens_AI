import PageContainer from '../components/ui/PageContainer'
import PageHeader from '../components/ui/PageHeader'
import ErrorBanner from '../components/ui/ErrorBanner'
import ManifestGenerator from '../components/manifest/ManifestGenerator'
import ManifestSummary from '../components/manifest/ManifestSummary'
import { useManifest } from '../state/useManifest'

export default function ManifestPage() {
  const { manifest, loading, error, generate, hasJob } = useManifest()

  return (
    <PageContainer>
      <PageHeader
        title="Provenance Manifest"
        subtitle="SHA-256 content hashing and signed authenticity record (simulated)."
      />

      {!manifest && (
        <ManifestGenerator loading={loading} hasJob={hasJob} onGenerate={generate} />
      )}

      <ErrorBanner message={error} className="mt-4" />

      {manifest && <ManifestSummary manifest={manifest} />}
    </PageContainer>
  )
}
