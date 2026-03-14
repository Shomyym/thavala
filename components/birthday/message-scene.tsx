"use client";

import { useState, useEffect } from "react";
import { Confetti } from "./confetti";

interface MessageSceneProps {
  onNext: () => void;
}

export function MessageScene({ onNext }: MessageSceneProps) {
  const [showPopup, setShowPopup] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showFlowers, setShowFlowers] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowPopup(true), 300);
    const timer2 = setTimeout(() => setShowConfetti(true), 800);
    const timer3 = setTimeout(() => setShowFlowers(true), 1200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center z-10 px-4">
      {showConfetti && <Confetti />}

      {/* Floating flowers */}
      {showFlowers && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <div
              key={`flower-${i}`}
              className="absolute text-2xl md:text-3xl animate-float-around"
              style={{
                left: `${Math.random() * 90}%`,
                top: `${Math.random() * 90}%`,
                animationDelay: `${i * 0.3}s`,
              }}
            >
              {["🌸", "🌺", "🌻", "🌷", "💮"][i % 5]}
            </div>
          ))}
        </div>
      )}

      {/* Popup bubble */}
      <div
        className={`relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl transform transition-all duration-700 ${
          showPopup ? "opacity-100 scale-100" : "opacity-0 scale-50"
        }`}
        style={{
          boxShadow: "0 0 60px rgba(76, 175, 80, 0.3)",
        }}
      >
        {/* Jumping frog */}
        <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 animate-bounce">
          <span className="text-6xl md:text-7xl">🐸</span>
        </div>

        <h1
          className="text-3xl md:text-5xl font-bold text-[#2E7D32] text-center mb-6"
          style={{ fontFamily: "var(--font-baloo), sans-serif" }}
        >
          Happy Birthday
          <br />
          Potta Thavalee! 🎉
        </h1>

        <div className="flex justify-center gap-4 text-4xl animate-pulse">
          <span>🎂</span>
          <span>🎈</span>
          <span>🎁</span>
        </div>

        <button
          onClick={onNext}
          className="mt-8 w-full px-6 py-3 bg-[#E91E63] hover:bg-[#C2185B] text-white text-lg font-semibold rounded-full shadow-lg transform transition-all hover:scale-105 active:scale-95"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          Continue?
        </button>
      </div>
    </div>
  );
}
