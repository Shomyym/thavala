"use client";

import { useState } from "react";
import { Confetti } from "./confetti";
import { Fireworks } from "./fireworks";

interface CakeSceneProps {
  onNext: () => void;
}

export function CakeScene({ onNext }: CakeSceneProps) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const [blownOut, setBlownOut] = useState(false);

  const handleBlowCandles = () => {
    setCandlesLit(false);
    setBlownOut(true);
    setShowConfetti(true);
    setShowFireworks(true);

    setTimeout(() => {
      onNext();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center z-10 px-4">
      {showConfetti && <Confetti />}
      {showFireworks && <Fireworks />}

      {/* Frog with birthday hat */}
      <div className="relative mb-4">
        <div className="text-6xl md:text-8xl animate-bounce-gentle filter drop-shadow-lg">
          🐸
        </div>
        {/* Birthday hat */}
        <div className="absolute -top-6 md:-top-8 left-1/2 transform -translate-x-1/2 text-4xl md:text-5xl">
          🎩
        </div>
      </div>

      {/* Cake */}
      <div className="relative animate-slide-up">
        {/* Cake SVG */}
        <svg viewBox="0 0 200 180" className="w-64 h-48 md:w-80 md:h-60">
          {/* Cake base */}
          <ellipse cx="100" cy="160" rx="90" ry="15" fill="#8D6E63" />

          {/* Bottom tier */}
          <rect x="20" y="120" width="160" height="40" rx="5" fill="#F8BBD9" />
          <rect x="20" y="120" width="160" height="10" fill="#F48FB1" />

          {/* Middle tier */}
          <rect x="35" y="80" width="130" height="40" rx="5" fill="#CE93D8" />
          <rect x="35" y="80" width="130" height="10" fill="#BA68C8" />

          {/* Top tier */}
          <rect x="55" y="45" width="90" height="35" rx="5" fill="#81D4FA" />
          <rect x="55" y="45" width="90" height="8" fill="#4FC3F7" />

          {/* Decorations */}
          <circle cx="50" cy="140" r="5" fill="#FFEB3B" />
          <circle cx="80" cy="140" r="5" fill="#4CAF50" />
          <circle cx="110" cy="140" r="5" fill="#FFEB3B" />
          <circle cx="140" cy="140" r="5" fill="#4CAF50" />

          <circle cx="60" cy="100" r="4" fill="#FF9800" />
          <circle cx="100" cy="100" r="4" fill="#E91E63" />
          <circle cx="140" cy="100" r="4" fill="#FF9800" />
        </svg>

        {/* Candles */}
        <div className="absolute top-6 md:top-8 left-1/2 transform -translate-x-1/2 flex gap-4 md:gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              {/* Flame */}
              {candlesLit && (
                <div
                  className="w-3 h-5 bg-gradient-to-t from-[#FF9800] via-[#FFEB3B] to-[#FFF9C4] rounded-full animate-flicker mb-1"
                  style={{
                    filter: "blur(0.5px)",
                    boxShadow: "0 0 10px #FF9800, 0 0 20px #FFEB3B",
                  }}
                />
              )}
              {/* Candle */}
              <div className="w-2 h-8 bg-gradient-to-b from-[#E91E63] to-[#C2185B] rounded-full" />
            </div>
          ))}
        </div>
      </div>

      {/* Message and button */}
      <div className="mt-8 text-center">
        {!blownOut ? (
          <>
            <p
              className="text-xl md:text-2xl text-[#2E7D32] font-medium mb-6"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Make a wish, let me know later and blow out the candles! 🌟
            </p>
            <button
              onClick={handleBlowCandles}
              className="px-8 py-4 bg-[#FF9800] hover:bg-[#F57C00] text-white text-lg md:text-xl font-bold rounded-full shadow-lg transform transition-all hover:scale-105 active:scale-95"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              💨 Blow Candles 💨
            </button>
          </>
        ) : (
          <div className="animate-bounce">
            <p
              className="text-2xl md:text-3xl text-[#E91E63] font-bold"
              style={{ fontFamily: "var(--font-baloo), sans-serif" }}
            >
              🎉 Yeyy that wish will come true, ik cz I'm god! 🎉
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
