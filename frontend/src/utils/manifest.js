export function parseManifestJson(raw) {
  const parsed = JSON.parse(raw)
  return parsed.manifest ?? parsed
}

export function getActiveJobId(jobId, analysis) {
  return jobId ?? analysis?.job_id ?? null
}
