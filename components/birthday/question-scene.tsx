"use client"

import { useState } from "react"

interface QuestionSceneProps {
  onNext: () => void
}

export function QuestionScene({ onNext }: QuestionSceneProps) {
  const [frogJumping, setFrogJumping] = useState(false)
  const [showReaction, setShowReaction] = useState(false)

  const handleAnswer = () => {
    setFrogJumping(true)
    setShowReaction(true)
    
    setTimeout(() => {
      setFrogJumping(false)
    }, 600)
    
    setTimeout(() => {
      onNext()
    }, 1500)
  }

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center z-10 px-4">
      {/* Frog */}
      <div 
        className={`mb-8 transition-all duration-300 ${
          frogJumping ? 'animate-frog-happy' : 'animate-bounce-gentle'
        }`}
      >
        <span className="text-7xl md:text-9xl filter drop-shadow-lg">🐸</span>
      </div>

      {/* Question card */}
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-10 shadow-2xl max-w-md w-full">
        <h2 
          className="text-2xl md:text-3xl font-bold text-[#2E7D32] text-center mb-8"
          style={{ fontFamily: 'var(--font-baloo), sans-serif' }}
        >
          Are you ready for your birthday surprise dummy? 🎁
        </h2>

        {!showReaction ? (
          <div className="flex flex-col gap-4">
            <button
              onClick={handleAnswer}
              className="w-full px-6 py-4 bg-[#4CAF50] hover:bg-[#388E3C] text-white text-xl font-bold rounded-full shadow-lg transform transition-all hover:scale-105 active:scale-95"
              style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
            >
              MAKRO! 🎉
            </button>
            <button
              onClick={handleAnswer}
              className="w-full px-6 py-4 bg-[#8BC34A] hover:bg-[#7CB342] text-white text-xl font-bold rounded-full shadow-lg transform transition-all hover:scale-105 active:scale-95"
              style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
            >
              MAKRO MAKRO! 💯
            </button>
          </div>
        ) : (
          <div className="text-center animate-bounce">
            <p 
              className="text-2xl md:text-3xl text-[#E91E63] font-bold"
              style={{ fontFamily: 'var(--font-baloo), sans-serif' }}
            >
              {"Yay! Let's go! 🐸💚"}
            </p>
          </div>
        )}
      </div>

      {/* Hearts flying */}
      {showReaction && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div
              key={`heart-${i}`}
              className="absolute text-3xl animate-float-up"
              style={{
                left: `${20 + Math.random() * 60}%`,
                bottom: '30%',
                animationDelay: `${i * 0.1}s`,
              }}
            >
              {['💚', '💛', '🐸', '✨', '💖'][i % 5]}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
