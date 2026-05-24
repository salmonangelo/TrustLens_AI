import { http } from './http'

export const trustlensApi = {
  health: () => http('/health'),

  analyze: (payload) =>
    http('/analyze', { method: 'POST', body: JSON.stringify(payload) }),

  liveScan: (payload) =>
    http('/scan/live', { method: 'POST', body: JSON.stringify(payload) }),

  generateManifest: (payload) =>
    http('/manifest/generate', { method: 'POST', body: JSON.stringify(payload) }),

  getManifest: (id) => http(`/manifest/${id}`),

  verify: (payload) =>
    http('/verify', { method: 'POST', body: JSON.stringify(payload) }),
}
