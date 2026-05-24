import { useState } from 'react'
import { trustlensApi } from '../services/trustlensApi'
import { parseManifestJson } from '../utils/manifest'
import { useScan } from './ScanContext'

export function useVerification() {
  const { manifest } = useScan()
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [paste, setPaste] = useState('')

  const verify = async (manifestData) => {
    setLoading(true)
    try {
      const data = await trustlensApi.verify({
        manifest: manifestData,
        expected_hash: manifestData.manifest_hash,
      })
      setResult(data)
    } catch (e) {
      setResult({
        valid: false,
        message: e.message,
        checks: [],
        integrity_score: 0,
      })
    } finally {
      setLoading(false)
    }
  }

  const verifyLoaded = () => {
    if (manifest?.manifest) verify(manifest.manifest)
  }

  const verifyPasted = () => {
    try {
      verify(parseManifestJson(paste))
    } catch {
      setResult({
        valid: false,
        message: 'Invalid JSON',
        checks: [],
        integrity_score: 0,
      })
    }
  }

  return {
    manifest,
    result,
    loading,
    paste,
    setPaste,
    verifyLoaded,
    verifyPasted,
  }
}
