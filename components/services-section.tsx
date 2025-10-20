"use client"

const services = [
  {
    title: "Custom AI Web Apps",
    description: "Full-stack AI applications for automation, analytics, and creativity",
    icon: "🤖",
  },
  {
    title: "AI-Enhanced Websites",
    description: "Modern, fast websites with intelligent personalization or chatbots",
    icon: "🌐",
  },
  {
    title: "AI Integrations",
    description: "Add AI features to existing apps",
    icon: "⚡",
  },
  {
    title: "AI Image & Video",
    description: "Visual content powered by generative AI",
    icon: "🎨",
  },
  {
    title: "Rapid MVPs",
    description: "Quickly built prototypes for startups with AI functionality",
    icon: "🚀",
  },
]

export default function ServicesSection() {
  return (
    <div className="h-full flex flex-col">
      <div
        className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] border border-[#8A2BE2aa] rounded-2xl p-8 flex-1 group transition-all duration-300 hover:scale-105"
        style={{
          boxShadow: "0 0 15px rgba(138, 43, 226, 0.2)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = "0 0 30px rgba(138, 43, 226, 0.4), inset 0 0 20px rgba(138, 43, 226, 0.15)"
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = "0 0 15px rgba(138, 43, 226, 0.2)"
        }}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-ai-accent opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl" />

        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-[#00BFFFff] to-[#8A2BE2ff] bg-clip-text text-transparent">
            What We Build
          </h2>

          <div className="grid grid-cols-1 gap-3">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-[#0D1117] border border-[#8A2BE2aa] rounded-lg p-4 hover:border-[#00BFFFff] hover:bg-[#1a1a2e] transition-all duration-300 hover:scale-105 cursor-pointer group/item"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{service.icon}</span>
                  <div>
                    <h3 className="font-semibold text-white group-hover/item:text-[#00BFFFff] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-400 group-hover/item:text-gray-300 transition-colors">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
