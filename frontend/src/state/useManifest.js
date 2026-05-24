import { useState } from 'react'
import { trustlensApi } from '../services/trustlensApi'
import { getActiveJobId } from '../utils/manifest'
import { useScan } from './ScanContext'

export function useManifest() {
  const { jobId, analysis, manifest, setManifest } = useScan()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const generate = async () => {
    const activeJobId = getActiveJobId(jobId, analysis)
    if (!activeJobId) {
      setError('Run analysis first to attach a job ID.')
      return
    }

    setLoading(true)
    setError(null)
    try {
      const data = await trustlensApi.generateManifest({
        job_id: activeJobId,
        capture_device: 'simulated-edge-sensor',
        location: 'on-device',
        analysis_confidence: analysis?.confidence,
        risk_level: analysis?.risk_level,
      })
      setManifest(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const hasJob = Boolean(getActiveJobId(jobId, analysis))

  return { manifest, loading, error, generate, hasJob, jobId, analysis }
}
