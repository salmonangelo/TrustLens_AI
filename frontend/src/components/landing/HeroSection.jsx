import { ArrowRight, Cpu } from 'lucide-react'
import AnimatedSection from '../../animations/AnimatedSection'
import { CyberButton } from '../ui/CyberButton'
import { DEMO_DISCLAIMER } from '../../utils/constants'

export default function HeroSection() {
  return (
    <AnimatedSection variant="fadeInUp" className="text-center">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/5 px-4 py-1.5 text-xs text-cyan-300">
        <Cpu className="h-3.5 w-3.5" />
        Hackathon Prototype · Simulated On-Device Pipeline
      </div>

      <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
        <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
          TrustLens AI
        </span>
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400 sm:text-xl">
        Real-time deepfake detection and authenticity verification — demonstrated
        through a believable workflow, architecture, and simulated AI processing.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <CyberButton to="/scan" className="text-base">
          Start Live Scan
          <ArrowRight className="h-4 w-4" />
        </CyberButton>
        <CyberButton to="/architecture" variant="secondary" className="text-base">
          View Architecture
        </CyberButton>
      </div>

      <p className="mt-6 text-xs text-amber-500/80">{DEMO_DISCLAIMER}</p>
    </AnimatedSection>
  )
}
