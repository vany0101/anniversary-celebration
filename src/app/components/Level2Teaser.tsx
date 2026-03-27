import React, { useEffect, useState } from "react";
import { StaircaseIcon, GirlSprite, BoySprite } from "./PixelSprite";

function PixelPortal() {
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setFrame((f) => (f + 1) % 4), 400);
    return () => clearInterval(interval);
  }, []);

  const colors = ["#1D4ED8", "#3B82F6", "#60A5FA", "#93C5FD"];

  return (
    <div className="relative flex items-center justify-center">
      {/* Outer portal ring */}
      {[0, 1, 2, 3].map((ring) => (
        <div
          key={ring}
          className="absolute border-4 border-white"
          style={{
            width: 160 + ring * 24,
            height: 160 + ring * 24,
            backgroundColor: "transparent",
            borderColor: ring === frame ? "#FBBF24" : "#FFFFFF",
            opacity: ring === frame ? 1 : 0.3,
            transition: "border-color 0.2s, opacity 0.2s",
          }}
        />
      ))}

      {/* Center portal */}
      <div
        className="border-4 border-white flex items-center justify-center relative overflow-hidden"
        style={{
          width: 144,
          height: 144,
          backgroundColor: colors[frame],
          transition: "background-color 0.2s",
        }}
      >
        {/* Pixel grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "8px 8px",
          }}
        />
        {/* Staircase */}
        <div className="relative z-10">
          <StaircaseIcon pixelSize={7} />
        </div>
        {/* Center glow */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle, ${colors[(frame + 2) % 4]}80 0%, transparent 70%)`,
          }}
        />
      </div>

      {/* Corner decorations */}
      {[
        { top: -8, left: -8 },
        { top: -8, right: -8 },
        { bottom: -8, left: -8 },
        { bottom: -8, right: -8 },
      ].map((pos, i) => (
        <div
          key={i}
          className="absolute border-4 border-white"
          style={{
            width: 24,
            height: 24,
            backgroundColor: "#FBBF24",
            ...pos,
            zIndex: 10,
          }}
        />
      ))}
    </div>
  );
}

export function Level2Teaser() {
  const [blink, setBlink] = useState(true);

  // --- LOGIKA REAKSI TOMBOL ---
  const [continueText, setContinueText] = useState("▶ CONTINUE GAME");
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setBlink((b) => !b), 700);
    return () => clearInterval(interval);
  }, []);

  const handleContinueClick = () => {
    setContinueText("JOINED");
  };

  const handleQuitClick = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 300);
  };

  return (
    <section className="w-full pb-16">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="h-1 flex-1" style={{ backgroundColor: "#10B981" }} />
        <h2
          className="pixel-font text-center"
          style={{ color: "#10B981", fontSize: "clamp(9px, 2vw, 14px)" }}
        >
          STAGE 2 INCOMING...
        </h2>
        <div className="h-1 flex-1" style={{ backgroundColor: "#10B981" }} />
      </div>

      <div
        className="border-4 border-white relative overflow-hidden"
        style={{ backgroundColor: "#0F172A" }}
      >
        {/* Animated top bar */}
        <div className="flex overflow-hidden" style={{ backgroundColor: "#10B981" }}>
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="h-2 flex-shrink-0"
              style={{
                width: 24,
                backgroundColor: i % 2 === 0 ? "#10B981" : "#065F46",
              }}
            />
          ))}
        </div>

        <div
          className="p-8 md:p-12"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "8px 8px",
          }}
        >
          {/* Title */}
          <div className="text-center mb-10">
            <p
              className="pixel-font text-white mb-4"
              style={{ fontSize: "clamp(12px, 3vw, 24px)", lineHeight: 1.8 }}
            >
              ARE YOU READY FOR
            </p>
            <div
              className="inline-block border-4 border-white px-6 py-3 mb-4"
              style={{ backgroundColor: "#10B981" }}
            >
              <p
                className="pixel-font text-black"
                style={{ fontSize: "clamp(14px, 4vw, 32px)" }}
              >
                LEVEL 2?
              </p>
            </div>
            <p
              className="groove-font"
              style={{ color: "#94A3B8", fontSize: 14, lineHeight: 1.8 }}
            >
              New stages. New bosses. Same team. Infinite lives.
            </p>
          </div>

          {/* Portal + Characters */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 mb-12">
            {/* P1 */}
            <div className="flex flex-col items-center gap-3">
              <div
                className="border-4 border-white p-4"
                style={{ backgroundColor: "#1E3A8A" }}
              >
                <GirlSprite pixelSize={8} />
              </div>
              <span className="pixel-font text-white" style={{ fontSize: 8 }}>
                P1
              </span>
              <div className="flex gap-1">
                <div className="w-3 h-3" style={{ backgroundColor: "#10B981" }} />
                <div className="w-3 h-3" style={{ backgroundColor: "#10B981" }} />
                <div className="w-3 h-3" style={{ backgroundColor: "#10B981" }} />
              </div>
            </div>

            {/* Portal */}
            <div className="flex flex-col items-center gap-4">
              <PixelPortal />
              <span
                className="pixel-font"
                style={{
                  color: "#FBBF24",
                  fontSize: 8,
                  opacity: blink ? 1 : 0,
                  transition: "opacity 0.15s",
                }}
              >
                ▲ ENTER ▲
              </span>
            </div>

            {/* P2 */}
            <div className="flex flex-col items-center gap-3">
              <div
                className="border-4 border-white p-4"
                style={{ backgroundColor: "#1E3A8A" }}
              >
                <BoySprite pixelSize={8} />
              </div>
              <span className="pixel-font text-white" style={{ fontSize: 8 }}>
                P2
              </span>
              <div className="flex gap-1">
                <div className="w-3 h-3" style={{ backgroundColor: "#10B981" }} />
                <div className="w-3 h-3" style={{ backgroundColor: "#10B981" }} />
                <div className="w-3 h-3" style={{ backgroundColor: "#10B981" }} />
              </div>
            </div>
          </div>

          {/* Preview stats for Level 2 */}
          <div
            className="border-4 border-white p-4 mb-8"
            style={{ backgroundColor: "#1E3A8A" }}
          >
            <p className="pixel-font text-white mb-3" style={{ fontSize: 8 }}>
              LEVEL 2 — PREVIEW UNLOCKED
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "New Bosses", value: "???", color: "#EF4444" },
                { label: "New Items", value: "+∞", color: "#A855F7" },
                { label: "HP Bonus", value: "+500", color: "#10B981" },
                { label: "XP Multiplier", value: "×2.0", color: "#FBBF24" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border-2 border-white p-3 text-center"
                  style={{ backgroundColor: "#0F172A" }}
                >
                  <p
                    className="groove-font mb-1"
                    style={{ color: "#64748B", fontSize: 10 }}
                  >
                    {stat.label}
                  </p>
                  <p
                    className="pixel-font"
                    style={{ color: stat.color, fontSize: 12 }}
                  >
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Buttons Area */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            
            {/* CONTINUE GAME */}
            <button
              onClick={handleContinueClick}
              className="border-4 border-white px-8 py-5 cursor-pointer relative overflow-hidden group w-full sm:w-auto"
              style={{
                backgroundColor: continueText === "JOINED" ? "#059669" : "#10B981",
                boxShadow: "4px 4px 0 #065F46",
              }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: "#059669" }} />
              <span
                className="pixel-font text-black relative z-10"
                style={{ fontSize: "clamp(8px, 2vw, 12px)" }}
              >
                {continueText}
              </span>
              <div className="absolute top-1 left-1 flex gap-0.5">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="w-1.5 h-1.5" style={{ backgroundColor: "rgba(0,0,0,0.4)" }} />
                ))}
              </div>
            </button>

            {/* QUIT GAME */}
            <button
              onClick={handleQuitClick}
              className={`border-4 border-white px-6 py-4 cursor-pointer relative overflow-hidden group w-full sm:w-auto transition-all ${isShaking ? 'animate-shake' : ''}`}
              style={{
                backgroundColor: "#374151",
                boxShadow: "4px 4px 0 #1F2937",
              }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: "#4B5563" }} />
              <span
                className="pixel-font relative z-10"
                style={{ color: "#9CA3AF", fontSize: "clamp(7px, 1.5vw, 10px)" }}
              >
                ✕ QUIT GAME
              </span>
            </button>
          </div>
        </div>

        {/* Animated bottom bar */}
        <div className="flex overflow-hidden" style={{ backgroundColor: "#10B981" }}>
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="h-2 flex-shrink-0"
              style={{
                width: 24,
                backgroundColor: i % 2 === 0 ? "#10B981" : "#065F46",
              }}
            />
          ))}
        </div>
      </div>

      {/* Copyright footer */}
      <div className="text-center mt-8 flex flex-col items-center gap-2">
        <div className="flex gap-2">
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              className="w-2 h-2"
              style={{
                backgroundColor: ["#1D4ED8", "#FBBF24", "#10B981", "#EF4444"][i % 4],
              }}
            />
          ))}
        </div>
        <p className="pixel-font" style={{ color: "#1E3A8A", fontSize: 6 }}>
          © 2024 COUPLE GAMES STUDIO — ALL RIGHTS RESERVED
        </p>
        <p className="pixel-font" style={{ color: "#1E3A8A", fontSize: 6 }}>
          P1 & P2 — SAVE DATA: 365 DAYS
        </p>
      </div>
    </section>
  );
}