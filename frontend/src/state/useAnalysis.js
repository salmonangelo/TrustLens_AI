import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { trustlensApi } from '../services/trustlensApi'
import { useScan } from './ScanContext'

export function useAnalysis() {
  const navigate = useNavigate()
  const { analysis, setJobId, setAnalysis } = useScan()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const runAnalysis = async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await trustlensApi.analyze({
        media_type: 'video',
        source_label: 'camera',
        duration_ms: 5000,
      })
      setJobId(result.job_id)
      setAnalysis(result)
      navigate('/results')
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return { analysis, loading, error, runAnalysis }
}
