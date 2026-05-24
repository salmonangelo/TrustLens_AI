import { useState, useEffect, useCallback } from 'react'
import { trustlensApi } from '../services/trustlensApi'
import { SCAN_FRAME_COUNT, SCAN_FRAME_INTERVAL_MS } from '../utils/constants'
import { useScan } from './ScanContext'

export function useLiveScan() {
  const { sessionId, setSessionId } = useScan()
  const [scanning, setScanning] = useState(false)
  const [frameIndex, setFrameIndex] = useState(0)
  const [metrics, setMetrics] = useState(null)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState(null)

  const runFrame = useCallback(
    async (idx, sid) => {
      try {
        const data = await trustlensApi.liveScan({
          frame_index: idx,
          session_id: sid,
        })
        setMetrics(data)
        setProgress(data.progress * 100)
        if (!sid) setSessionId(data.session_id)
        return data
      } catch (e) {
        setError(e.message)
        return null
      }
    },
    [setSessionId],
  )

  useEffect(() => {
    if (!scanning) return undefined

    let idx = frameIndex
    let sid = sessionId
    let cancelled = false

    const tick = async () => {
      if (cancelled || idx >= SCAN_FRAME_COUNT) {
        setScanning(false)
        return
      }

      const data = await runFrame(idx, sid)
      if (cancelled || !data) return

      sid = data.session_id
      idx += 1
      setFrameIndex(idx)

      if (data.status !== 'complete') {
        setTimeout(tick, SCAN_FRAME_INTERVAL_MS)
      } else {
        setScanning(false)
      }
    }

    tick()
    return () => {
      cancelled = true
    }
  }, [scanning])

  const startScan = () => {
    setError(null)
    setFrameIndex(0)
    setProgress(0)
    setMetrics(null)
    setScanning(true)
  }

  const stopScan = () => setScanning(false)

  return {
    scanning,
    frameIndex,
    metrics,
    progress,
    error,
    sessionId,
    startScan,
    stopScan,
    frameTotal: SCAN_FRAME_COUNT,
  }
}
