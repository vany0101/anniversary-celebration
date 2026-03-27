import React, { useEffect, useState } from "react";
import { CoinIcon, StarIcon } from "./PixelSprite";

const floatingCoins = [
  { id: 1, x: 5, y: 15, delay: 0 },
  { id: 2, x: 90, y: 25, delay: 0.6 },
  { id: 3, x: 15, y: 70, delay: 1.2 },
  { id: 4, x: 85, y: 60, delay: 0.3 },
  { id: 5, x: 50, y: 8, delay: 0.9 },
  { id: 6, x: 30, y: 85, delay: 1.5 },
  { id: 7, x: 72, y: 80, delay: 0.7 },
  { id: 8, x: 8, y: 45, delay: 2.0 },
  { id: 9, x: 93, y: 90, delay: 1.1 },
];

const floatingStars = [
  { id: 1, x: 20, y: 30, delay: 0.4 },
  { id: 2, x: 78, y: 15, delay: 1.0 },
  { id: 3, x: 60, y: 75, delay: 0.2 },
  { id: 4, x: 40, y: 55, delay: 1.8 },
  { id: 5, x: 95, y: 45, delay: 0.8 },
];

export function HeroSection() {
  const [filled, setFilled] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setFilled((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setShowButton(true), 300);
            return 100;
          }
          return prev + 2;
        });
      }, 30);
      return () => clearInterval(interval);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const blinkInterval = setInterval(() => setBlink((b) => !b), 600);
    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-16">
      {/* Floating decorations */}
      {floatingCoins.map((c) => (
        <div
          key={c.id}
          className="absolute pointer-events-none"
          style={{
            left: `${c.x}%`,
            top: `${c.y}%`,
            animation: `floatUpDown 3s ease-in-out infinite`,
            animationDelay: `${c.delay}s`,
          }}
        >
          <CoinIcon pixelSize={3} />
        </div>
      ))}
      {floatingStars.map((s) => (
        <div
          key={s.id}
          className="absolute pointer-events-none"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            animation: `floatUpDown 4s ease-in-out infinite`,
            animationDelay: `${s.delay}s`,
            opacity: 0.7,
          }}
        >
          <StarIcon pixelSize={3} />
        </div>
      ))}

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-3xl px-4">
        {/* INSERT COIN hint */}
        <p
          className="pixel-font text-[8px] tracking-widest"
          style={{
            color: "#FBBF24",
            opacity: blink ? 1 : 0,
            transition: "opacity 0.1s",
          }}
        >
          ★ INSERT COIN ★
        </p>

        {/* Game Title */}
        <div
          className="border-4 border-white p-6 md:p-10 w-full text-center"
          style={{ backgroundColor: "#0F172A" }}
        >
          {/* Top decoration bar */}
          <div className="flex gap-2 mb-6 justify-center">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="w-3 h-3"
                style={{ backgroundColor: i % 2 === 0 ? "#FBBF24" : "#EF4444" }}
              />
            ))}
          </div>

          <div
            className="pixel-font text-white mb-2"
            style={{ fontSize: "clamp(10px, 2.5vw, 18px)", lineHeight: 1.8 }}
          >
            PLAYER 1 & PLAYER 2
          </div>
          <div
            className="pixel-font mb-6"
            style={{
              fontSize: "clamp(8px, 2vw, 14px)",
              lineHeight: 2,
              color: "#FBBF24",
            }}
          >
            LEVEL 1 COMPLETED!
          </div>

          {/* Pixel heart divider */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-1 flex-1" style={{ backgroundColor: "#FBBF24" }} />
            <span style={{ color: "#EF4444", fontSize: 20 }}>♥</span>
            <div className="h-1 flex-1" style={{ backgroundColor: "#FBBF24" }} />
          </div>

          <p
            className="groove-font mb-2"
            style={{ color: "#94A3B8", fontSize: 12 }}
          >
            STAGE CLEAR — 365 DAYS SURVIVED
          </p>

          {/* Bottom decoration bar */}
          <div className="flex gap-2 mt-6 justify-center">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="w-3 h-3"
                style={{ backgroundColor: i % 2 === 0 ? "#10B981" : "#3B82F6" }}
              />
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full">
          <div className="flex justify-between items-center mb-2">
            <span className="pixel-font text-white" style={{ fontSize: 8 }}>
              LOADING...
            </span>
            <span className="pixel-font" style={{ color: "#10B981", fontSize: 8 }}>
              {filled}%
            </span>
          </div>
          <div
            className="w-full border-4 border-white relative overflow-hidden"
            style={{ height: 28, backgroundColor: "#0F172A" }}
          >
            {/* Pixel grid on track */}
            <div className="absolute inset-0 pixel-grid-dark" />
            {/* Fill */}
            <div
              className="h-full relative z-10 transition-all"
              style={{
                width: `${filled}%`,
                backgroundColor: "#10B981",
                transition: "width 0.05s linear",
                boxShadow: "inset -4px 0 0 #065F46",
              }}
            >
              {/* Animated stripe */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                  animation: "stripeSlide 0.5s linear infinite",
                }}
              />
            </div>
          </div>
          <div className="flex gap-1 mt-1">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="flex-1 h-1"
                style={{ backgroundColor: i < filled / 5 ? "#FBBF24" : "#1E3A8A" }}
              />
            ))}
          </div>
        </div>

        {/* PRESS START Button */}
        {showButton ? (
          <button
            className="pixel-font border-4 border-white px-8 py-4 cursor-pointer relative overflow-hidden group"
            style={{
              backgroundColor: "#FBBF24",
              color: "#0A0A0A",
              fontSize: "clamp(8px, 2vw, 14px)",
              animation: "pulseBorder 1s ease-in-out infinite",
            }}
            onClick={() => {
              document
                .getElementById("character-select")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span className="relative z-10">▶ PRESS START ◀</span>
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ backgroundColor: "#F59E0B" }}
            />
          </button>
        ) : (
          <div
            className="pixel-font border-4 border-white px-8 py-4"
            style={{
              backgroundColor: "#1E3A8A",
              color: "#4B5563",
              fontSize: "clamp(8px, 2vw, 14px)",
            }}
          >
            ▶ PRESS START ◀
          </div>
        )}

        {/* Score display */}
        <div
          className="flex gap-8 border-4 border-white px-6 py-3"
          style={{ backgroundColor: "#0F172A" }}
        >
          <div className="text-center">
            <p className="pixel-font" style={{ color: "#94A3B8", fontSize: 7 }}>
              HI-SCORE
            </p>
            <p className="pixel-font" style={{ color: "#FBBF24", fontSize: 10 }}>
              365 DAYS
            </p>
          </div>
          <div className="w-px" style={{ backgroundColor: "#FFFFFF" }} />
          <div className="text-center">
            <p className="pixel-font" style={{ color: "#94A3B8", fontSize: 7 }}>
              LIVES
            </p>
            <p className="pixel-font" style={{ color: "#EF4444", fontSize: 10 }}>
              ♥♥♥
            </p>
          </div>
          <div className="w-px" style={{ backgroundColor: "#FFFFFF" }} />
          <div className="text-center">
            <p className="pixel-font" style={{ color: "#94A3B8", fontSize: 7 }}>
              LEVEL
            </p>
            <p className="pixel-font" style={{ color: "#10B981", fontSize: 10 }}>
              01
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
