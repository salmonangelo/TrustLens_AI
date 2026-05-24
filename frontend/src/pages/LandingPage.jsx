import PageContainer from '../components/ui/PageContainer'
import HeroSection from '../components/landing/HeroSection'
import FeatureGrid from '../components/landing/FeatureGrid'
import WorkflowStrip from '../components/landing/WorkflowStrip'

export default function LandingPage() {
  return (
    <PageContainer size="xl" className="py-12 sm:py-20">
      <HeroSection />
      <FeatureGrid />
      <WorkflowStrip />
    </PageContainer>
  )
}
