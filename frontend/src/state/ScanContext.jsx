import { createContext, useContext, useState, useMemo } from 'react'

const ScanContext = createContext(null)

export function ScanProvider({ children }) {
  const [jobId, setJobId] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [manifest, setManifest] = useState(null)
  const [sessionId, setSessionId] = useState(null)

  const value = useMemo(
    () => ({
      jobId,
      setJobId,
      analysis,
      setAnalysis,
      manifest,
      setManifest,
      sessionId,
      setSessionId,
      resetSession: () => {
        setJobId(null)
        setAnalysis(null)
        setManifest(null)
        setSessionId(null)
      },
    }),
    [jobId, analysis, manifest, sessionId],
  )

  return <ScanContext.Provider value={value}>{children}</ScanContext.Provider>
}

export function useScan() {
  const ctx = useContext(ScanContext)
  if (!ctx) {
    throw new Error('useScan must be used within ScanProvider')
  }
  return ctx
}
