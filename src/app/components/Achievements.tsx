import React, { useEffect, useRef, useState } from "react";
import { TrophyIcon } from "./PixelSprite";

interface Achievement {
  id: number;
  title: string;
  description: string;
  date: string;
  points: number;
  rarity: "GOLD" | "SILVER" | "PLATINUM" | "DIAMOND";
  rarityColor: string;
  rarityBg: string;
  unlocked: boolean;
  icon: string;
}

const achievements: Achievement[] = [
  {
    id: 1,
    title: "FIRST 100 DAYS",
    description: "Survived 100 consecutive days together without rage-quitting",
    date: "Day 100",
    points: 500,
    rarity: "GOLD",
    rarityColor: "#FBBF24",
    rarityBg: "#78350F",
    unlocked: true,
    icon: "🏆",
  },
  {
    id: 2,
    title: "FIRST FIGHT, FIRST MAKE UP",
    description: "Completed the mandatory tutorial boss. Relationship HP restored to full",
    date: "Day 34",
    points: 300,
    rarity: "SILVER",
    rarityColor: "#94A3B8",
    rarityBg: "#1E293B",
    unlocked: true,
    icon: "🤝",
  },
  {
    id: 3,
    title: "INSIDER JOKES MASTER",
    description: "Unlocked a private library of 50+ references only you two understand",
    date: "Day 60",
    points: 400,
    rarity: "GOLD",
    rarityColor: "#FBBF24",
    rarityBg: "#78350F",
    unlocked: true,
    icon: "😂",
  },
  {
    id: 4,
    title: "FAMILY INTRODUCTION COMPLETE",
    description: "Successfully passed the final boss: meeting the parents. No casualties",
    date: "Day 120",
    points: 800,
    rarity: "PLATINUM",
    rarityColor: "#E2E8F0",
    rarityBg: "#0F172A",
    unlocked: true,
    icon: "👨‍👩‍👧",
  },
  {
    id: 5,
    title: "365 DAYS LOGGED IN!",
    description: "One full year. Daily login streak: UNBROKEN. Achievement: LEGENDARY",
    date: "Day 365",
    points: 9999,
    rarity: "DIAMOND",
    rarityColor: "#60A5FA",
    rarityBg: "#1E3A5F",
    unlocked: true,
    icon: "💎",
  },
  {
    id: 6,
    title: "THE MIDNIGHT CALLER",
    description: "Called past midnight 30+ times. Sleep schedule: destroyed. Happiness: max",
    date: "Day 45",
    points: 250,
    rarity: "SILVER",
    rarityColor: "#94A3B8",
    rarityBg: "#1E293B",
    unlocked: true,
    icon: "🌙",
  },
  {
    id: 7,
    title: "FOOD COMPATIBILITY: S RANK",
    description: "Achieved perfect consensus on food 85% of the time. Incredible feat",
    date: "Day 200",
    points: 600,
    rarity: "GOLD",
    rarityColor: "#FBBF24",
    rarityBg: "#78350F",
    unlocked: true,
    icon: "🍜",
  },
];

