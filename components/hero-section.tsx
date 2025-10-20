"use client"

import { Button } from "@/components/ui/button"

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div
      className="relative bg-gradient-to-br from-[#1a1a2e] to-[#16213e] border border-[#00BFFFaa] rounded-2xl p-12 overflow-hidden group transition-all duration-300 hover:scale-105"
      style={{
        boxShadow: "0 0 15px rgba(0, 191, 255, 0.2)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 0 30px rgba(0, 191, 255, 0.4), inset 0 0 20px rgba(0, 191, 255, 0.15)"
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 0 15px rgba(0, 191, 255, 0.2)"
      }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-ai-accent opacity-0 group-hover:opacity-10 transition-opacity duration-500" />

      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance leading-tight">
          We Build{" "}
          <span className="bg-gradient-to-r from-[#00BFFFff] to-[#8A2BE2ff] bg-clip-text text-transparent">
            AI-Powered Web Apps
          </span>{" "}
          & Experiences that Feel Like the Future
        </h1>

        <p className="text-lg md:text-xl text-gray-300 mb-8 text-balance leading-relaxed">
          At DvelopAI, we create high-performance, intelligent digital products that help brands stand out, automate
          workflows, and scale effortlessly.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => scrollToSection("contact")}
            className="bg-gradient-to-r from-[#00BFFFff] to-[#00BFFFdd] hover:from-[#00BFFFdd] hover:to-[#00BFFFbb] text-black font-semibold px-8 py-6 text-lg rounded-lg transition-all duration-300 hover:scale-105"
          >
            Start a Project
          </Button>
          <Button
            onClick={() => scrollToSection("portfolio")}
            variant="outline"
            className="border-[#8A2BE2aa] text-[#00BFFFff] hover:bg-[#8A2BE2aa] hover:text-white px-8 py-6 text-lg rounded-lg transition-all duration-300 hover:scale-105"
          >
            View Our Work
          </Button>
        </div>
      </div>
    </div>
  )
}
