import { Loader2 } from 'lucide-react'
import PageContainer from '../components/ui/PageContainer'
import PageHeader from '../components/ui/PageHeader'
import VerifyForm from '../components/verify/VerifyForm'
import VerifyResultCard from '../components/verify/VerifyResultCard'
import { useVerification } from '../state/useVerification'

export default function VerifyPage() {
  const {
    manifest,
    result,
    loading,
    paste,
    setPaste,
    verifyLoaded,
    verifyPasted,
  } = useVerification()

  return (
    <PageContainer size="sm">
      <PageHeader
        title="Verification"
        subtitle="Recompute SHA-256 hashes and validate manifest integrity (simulated workflow)."
      />

      <VerifyForm
        hasManifest={Boolean(manifest)}
        paste={paste}
        loading={loading}
        onPasteChange={setPaste}
        onVerifyLoaded={verifyLoaded}
        onVerifyPasted={verifyPasted}
      />

      {loading && (
        <div className="mt-8 flex justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-cyan-400" />
        </div>
      )}

      {!loading && <VerifyResultCard result={result} />}
    </PageContainer>
  )
}
