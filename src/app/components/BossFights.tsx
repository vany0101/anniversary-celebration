import React, { useRef } from "react";
import {
  DragonBoss,
  SlimeBoss,
  GhostBoss,
  BatBoss,
  SkullBoss,
} from "./PixelSprite";

interface BossCard {
  id: number;
  level: string;
  bossName: string;
  subtitle: string;
  difficulty: number;
  xp: number;
  status: "CLEARED" | "SURVIVED" | "EPIC WIN";
  statusColor: string;
  sprite: React.ReactNode;
  bossColor: string;
  weakness: string;
  reward: string;
}

const bosses: BossCard[] = [
  {
    id: 1,
    level: "STAGE 01",
    bossName: "Si Macet Senopati",
    subtitle: "The Rush Hour Titan",
    difficulty: 3,
    xp: 1200,
    status: "CLEARED",
    statusColor: "#10B981",
    sprite: <DragonBoss pixelSize={5} />,
    bossColor: "#EF4444",
    weakness: "Yang satu ngantukan, Yang satu nyetir",
    reward: "+200 Sabar EXP",
  },
  {
    id: 2,
    level: "STAGE 02",
    bossName: "Debat Makan Di Mana",
    subtitle: "The Indecision Hydra",
    difficulty: 4,
    xp: 1800,
    status: "SURVIVED",
    statusColor: "#FBBF24",
    sprite: <SlimeBoss pixelSize={5} />,
    bossColor: "#10B981",
    weakness: "Google Maps",
    reward: "+150 Hunger Control",
  },
  {
    id: 3,
    level: "STAGE 03",
    bossName: "The Long Chat Night",
    subtitle: "The Sleep Thief",
    difficulty: 2,
    xp: 950,
    status: "CLEARED",
    statusColor: "#10B981",
    sprite: <GhostBoss pixelSize={5} />,
    bossColor: "#7C3AED",
    weakness: "Doble Centang",
    reward: "+300 Intimacy EXP",
  },
  {
    id: 4,
    level: "STAGE 04",
    bossName: "Salah Paham Final",
    subtitle: "The 3AM Argument",
    difficulty: 5,
    xp: 3000,
    status: "EPIC WIN",
    statusColor: "#A855F7",
    sprite: <SkullBoss pixelSize={5} />,
    bossColor: "#F97316",
    weakness: "Ya Maap, namanya juga hidup",
    reward: "+500 Bond EXP ★",
  },
  {
    id: 5,
    level: "STAGE 05",
    bossName: "Hujan Deras",
    subtitle: "The Wet Rage Bat",
    difficulty: 3,
    xp: 1400,
    status: "CLEARED",
    statusColor: "#10B981",
    sprite: <BatBoss pixelSize={5} />,
    bossColor: "#3B82F6",
    weakness: "Kalau ga terabas ya nanti aja",
    reward: "+100 Trust EXP",
  },
];

function DifficultyStars({ value, max = 5 }: { value: number; max?: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <div
          key={i}
          className="w-3 h-3 border border-white"
          style={{ backgroundColor: i < value ? "#EF4444" : "#1E3A8A" }}
        />
      ))}
    </div>
  );
}

