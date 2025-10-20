"use client"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "AI Property Insights App",
    description: "Real estate analytics using AI",
    icon: "🏠",
  },
  {
    title: "AI Scam Detector",
    description: "NLP-powered fraud detection",
    icon: "🛡️",
  },
  {
    title: "3D Experience Showcase",
    description: "Interactive 3D web app (React Three Fiber)",
    icon: "🎯",
  },
  {
    title: "AI Content Assistant",
    description: "AI-based writing and summarization tool",
    icon: "✍️",
  },
]

export default function PortfolioSection() {
  return (
    <div id="portfolio" className="h-full flex flex-col">
      <div
        className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] border border-[#00BFFFaa] rounded-2xl p-8 flex-1 group transition-all duration-300 hover:scale-105"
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
        <div className="absolute inset-0 bg-gradient-ai-accent opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl" />

        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-[#00BFFFff] to-[#8A2BE2ff] bg-clip-text text-transparent">
            Recent Projects
          </h2>

          <div className="grid grid-cols-1 gap-3">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-[#0D1117] border border-[#00BFFFaa] rounded-lg p-4 hover:border-[#8A2BE2ff] hover:bg-[#1a1a2e] transition-all duration-300 hover:scale-105 cursor-pointer group/item"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1">
                    <span className="text-2xl">{project.icon}</span>
                    <div>
                      <h3 className="font-semibold text-white group-hover/item:text-[#00BFFFff] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-400 group-hover/item:text-gray-300 transition-colors">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-[#00BFFFff] hover:text-[#8A2BE2ff] hover:bg-[#8A2BE2aa] whitespace-nowrap"
                  >
                    View Demo
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
