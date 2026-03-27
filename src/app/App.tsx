import React from "react";
import "../styles/fonts.css";
import { HeroSection } from "./components/HeroSection";
import { CharacterSelect } from "./components/CharacterSelect";
import { BossFights } from "./components/BossFights";
import { InventoryBag } from "./components/InventoryBag";
import { Achievements } from "./components/Achievements";
import { Level2Teaser } from "./components/Level2Teaser";

const GLOBAL_STYLES = `
  /* ── FONTS ── */
  .pixel-font {
    font-family: 'Press Start 2P', monospace;
  }
  .groove-font {
    font-family: 'Space Grotesk', sans-serif;
  }

  /* ── CRT SCANLINES ── */
  .crt-overlay {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9999;
    background: repeating-linear-gradient(
      to bottom,
      transparent,
      transparent 3px,
      rgba(0, 0, 0, 0.08) 3px,
      rgba(0, 0, 0, 0.08) 4px
    );
  }

  /* CRT vignette */
  .crt-vignette {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9998;
    background: radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.4) 100%);
  }

  /* ── PIXEL GRID ── */
  .pixel-grid-dark {
    background-image:
      linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px);
    background-size: 8px 8px;
  }

  /* ── ANIMATIONS ── */
  @keyframes floatUpDown {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }

  /* EFEK GETAR BARU */
  @keyframes shake {
    0% { transform: translateX(0); }
    25% { transform: translateX(-4px); }
    50% { transform: translateX(4px); }
    75% { transform: translateX(-4px); }
    100% { transform: translateX(0); }
  }

  .animate-shake {
    animation: shake 0.2s ease-in-out infinite;
    border-color: #EF4444 !important; /* Berubah merah saat getar */
  }

  @keyframes characterBob {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-4px); }
  }

  @keyframes bossFloat {
    0%, 100% { transform: translateY(0) rotate(-1deg); }
    50% { transform: translateY(-6px) rotate(1deg); }
  }

  @keyframes pulseBorder {
    0%, 100% {
      box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.6), 4px 4px 0 #B45309;
    }
    50% {
      box-shadow: 0 0 0 8px rgba(251, 191, 36, 0), 4px 4px 0 #B45309;
    }
  }

  @keyframes stripeSlide {
    from { background-position-x: 0; }
    to { background-position-x: 16px; }
  }

  @keyframes marqueeScroll {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  /* ── SCROLLBAR ── */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  ::-webkit-scrollbar-track {
    background: #0F172A;
    border: 2px solid #FFFFFF;
  }
  ::-webkit-scrollbar-thumb {
    background: #FBBF24;
    border: 1px solid #FFFFFF;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: #F59E0B;
  }

  /* ── SELECTION ── */
  ::selection {
    background: #FBBF24;
    color: #0A0A0A;
  }

  /* ── SECTION SEPARATOR ── */
  .pixel-divider {
    height: 4px;
    width: 100%;
    background: repeating-linear-gradient(
      90deg,
      #FBBF24 0px, #FBBF24 8px,
      #1D4ED8 8px, #1D4ED8 16px
    );
  }
`;

function MarqueeBanner() {
  const text = "★ HAPPY 1ST ANNIVERSARY ★ LEVEL 1 COMPLETE ★ P1 & P2 ★ 365 DAYS SURVIVED ★ XP MAX ★ TEAM MODE ★ ";
  return (
    <div
      className="overflow-hidden border-b-4 border-white py-2 relative"
      style={{ backgroundColor: "#FBBF24" }}
    >
      <div
        style={{
          display: "flex",
          width: "max-content",
          animation: "marqueeScroll 20s linear infinite",
        }}
      >
        <span className="pixel-font text-black whitespace-nowrap px-4" style={{ fontSize: 8 }}>
          {text}{text}
        </span>
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <div
      className="border-b-4 border-white px-6 py-3 flex justify-between items-center flex-wrap gap-2 sticky top-0 z-50"
      style={{ backgroundColor: "#0F172A" }}
    >
      <span className="pixel-font text-white" style={{ fontSize: "clamp(6px, 1.5vw, 9px)" }}>
        COUPLE GAMES STUDIO
      </span>
      <div className="flex items-center gap-4">
        <span className="pixel-font" style={{ color: "#FBBF24", fontSize: "clamp(6px, 1.5vw, 9px)" }}>
          HI-SCORE: 365
        </span>
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#EF4444" }} />
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#FBBF24" }} />
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#10B981" }} />
        </div>
        <span className="pixel-font" style={{ color: "#10B981", fontSize: "clamp(6px, 1.5vw, 9px)" }}>
          ♥ ♥ ♥
        </span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div
      className="min-h-screen relative"
      style={{
        backgroundColor: "#1D4ED8",
        backgroundImage:
          "radial-gradient(circle at 20% 80%, rgba(16,185,129,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(251,191,36,0.06) 0%, transparent 50%)",
      }}
    >
      <style>{GLOBAL_STYLES}</style>

      {/* CRT effects */}
      <div className="crt-overlay" />
      <div className="crt-vignette" />

      {/* Top nav bar */}
      <TopBar />

      {/* Marquee */}
      <MarqueeBanner />

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Hero */}
        <HeroSection />

        {/* Pixel divider */}
        <div className="pixel-divider mb-[80px]" />

        {/* Character Select */}
        <div className="mb-[120px]">
          <CharacterSelect />
        </div>

        {/* Pixel divider */}
        <div className="pixel-divider mb-[80px]" />

        {/* Boss Fights */}
        <div id="boss-fights" className="mb-[120px]">
          <BossFights />
        </div>

        {/* Pixel divider */}
        <div className="pixel-divider mb-[80px]" />

        {/* Inventory */}
        <div className="mb-[120px]">
          <InventoryBag />
        </div>

        {/* Pixel divider */}
        <div className="pixel-divider mb-[80px]" />

        {/* Achievements */}
        <div className="mb-[120px]">
          <Achievements />
        </div>

        {/* Pixel divider */}
        <div className="pixel-divider mb-[80px]" />

        {/* Level 2 Teaser / Footer */}
        <Level2Teaser />
      </main>
    </div>
  );
}
