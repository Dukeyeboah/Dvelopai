"use client"

const processSteps = [
  { step: 1, title: "Discover", description: "Understand client goals" },
  { step: 2, title: "Design", description: "Define the experience and features" },
  { step: 3, title: "Develop", description: "Build using modern stacks and AI tech" },
  { step: 4, title: "Deliver", description: "Launch, support, and optimize" },
]

const pricingTiers = [
  { name: "Starter Website", price: "$800" },
  { name: "AI-Powered Web App (MVP)", price: "$2,000" },
  { name: "Custom Enterprise Solution", price: "Custom Quote" },
]

export default function ProcessPricingSection() {
  return (
    <div
      className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] border border-[#00BFFFaa] rounded-2xl p-8 group transition-all duration-300 hover:scale-105"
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
        <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-[#00BFFFff] to-[#8A2BE2ff] bg-clip-text text-transparent">
          Our Process
        </h2>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {processSteps.map((item, index) => (
            <div key={index} className="relative">
              <div className="bg-[#0D1117] border border-[#8A2BE2aa] rounded-lg p-4 text-center hover:border-[#00BFFFff] transition-all duration-300 hover:scale-105">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#00BFFFff] to-[#8A2BE2ff] flex items-center justify-center text-white font-bold mx-auto mb-3">
                  {item.step}
                </div>
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.description}</p>
              </div>
              {index < processSteps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-gradient-to-r from-[#00BFFFaa] to-transparent" />
              )}
            </div>
          ))}
        </div>

        {/* Pricing Tiers */}
        <div className="border-t border-[#8A2BE2aa] pt-8">
          <h3 className="text-xl font-semibold mb-4 text-white">Pricing Tiers</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {pricingTiers.map((tier, index) => (
              <div
                key={index}
                className="bg-[#0D1117] border border-[#00BFFFaa] rounded-lg p-6 text-center hover:border-[#8A2BE2ff] hover:bg-[#1a1a2e] transition-all duration-300 hover:scale-105"
              >
                <h4 className="font-semibold text-white mb-2">{tier.name}</h4>
                <p className="text-2xl font-bold bg-gradient-to-r from-[#00BFFFff] to-[#8A2BE2ff] bg-clip-text text-transparent">
                  {tier.price}
                </p>
              </div>
            ))}
          </div>

          <p className="text-sm text-gray-400 text-center italic">
            Every build combines React, TypeScript, and AI for top-tier performance.
          </p>
        </div>
      </div>
    </div>
  )
}
