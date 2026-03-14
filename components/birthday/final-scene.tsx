"use client";

import { useState, useEffect, useRef } from "react";
import { Confetti } from "./confetti";

interface FinalSceneProps {
  onRestart: () => void;
}

export function FinalScene({ onRestart }: FinalSceneProps) {
  const [showElements, setShowElements] = useState(false);
  const [balloons, setBalloons] = useState<
    { id: number; left: number; color: string; delay: number }[]
  >([]);
  const [fallingFlowers, setFallingFlowers] = useState<
    { id: number; left: number; delay: number; emoji: string }[]
  >([]);
  const [jumpingFrog, setJumpingFrog] = useState({ x: 50, y: 50 });
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setShowElements(true);

    // Generate balloons
    const newBalloons = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: 5 + Math.random() * 90,
      color: ["#FF6B6B", "#4ECDC4", "#FFE66D", "#AA96DA", "#F38181", "#6BCB77"][
        Math.floor(Math.random() * 6)
      ],
      delay: Math.random() * 3,
    }));
    setBalloons(newBalloons);

    // Generate falling flowers
    const flowers = ["🌸", "🌺", "🌻", "🌷", "🌼", "💮"];
    const newFlowers = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      emoji: flowers[Math.floor(Math.random() * flowers.length)],
    }));
    setFallingFlowers(newFlowers);

    // Frog jumping animation
    const jumpInterval = setInterval(() => {
      setJumpingFrog({
        x: 20 + Math.random() * 60,
        y: 30 + Math.random() * 40,
      });
    }, 1500);

    return () => {
      clearInterval(jumpInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center z-10 px-4 overflow-hidden">
      <Confetti />

      {/* Falling flowers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {fallingFlowers.map((flower) => (
          <div
            key={`flower-fall-${flower.id}`}
            className="absolute text-2xl md:text-3xl animate-fall"
            style={{
              left: `${flower.left}%`,
              top: "-40px",
              animationDelay: `${flower.delay}s`,
            }}
          >
            {flower.emoji}
          </div>
        ))}
      </div>

      {/* Floating balloons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {balloons.map((balloon) => (
          <div
            key={`balloon-${balloon.id}`}
            className="absolute animate-balloon-rise"
            style={{
              left: `${balloon.left}%`,
              bottom: "-60px",
              animationDelay: `${balloon.delay}s`,
            }}
          >
            <svg viewBox="0 0 40 60" className="w-8 h-12 md:w-12 md:h-16">
              <ellipse cx="20" cy="20" rx="18" ry="22" fill={balloon.color} />
              <ellipse
                cx="20"
                cy="20"
                rx="14"
                ry="18"
                fill={balloon.color}
                opacity="0.7"
              />
              <polygon points="20,42 17,48 23,48" fill={balloon.color} />
              <line
                x1="20"
                y1="48"
                x2="20"
                y2="60"
                stroke="#888"
                strokeWidth="1"
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Jumping frog */}
      <div
        className="absolute transition-all duration-700 ease-out"
        style={{
          left: `${jumpingFrog.x}%`,
          top: `${jumpingFrog.y}%`,
          transform: "translate(-50%, -50%)",
        }}
      >
        <span className="text-5xl md:text-6xl filter drop-shadow-lg animate-bounce">
          🐸
        </span>
      </div>

      {/* Main message */}
      <div
        className={`text-center z-20 transform transition-all duration-1000 ${
          showElements ? "opacity-100 scale-100" : "opacity-0 scale-50"
        }`}
      >
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#2E7D32] mb-4 text-balance"
          style={{
            fontFamily: "var(--font-baloo), sans-serif",
            textShadow:
              "2px 2px 4px rgba(0,0,0,0.1), 0 0 40px rgba(76, 175, 80, 0.3)",
          }}
        >
          HAPPY BIRTHDAY
          <br />
          THAVALEEEE! 🐸
        </h1>

        <div className="flex justify-center gap-4 text-4xl md:text-5xl mb-8 animate-pulse">
          <span>🎉</span>
          <span>🎂</span>
          <span>🎈</span>
          <span>🎁</span>
          <span>💚</span>
        </div>

        <p
          className="text-xl md:text-2xl text-[#388E3C] font-medium mb-8"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          i hope dummy enjoy your day! 🌟
        </p>

        <button
          onClick={onRestart}
          className="px-8 py-4 bg-[#4CAF50] hover:bg-[#388E3C] text-white text-lg md:text-xl font-bold rounded-full shadow-lg transform transition-all hover:scale-105 active:scale-95"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          🔄 Go Again? 🔄
        </button>
      </div>

      {/* Hidden audio element */}
      <audio ref={audioRef} loop>
        <source src="data:audio/mp3;base64," type="audio/mp3" />
      </audio>
    </div>
  );
}
