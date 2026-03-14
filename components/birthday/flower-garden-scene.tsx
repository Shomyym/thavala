"use client";

import { useState, useEffect } from "react";

interface FlowerGardenSceneProps {
  onNext: () => void;
}

const wishes = [
  {
    emoji: "🌸",
    text: "You are a dummy but its okay you hv me and im smart 🐸",
  },
  {
    emoji: "🌻",
    text: "You are weirdly charming sometimes and i hate to admit it",
  },
  {
    emoji: "🌺",
    text: "i like that you are very easy to talk to and I dont mind hours talking to you.",
  },
  { emoji: "🌷", text: "Thanks for listening to me yapping always " },
  { emoji: "🌼", text: "I am gonna bite you hehehehehhe" },
  { emoji: "💐", text: "You are still annoying tho blehhhh" },
];

export function FlowerGardenScene({ onNext }: FlowerGardenSceneProps) {
  const [grownFlowers, setGrownFlowers] = useState<number[]>([]);
  const [selectedFlower, setSelectedFlower] = useState<number | null>(null);
  const [clickedFlowers, setClickedFlowers] = useState<Set<number>>(new Set());

  useEffect(() => {
    // Grow flowers one by one
    wishes.forEach((_, index) => {
      setTimeout(() => {
        setGrownFlowers((prev) => [...prev, index]);
      }, index * 300);
    });
  }, []);

  const handleFlowerClick = (index: number) => {
    setSelectedFlower(index);
    setClickedFlowers((prev) => new Set([...prev, index]));
  };

  const allFlowersClicked = clickedFlowers.size >= wishes.length;

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center z-10 px-4">
      {/* Title */}
      <h2
        className="text-2xl md:text-4xl font-bold text-[#2E7D32] text-center mb-4"
        style={{ fontFamily: "var(--font-baloo), sans-serif" }}
      >
        🌸 Tap the flowers for my messages! 🌸
      </h2>

      {/* Flower garden */}
      <div className="relative w-full max-w-2xl h-64 md:h-80 mt-8">
        {/* Ground */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#8D6E63] to-[#A1887F] rounded-t-full" />
        <div className="absolute bottom-12 left-0 right-0 h-8 bg-gradient-to-t from-[#7CB342] to-[#9CCC65]" />

        {/* Flowers */}
        <div className="absolute bottom-16 left-0 right-0 flex justify-around items-end px-4">
          {wishes.map((wish, index) => (
            <button
              key={index}
              onClick={() => handleFlowerClick(index)}
              className={`flex flex-col items-center transform transition-all duration-500 hover:scale-110 ${
                grownFlowers.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-20"
              } ${clickedFlowers.has(index) ? "animate-pulse" : ""}`}
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {/* Stem */}
              <div className="w-1 h-16 md:h-24 bg-gradient-to-t from-[#4CAF50] to-[#8BC34A] rounded-full" />
              {/* Flower head */}
              <div className="text-4xl md:text-5xl -mt-2 filter drop-shadow-md hover:drop-shadow-xl transition-all">
                {wish.emoji}
              </div>
              {clickedFlowers.has(index) && (
                <span className="text-xl mt-1">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Wish popup */}
      {selectedFlower !== null && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50 bg-black/30"
          onClick={() => setSelectedFlower(null)}
        >
          <div
            className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 m-4 max-w-sm shadow-2xl animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-6xl text-center mb-4">
              {wishes[selectedFlower].emoji}
            </div>
            <p
              className="text-xl md:text-2xl text-[#2E7D32] text-center font-medium"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              {wishes[selectedFlower].text}
            </p>
            <button
              onClick={() => setSelectedFlower(null)}
              className="mt-6 w-full py-2 bg-[#4CAF50] text-white rounded-full font-semibold hover:bg-[#388E3C] transition-colors"
            >
              Close 💚
            </button>
          </div>
        </div>
      )}

      {/* Progress indicator */}
      <div className="mt-8 text-center">
        <p className="text-[#2E7D32] font-medium mb-4">
          {clickedFlowers.size} / {wishes.length} wishes discovered
        </p>

        {allFlowersClicked && (
          <button
            onClick={onNext}
            className="px-8 py-4 bg-[#E91E63] hover:bg-[#C2185B] text-white text-lg font-bold rounded-full shadow-lg transform transition-all hover:scale-105 active:scale-95 animate-bounce"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            {"Time for cake! 🎂"}
          </button>
        )}
      </div>
    </div>
  );
}
