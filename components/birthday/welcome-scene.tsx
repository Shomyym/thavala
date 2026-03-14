"use client";

import { useState, useEffect } from "react";

interface WelcomeSceneProps {
  onNext: () => void;
}

export function WelcomeScene({ onNext }: WelcomeSceneProps) {
  const [showText, setShowText] = useState(false);
  const [showSecondText, setShowSecondText] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [frogJumping, setFrogJumping] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowText(true), 500);
    const timer2 = setTimeout(() => setShowSecondText(true), 1500);
    const timer3 = setTimeout(() => setShowButton(true), 2500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const handleClick = () => {
    setFrogJumping(true);
    setTimeout(() => {
      onNext();
    }, 800);
  };

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center z-10 px-4">
      {/* Pond */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3">
        <svg
          viewBox="0 0 100 30"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <ellipse
            cx="50"
            cy="15"
            rx="60"
            ry="15"
            fill="#4FC3F7"
            opacity="0.6"
          />
          <ellipse
            cx="50"
            cy="18"
            rx="55"
            ry="12"
            fill="#29B6F6"
            opacity="0.5"
          />
        </svg>
      </div>

      {/* Frog on lily pad */}
      <div
        className={`relative transition-all duration-500 ${
          frogJumping ? "animate-frog-jump" : "animate-bounce-gentle"
        }`}
      >
        {/* Lily pad */}
        <svg viewBox="0 0 120 70" className="w-32 h-20 md:w-48 md:h-28">
          <ellipse cx="60" cy="40" rx="55" ry="28" fill="#4CAF50" />
          <ellipse cx="60" cy="40" rx="48" ry="22" fill="#66BB6A" />
          <path
            d="M60 12 Q72 40 60 68"
            stroke="#2E7D32"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M60 40 L30 25"
            stroke="#2E7D32"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M60 40 L85 28"
            stroke="#2E7D32"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>

        {/* Frog */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="text-6xl md:text-8xl filter drop-shadow-lg">🐸</div>
        </div>
      </div>

      {/* Text animations */}
      <div className="mt-8 text-center space-y-4">
        <h1
          className={`text-3xl md:text-5xl font-bold text-[#2E7D32] font-[var(--font-baloo)] transition-all duration-700 ${
            showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ fontFamily: "var(--font-baloo), sans-serif" }}
        >
          Hey Thavalee 🐸
        </h1>

        <p
          className={`text-xl md:text-2xl text-[#388E3C] font-medium transition-all duration-700 ${
            showSecondText
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          i got a special surprise for you
        </p>
      </div>

      {/* Button */}
      <button
        onClick={handleClick}
        className={`mt-12 px-8 py-4 bg-[#4CAF50] hover:bg-[#388E3C] text-white text-lg md:text-xl font-semibold rounded-full shadow-lg transform transition-all duration-500 hover:scale-105 active:scale-95 ${
          showButton ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        🍃 Start 🍃
      </button>
    </div>
  );
}
