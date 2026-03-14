"use client"

import { useEffect, useState } from "react"

interface Firework {
  id: number
  x: number
  y: number
  color: string
  delay: number
}

export function Fireworks() {
  const [fireworks, setFireworks] = useState<Firework[]>([])

  useEffect(() => {
    const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3', '#F38181', '#AA96DA', '#6BCB77']
    
    const newFireworks = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: 15 + Math.random() * 70,
      y: 10 + Math.random() * 40,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 2,
    }))

    setFireworks(newFireworks)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-40">
      {fireworks.map((fw) => (
        <div
          key={fw.id}
          className="absolute animate-firework"
          style={{
            left: `${fw.x}%`,
            top: `${fw.y}%`,
            animationDelay: `${fw.delay}s`,
          }}
        >
          {/* Firework explosion */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full animate-firework-particle"
              style={{
                backgroundColor: fw.color,
                transform: `rotate(${i * 30}deg) translateY(-20px)`,
                animationDelay: `${fw.delay}s`,
                boxShadow: `0 0 6px ${fw.color}`,
              }}
            />
          ))}
          {/* Center glow */}
          <div 
            className="absolute w-4 h-4 rounded-full animate-pulse"
            style={{
              backgroundColor: fw.color,
              boxShadow: `0 0 20px ${fw.color}, 0 0 40px ${fw.color}`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        </div>
      ))}
    </div>
  )
}
