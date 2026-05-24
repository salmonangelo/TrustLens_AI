import { Scan, Shield, FileCheck, Lock } from 'lucide-react'
import { Smartphone, Server, Database, Zap } from 'lucide-react'

export const LANDING_FEATURES = [
  {
    icon: Scan,
    title: 'Live Scan Simulation',
    desc: 'Frame-by-frame on-device inference workflow with real-time metric overlays.',
  },
  {
    icon: Shield,
    title: 'Deepfake Analysis',
    desc: 'Multi-signal confidence scoring with temporal and facial geometry checks.',
  },
  {
    icon: FileCheck,
    title: 'Provenance Manifest',
    desc: 'SHA-256 hashed authenticity records for capture-to-verification chain.',
  },
  {
    icon: Lock,
    title: 'Integrity Verification',
    desc: 'Validate manifest hashes and content integrity before trust decisions.',
  },
]

export const ARCHITECTURE_LAYERS = [
  {
    icon: Smartphone,
    title: 'Edge Capture Layer',
    items: [
      'Camera / microphone input (simulated)',
      'On-device frame buffer',
      'Local preprocessing pipeline',
    ],
  },
  {
    icon: Zap,
    title: 'Inference Layer (Simulated)',
    items: [
      'Temporal consistency analyzer',
      'Facial geometry stability model',
      'Spectral artifact & lip-sync checks',
    ],
  },
  {
    icon: Server,
    title: 'API Orchestration (FastAPI)',
    items: [
      'POST /api/analyze — batch deepfake scoring',
      'POST /api/scan/live — frame-by-frame metrics',
      'POST /api/manifest/generate — provenance records',
      'POST /api/verify — hash integrity validation',
    ],
  },
  {
    icon: Database,
    title: 'Provenance Store (In-Memory Demo)',
    items: [
      'SHA-256 content & manifest hashes',
      'JSON authenticity manifests',
      'Simulated signature binding',
    ],
  },
  {
    icon: Shield,
    title: 'Trust Decision UI',
    items: [
      'Verdict presentation with confidence',
      'Signal breakdown visualization',
      'Verification workflow for judges',
    ],
  },
]

export const DATA_FLOW_DIAGRAM = `┌─────────────┐     ┌──────────────┐     ┌─────────────────┐
│   Capture   │────▶│ Live Scan    │────▶│ Full Analysis   │
│  (simulated)│     │ /scan/live   │     │ /api/analyze    │
└─────────────┘     └──────────────┘     └────────┬────────┘
                                                    │
                     ┌──────────────┐     ┌─────────▼────────┐
                     │  Verify      │◀────│ Manifest         │
                     │ /api/verify  │     │ /manifest/generate│
                     └──────────────┘     └──────────────────┘`
