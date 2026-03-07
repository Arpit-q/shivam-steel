import { HeroSection } from "@/components/home/hero-section"
import { ServicesOverview } from "@/components/home/services-overview"
import { ProjectsPreview } from "@/components/home/projects-preview"
import { WhyChooseUs } from "@/components/home/why-choose-us"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <ProjectsPreview />
      <WhyChooseUs />
      <CTASection />
    </>
  )
}
