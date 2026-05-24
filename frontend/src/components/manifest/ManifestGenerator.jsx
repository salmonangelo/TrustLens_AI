import { Link } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { CyberButton } from '../ui/CyberButton'

export default function ManifestGenerator({ loading, hasJob, onGenerate }) {
  return (
    <div className="mt-10 text-center">
      <CyberButton onClick={onGenerate} disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Generating…
          </>
        ) : (
          'Generate Manifest'
        )}
      </CyberButton>
      {!hasJob && (
        <p className="mt-4 text-sm text-slate-500">
          <Link to="/scan" className="text-cyan-400 hover:underline">
            Complete a scan and analysis
          </Link>{' '}
          first.
        </p>
      )}
    </div>
  )
}