export function BossFights() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -280, behavior: "smooth" });
  };
  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 280, behavior: "smooth" });
  };

  return (
    <section className="w-full">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="h-1 flex-1" style={{ backgroundColor: "#EF4444" }} />
        <h2
          className="pixel-font text-center"
          style={{ color: "#EF4444", fontSize: "clamp(9px, 2vw, 14px)" }}
        >
          ⚔ BOSS FIGHTS CLEARED
        </h2>
        <div className="h-1 flex-1" style={{ backgroundColor: "#EF4444" }} />
      </div>

      <div
        className="border-4 border-white p-4"
        style={{ backgroundColor: "#1E3A8A" }}
      >
        <div className="flex justify-between items-center mb-4">
          <span className="groove-font text-white" style={{ fontSize: 12 }}>
            LEVEL SELECT — SCROLL ▶
          </span>
          <div className="flex gap-2">
            <button
              onClick={scrollLeft}
              className="border-2 border-white px-3 py-1 pixel-font text-white cursor-pointer hover:bg-white hover:text-black transition-colors"
              style={{ fontSize: 10, backgroundColor: "#0F172A" }}
            >
              ◀
            </button>
            <button
              onClick={scrollRight}
              className="border-2 border-white px-3 py-1 pixel-font text-white cursor-pointer hover:bg-white hover:text-black transition-colors"
              style={{ fontSize: 10, backgroundColor: "#0F172A" }}
            >
              ▶
            </button>
          </div>
        </div>

        {/* Scrollable cards */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-3"
          style={{ scrollbarWidth: "thin", scrollbarColor: "#FBBF24 #0F172A" }}
        >
          {bosses.map((boss) => (
            <div
              key={boss.id}
              className="flex-shrink-0 border-4 border-white flex flex-col"
              style={{
                width: 240,
                backgroundColor: "#0F172A",
              }}
            >
              {/* Level badge */}
              <div
                className="border-b-4 border-white px-3 py-2 flex justify-between items-center"
                style={{ backgroundColor: boss.bossColor }}
              >
                <span className="pixel-font text-white" style={{ fontSize: 7 }}>
                  {boss.level}
                </span>
                <span
                  className="pixel-font px-2 py-0.5 border border-white"
                  style={{
                    backgroundColor: boss.statusColor,
                    color: "#000",
                    fontSize: 6,
                  }}
                >
                  {boss.status}
                </span>
              </div>

              {/* Boss arena */}
              <div
                className="flex items-center justify-center relative"
                style={{
                  height: 120,
                  backgroundColor: "#1E3A8A",
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
                  backgroundSize: "8px 8px",
                }}
              >
                {/* HP bar at top */}
                <div className="absolute top-2 left-2 right-2">
                  <div className="flex justify-between mb-0.5">
                    <span className="pixel-font text-white" style={{ fontSize: 5 }}>
                      BOSS HP
                    </span>
                    <span className="pixel-font" style={{ color: "#10B981", fontSize: 5 }}>
                      0 / 9999
                    </span>
                  </div>
                  <div
                    className="w-full border border-white"
                    style={{ height: 6, backgroundColor: "#0F172A" }}
                  >
                    <div
                      className="h-full"
                      style={{ width: "0%", backgroundColor: "#EF4444" }}
                    />
                  </div>
                </div>

                {/* Boss sprite */}
                <div
                  style={{
                    animation: "bossFloat 2s ease-in-out infinite",
                    filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.5))",
                  }}
                >
                  {boss.sprite}
                </div>

                {/* X mark overlay - defeated */}
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ pointerEvents: "none" }}
                >
                  <span
                    className="pixel-font"
                    style={{
                      color: "#EF4444",
                      fontSize: 40,
                      opacity: 0.15,
                    }}
                  >
                    ✗
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-3 flex flex-col gap-2 flex-1">
                <div>
                  <p
                    className="pixel-font text-white"
                    style={{ fontSize: 8, lineHeight: 1.8 }}
                  >
                    {boss.bossName}
                  </p>
                  <p className="groove-font" style={{ color: "#94A3B8", fontSize: 10 }}>
                    {boss.subtitle}
                  </p>
                </div>

                {/* Difficulty */}
                <div className="flex items-center justify-between">
                  <span className="groove-font" style={{ color: "#94A3B8", fontSize: 10 }}>
                    DIFF:
                  </span>
                  <DifficultyStars value={boss.difficulty} />
                </div>

                {/* Weakness */}
                <div className="flex items-start justify-between gap-2">
                  <span className="groove-font" style={{ color: "#94A3B8", fontSize: 10 }}>
                    WEAK:
                  </span>
                  <span
                    className="groove-font text-right"
                    style={{ color: "#60A5FA", fontSize: 10 }}
                  >
                    {boss.weakness}
                  </span>
                </div>

                {/* Reward */}
                <div
                  className="border-t-2 border-white pt-2 mt-auto"
                >
                  <span
                    className="pixel-font"
                    style={{ color: "#FBBF24", fontSize: 7, lineHeight: 1.8 }}
                  >
                    ★ {boss.reward}
                  </span>
                  <div className="flex justify-between items-center mt-1">
                    <span className="groove-font" style={{ color: "#94A3B8", fontSize: 10 }}>
                      XP EARNED
                    </span>
                    <span
                      className="pixel-font"
                      style={{ color: "#10B981", fontSize: 8 }}
                    >
                      +{boss.xp.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Total XP */}
        <div
          className="mt-4 border-t-4 border-white pt-4 flex flex-wrap justify-between items-center gap-3"
        >
          <span className="groove-font text-white" style={{ fontSize: 12 }}>
            ALL STAGES CLEARED ✓
          </span>
          <span
            className="pixel-font border-2 border-white px-3 py-1"
            style={{ color: "#FBBF24", fontSize: 8, backgroundColor: "#0F172A" }}
          >
            TOTAL XP: +8,350
          </span>
        </div>
      </div>
    </section>
  );
}
