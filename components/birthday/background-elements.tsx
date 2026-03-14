"use client"

import { useEffect, useState } from "react"

interface BackgroundElementsProps {
  scene: number
}

export function BackgroundElements({ scene }: BackgroundElementsProps) {
  const [bubbles, setBubbles] = useState<{ id: number; left: number; delay: number; size: number }[]>([])
  const [fireflies, setFireflies] = useState<{ id: number; left: number; top: number; delay: number }[]>([])

  useEffect(() => {
    // Generate bubbles
    const newBubbles = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      size: 8 + Math.random() * 16,
    }))
    setBubbles(newBubbles)

    // Generate fireflies
    const newFireflies = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 3,
    }))
    setFireflies(newFireflies)
  }, [])

  const getBackgroundGradient = () => {
    switch (scene) {
      case 0:
        return "bg-gradient-to-b from-[#87CEEB] via-[#98D8C8] to-[#7CB342]"
      case 1:
      case 2:
        return "bg-gradient-to-b from-[#E8F5E9] via-[#C8E6C9] to-[#A5D6A7]"
      case 3:
        return "bg-gradient-to-b from-[#FFF9C4] via-[#DCEDC8] to-[#C5E1A5]"
      case 4:
        return "bg-gradient-to-b from-[#FCE4EC] via-[#F8BBD9] to-[#F48FB1]"
      case 5:
        return "bg-gradient-to-b from-[#E1F5FE] via-[#B3E5FC] to-[#81D4FA]"
      default:
        return "bg-gradient-to-b from-[#87CEEB] via-[#98D8C8] to-[#7CB342]"
    }
  }

  return (
    <div className={`fixed inset-0 ${getBackgroundGradient()} transition-all duration-1000`}>
      {/* Floating Lily Pads */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={`lily-${i}`}
            className="absolute animate-float-slow"
            style={{
              left: `${10 + i * 15}%`,
              bottom: `${5 + Math.random() * 10}%`,
              animationDelay: `${i * 0.8}s`,
            }}
          >
            <svg viewBox="0 0 100 60" className="w-16 h-10 md:w-24 md:h-14 opacity-60">
              <ellipse cx="50" cy="30" rx="45" ry="25" fill="#4CAF50" />
              <ellipse cx="50" cy="30" rx="40" ry="20" fill="#66BB6A" />
              <path d="M50 5 Q60 30 50 55" stroke="#2E7D32" strokeWidth="2" fill="none" />
            </svg>
          </div>
        ))}
      </div>

      {/* Bubbles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {bubbles.map((bubble) => (
          <div
            key={`bubble-${bubble.id}`}
            className="absolute rounded-full bg-white/30 backdrop-blur-sm animate-bubble"
            style={{
              left: `${bubble.left}%`,
              bottom: "-20px",
              width: `${bubble.size}px`,
              height: `${bubble.size}px`,
              animationDelay: `${bubble.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Fireflies */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {fireflies.map((firefly) => (
          <div
            key={`firefly-${firefly.id}`}
            className="absolute w-2 h-2 rounded-full bg-yellow-300 animate-firefly"
            style={{
              left: `${firefly.left}%`,
              top: `${firefly.top}%`,
              animationDelay: `${firefly.delay}s`,
              boxShadow: "0 0 10px 3px rgba(255, 235, 59, 0.5)",
            }}
          />
        ))}
      </div>

      {/* Floating Frog Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={`frog-bg-${i}`}
            className="absolute text-4xl md:text-5xl opacity-20 animate-float-diagonal"
            style={{
              left: `${Math.random() * 80}%`,
              top: `${Math.random() * 80}%`,
              animationDelay: `${i * 2}s`,
            }}
          >
            🐸
          </div>
        ))}
      </div>
    </div>
  )
}
