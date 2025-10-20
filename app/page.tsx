"use client"
import HeroSection from "@/components/hero-section"
import ServicesSection from "@/components/services-section"
import PortfolioSection from "@/components/portfolio-section"
import ProcessPricingSection from "@/components/process-pricing-section"
import ContactSection from "@/components/contact-section"
import FooterSection from "@/components/footer-section"
import ParticleBackground from "@/components/particle-background"

export default function Home() {
  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-[#0D1117] via-[#1a0033] to-[#0D1117] overflow-hidden">
      {/* Particle background effect */}
      <ParticleBackground />

      {/* Main content grid */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 p-6 max-w-7xl mx-auto min-h-screen">
        {/* Hero Section - spans full width */}
        <div className="lg:col-span-2">
          <HeroSection />
        </div>

        {/* Services Section */}
        <div>
          <ServicesSection />
        </div>

        {/* Portfolio Section */}
        <div>
          <PortfolioSection />
        </div>

        {/* Process & Pricing Section - spans full width */}
        <div className="lg:col-span-2">
          <ProcessPricingSection />
        </div>

        {/* Contact Section - spans full width */}
        <div className="lg:col-span-2">
          <ContactSection />
        </div>
      </div>

      {/* Footer */}
      <FooterSection />
    </div>
  )
}
