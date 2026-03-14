"use client"

import { useState, useEffect, useCallback } from "react"
import { WelcomeScene } from "@/components/birthday/welcome-scene"
import { MessageScene } from "@/components/birthday/message-scene"
import { QuestionScene } from "@/components/birthday/question-scene"
import { FlowerGardenScene } from "@/components/birthday/flower-garden-scene"
import { CakeScene } from "@/components/birthday/cake-scene"
import { FinalScene } from "@/components/birthday/final-scene"
import { BackgroundElements } from "@/components/birthday/background-elements"

export default function BirthdayPage() {
  const [currentScene, setCurrentScene] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const goToNextScene = useCallback(() => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentScene((prev) => prev + 1)
      setIsTransitioning(false)
    }, 500)
  }, [isTransitioning])

  const resetToStart = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentScene(0)
      setIsTransitioning(false)
    }, 500)
  }

  return (
    <main className="min-h-screen overflow-hidden relative">
      <BackgroundElements scene={currentScene} />
      
      <div className={`transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
        {currentScene === 0 && <WelcomeScene onNext={goToNextScene} />}
        {currentScene === 1 && <MessageScene onNext={goToNextScene} />}
        {currentScene === 2 && <QuestionScene onNext={goToNextScene} />}
        {currentScene === 3 && <FlowerGardenScene onNext={goToNextScene} />}
        {currentScene === 4 && <CakeScene onNext={goToNextScene} />}
        {currentScene === 5 && <FinalScene onRestart={resetToStart} />}
      </div>
    </main>
  )
}
