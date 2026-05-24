import {
  Home,
  Scan,
  Shield,
  FileCheck,
  BadgeCheck,
  Layers,
} from 'lucide-react'

export const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/scan', label: 'Live Scan', icon: Scan },
  { to: '/results', label: 'Results', icon: Shield },
  { to: '/manifest', label: 'Manifest', icon: FileCheck },
  { to: '/verify', label: 'Verify', icon: BadgeCheck },
  { to: '/architecture', label: 'Architecture', icon: Layers },
]

export const WORKFLOW_STEPS = ['Capture', 'Analyze', 'Manifest', 'Verify']

export const SCAN_FRAME_COUNT = 30
export const SCAN_FRAME_INTERVAL_MS = 350

export const FOOTER_DISCLAIMER =
  'TrustLens AI — Hackathon prototype. Simulated on-device analysis for demo purposes only.'

export const DEMO_DISCLAIMER =
  'Demo only — not a production deepfake detector or certified security product.'