function AchievementRow({ achievement, index }: { achievement: Achievement; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 100);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className="border-4 border-white cursor-pointer relative overflow-hidden"
      style={{
        backgroundColor: "#0F172A",
        transform: visible ? "translateX(0)" : "translateX(-30px)",
        opacity: visible ? 1 : 0,
        transition: "transform 0.5s ease, opacity 0.5s ease",
      }}
      onClick={() => setShowDetails((s) => !s)}
    >
      {/* Left accent stripe */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{ backgroundColor: achievement.rarityColor }}
      />

      <div className="flex items-center gap-4 p-4 pl-5">
        {/* Trophy icon */}
        <div
          className="border-4 border-white flex items-center justify-center flex-shrink-0"
          style={{
            width: 64,
            height: 64,
            backgroundColor: achievement.rarityBg,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "8px 8px",
          }}
        >
          <div className="flex flex-col items-center gap-0.5">
            <TrophyIcon pixelSize={3} />
            <span style={{ fontSize: 12 }}>{achievement.icon}</span>
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span
              className="pixel-font text-white"
              style={{ fontSize: "clamp(7px, 1.5vw, 10px)" }}
            >
              {achievement.title}
            </span>
            <span
              className="pixel-font px-1.5 py-0.5 border border-white"
              style={{
                color: achievement.rarityColor,
                backgroundColor: achievement.rarityBg,
                fontSize: 6,
              }}
            >
              {achievement.rarity}
            </span>
          </div>
          {showDetails && (
            <p
              className="groove-font"
              style={{
                color: "#94A3B8",
                fontSize: "clamp(10px, 1.5vw, 12px)",
                lineHeight: 1.6,
              }}
            >
              {achievement.description}
            </p>
          )}
        </div>

        {/* Right info */}
        <div className="flex flex-col items-end gap-1 flex-shrink-0">
          <span
            className="pixel-font"
            style={{ color: achievement.rarityColor, fontSize: 7 }}
          >
            +{achievement.points.toLocaleString()} pts
          </span>
          <span
            className="groove-font"
            style={{ color: "#4B5563", fontSize: 10 }}
          >
            {achievement.date}
          </span>
          <span
            className="pixel-font"
            style={{ color: "#10B981", fontSize: 6 }}
          >
            ✓ UNLOCKED
          </span>
        </div>
      </div>

      {/* Glow on hover */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 hover:opacity-100 transition-opacity"
        style={{
          boxShadow: `inset 0 0 20px ${achievement.rarityColor}20`,
        }}
      />
    </div>
  );
}

export function Achievements() {
  const totalPoints = achievements.reduce((a, b) => a + b.points, 0);

  return (
    <section className="w-full">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="h-1 flex-1" style={{ backgroundColor: "#FBBF24" }} />
        <h2
          className="pixel-font text-center"
          style={{ color: "#FBBF24", fontSize: "clamp(9px, 2vw, 14px)" }}
        >
          🏆 ACHIEVEMENTS UNLOCKED
        </h2>
        <div className="h-1 flex-1" style={{ backgroundColor: "#FBBF24" }} />
      </div>

      <div
        className="border-4 border-white p-4"
        style={{ backgroundColor: "#1E3A8A" }}
      >
        {/* Stats bar */}
        <div
          className="border-4 border-white p-4 mb-4 flex flex-wrap gap-6 justify-between"
          style={{ backgroundColor: "#0F172A" }}
        >
          <div>
            <p className="pixel-font" style={{ color: "#94A3B8", fontSize: 7 }}>
              ACHIEVEMENTS
            </p>
            <p className="pixel-font text-white" style={{ fontSize: 14 }}>
              {achievements.length}/{achievements.length}
            </p>
          </div>
          <div>
            <p className="pixel-font" style={{ color: "#94A3B8", fontSize: 7 }}>
              TOTAL POINTS
            </p>
            <p
              className="pixel-font"
              style={{ color: "#FBBF24", fontSize: 14 }}
            >
              {totalPoints.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="pixel-font" style={{ color: "#94A3B8", fontSize: 7 }}>
              COMPLETION
            </p>
            <p
              className="pixel-font"
              style={{ color: "#10B981", fontSize: 14 }}
            >
              100%
            </p>
          </div>
          <div>
            <p className="pixel-font" style={{ color: "#94A3B8", fontSize: 7 }}>
              RANK
            </p>
            <p
              className="pixel-font"
              style={{ color: "#60A5FA", fontSize: 14 }}
            >
              S+
            </p>
          </div>
        </div>

        <p
          className="groove-font mb-4"
          style={{ color: "#94A3B8", fontSize: 11 }}
        >
          ▶ CLICK ANY ROW TO READ MORE
        </p>

        {/* Achievement list */}
        <div className="flex flex-col gap-3">
          {achievements.map((achievement, i) => (
            <AchievementRow
              key={achievement.id}
              achievement={achievement}
              index={i}
            />
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="mt-4 border-t-4 border-white pt-4 flex justify-between items-center flex-wrap gap-3"
        >
          <span className="groove-font text-white" style={{ fontSize: 12 }}>
            ALL ACHIEVEMENTS UNLOCKED — MAX RANK
          </span>
          <div
            className="pixel-font border-2 border-white px-3 py-1"
            style={{ color: "#FBBF24", fontSize: 7, backgroundColor: "#0F172A" }}
          >
            HALL OF FAME: ENTERED ★
          </div>
        </div>
      </div>
    </section>
  );
}
