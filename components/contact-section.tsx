"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    description: "",
    budget: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: "", email: "", description: "", budget: "" })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div
      id="contact"
      className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] border border-[#8A2BE2aa] rounded-2xl p-8 group transition-all duration-300 hover:scale-105"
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

      <div className="relative z-10 max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-[#00BFFFff] to-[#8A2BE2ff] bg-clip-text text-transparent">
          Let's Build Something Smart Together
        </h2>

        <p className="text-gray-400 mb-8">
          Have an idea or project in mind? Let's create an intelligent solution tailored for you.
        </p>

        {submitted ? (
          <div className="bg-[#0D1117] border border-[#00BFFFaa] rounded-lg p-6 text-center">
            <p className="text-lg font-semibold text-[#00BFFFff]">✓ Thanks! We'll get back to you soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="bg-[#0D1117] border-[#8A2BE2aa] text-white placeholder:text-gray-600 focus:border-[#00BFFFff] focus:ring-[#00BFFFaa]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                className="bg-[#0D1117] border-[#8A2BE2aa] text-white placeholder:text-gray-600 focus:border-[#00BFFFff] focus:ring-[#00BFFFaa]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Project Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Tell us about your project..."
                required
                rows={4}
                className="w-full bg-[#0D1117] border border-[#8A2BE2aa] text-white placeholder:text-gray-600 rounded-lg p-3 focus:border-[#00BFFFff] focus:ring-1 focus:ring-[#00BFFFaa] transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Budget Range (Optional)</label>
              <select
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full bg-[#0D1117] border border-[#8A2BE2aa] text-white rounded-lg p-3 focus:border-[#00BFFFff] focus:ring-1 focus:ring-[#00BFFFaa] transition-colors"
              >
                <option value="">Select a range...</option>
                <option value="under-1k">Under $1,000</option>
                <option value="1k-5k">$1,000 - $5,000</option>
                <option value="5k-10k">$5,000 - $10,000</option>
                <option value="10k-plus">$10,000+</option>
              </select>
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-[#00BFFFff] to-[#8A2BE2ff] hover:from-[#00BFFFdd] hover:to-[#8A2BE2dd] text-black font-semibold py-6 rounded-lg transition-all duration-300 hover:scale-105"
            >
              Send Message
            </Button>
          </form>
        )}
      </div>
    </div>
  )
}
