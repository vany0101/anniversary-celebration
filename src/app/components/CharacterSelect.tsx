import React, { useEffect, useRef, useState } from "react";
import { GirlSprite, BoySprite } from "./PixelSprite";

interface StatBarProps {
  label: string;
  value: number;
  color: string;
  delay?: number;
}

function StatBar({ label, value, color, delay = 0 }: StatBarProps) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => setWidth(value), delay * 100);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, delay]);

  const stars = Math.round(value / 20);

  return (
    <div ref={ref} className="w-full">
      <div className="flex justify-between items-center mb-1">
        <span className="groove-font" style={{ color: "#94A3B8", fontSize: 11 }}>
          {label}
        </span>
        <span className="pixel-font" style={{ color: "#FBBF24", fontSize: 7 }}>
          {"★".repeat(stars)}{"☆".repeat(5 - stars)}
        </span>
      </div>
      <div
        className="w-full border-2 border-white relative overflow-hidden"
        style={{ height: 14, backgroundColor: "#0F172A" }}
      >
        <div
          className="h-full"
          style={{
            width: `${width}%`,
            backgroundColor: color,
            transition: `width 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)`,
            boxShadow: `inset -2px 0 0 rgba(0,0,0,0.3)`,
          }}
        />
      </div>
    </div>
  );
}

const p1Stats = [
  { label: "HP", value: 95, color: "#EF4444" },
  { label: "SABAR", value: 70, color: "#10B981" },
  { label: "CRITICAL CHAT", value: 90, color: "#A855F7" },
  { label: "NGANTUK", value: 85, color: "#60A5FA" },
  { label: "MAGER", value: 75, color: "#FBBF24" },
];

const p2Stats = [
  { label: "HP", value: 88, color: "#EF4444" },
  { label: "NYETIR", value: 95, color: "#10B981" },
  { label: "NEMENIN", value: 85, color: "#A855F7" },
  { label: "NGANTUK", value: 92, color: "#60A5FA" },
  { label: "NGOMEL", value: 55, color: "#FBBF24" },
];

interface PlayerCardProps {
  playerNum: "P1" | "P2";
  name: string;
  title: string;
  stats: typeof p1Stats;
  sprite: React.ReactNode;
  accentColor: string;
}

function PlayerCard({ playerNum, name, title, stats, sprite, accentColor }: PlayerCardProps) {
  const [animBlink, setAnimBlink] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setAnimBlink((b) => !b), 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="flex-1 border-4 border-white relative"
      style={{ backgroundColor: "#0F172A", minWidth: 0 }}
    >
      {/* Header */}
      <div
        className="border-b-4 border-white px-4 py-2 flex justify-between items-center"
        style={{ backgroundColor: accentColor }}
      >
        <span className="pixel-font text-black" style={{ fontSize: 10 }}>
          {playerNum}
        </span>
        <span
          className="pixel-font text-black"
          style={{ fontSize: 7, opacity: animBlink ? 1 : 0.3 }}
        >
          SELECT
        </span>
      </div>

      <div className="p-5 flex flex-col gap-5">
        {/* Avatar area */}
        <div
          className="border-4 border-white flex flex-col items-center justify-end relative overflow-hidden"
          style={{
            backgroundColor: "#1E3A8A",
            height: 160,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "8px 8px",
          }}
        >
          {/* Name badge */}
          <div
            className="absolute top-2 left-2 border-2 border-white px-2 py-1"
            style={{ backgroundColor: "#0F172A" }}
          >
            <span className="pixel-font text-white" style={{ fontSize: 6 }}>
              {name}
            </span>
          </div>

          {/* Shadow under character */}
          <div
            className="absolute bottom-4 w-16 h-2 rounded-full"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          />

          {/* Character sprite */}
          <div
            className="relative z-10 mb-6"
            style={{
              animation: "characterBob 1s ease-in-out infinite",
            }}
          >
            {sprite}
          </div>
        </div>

        {/* Title */}
        <div className="text-center">
          <span
            className="pixel-font"
            style={{ color: accentColor, fontSize: 8 }}
          >
            CLASS:
          </span>{" "}
          <span className="groove-font text-white" style={{ fontSize: 13 }}>
            {title}
          </span>
        </div>

        {/* Stats */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-px flex-1" style={{ backgroundColor: "#FFFFFF" }} />
            <span className="pixel-font" style={{ color: "#FBBF24", fontSize: 7 }}>
              STATS
            </span>
            <div className="h-px flex-1" style={{ backgroundColor: "#FFFFFF" }} />
          </div>
          {stats.map((stat, i) => (
            <StatBar
              key={stat.label}
              label={stat.label}
              value={stat.value}
              color={stat.color}
              delay={i}
            />
          ))}
        </div>

       {/* Ready badge */}
          <a href="#boss-fights" style={{ textDecoration: 'none', cursor: 'pointer', display: 'block', margin: '-2px' }}>
      <div className="border-2 border-white text-center py-2" style={{ backgroundColor: 'rgb(16, 185, 129)' }}>
       <span className="pixel-font text-black" style={{ fontSize: '8px' }}>▶ READY!</span>
      </div>
        </a>
      </div>
    </div>
  );
}

export function CharacterSelect() {
  return (
    <section id="character-select" className="w-full">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="h-1 flex-1" style={{ backgroundColor: "#FBBF24" }} />
        <h2
          className="pixel-font text-center text-white"
          style={{ fontSize: "clamp(9px, 2vw, 14px)" }}
        >
          CHARACTER SELECT
        </h2>
        <div className="h-1 flex-1" style={{ backgroundColor: "#FBBF24" }} />
      </div>

      <div
        className="border-4 border-white p-4"
        style={{ backgroundColor: "#1E3A8A" }}
      >
        <div className="flex gap-4 flex-col md:flex-row">
          <PlayerCard
            playerNum="P1"
            name="[VANY]"
            title="The Patient Advisor"
            stats={p1Stats}
            sprite={<GirlSprite pixelSize={7} />}
            accentColor="#EC4899"
          />

          {/* VS divider */}
          <div className="flex md:flex-col items-center justify-center gap-3 px-2 py-4 md:py-0">
            <div className="flex-1 md:h-px md:w-px h-px w-full" style={{ backgroundColor: "#FBBF24" }} />
            <div
              className="border-4 border-white px-4 py-3"
              style={{ backgroundColor: "#EF4444" }}
            >
              <span className="pixel-font text-white" style={{ fontSize: 12 }}>
                VS
              </span>
            </div>
            <div className="flex-1 md:h-px md:w-px h-px w-full" style={{ backgroundColor: "#FBBF24" }} />
          </div>

          <PlayerCard
            playerNum="P2"
            name="[MICHAEL OWEN]"
            title="The Loyal Driver"
            stats={p2Stats}
            sprite={<BoySprite pixelSize={7} />}
            accentColor="#60A5FA"
          />
        </div>

        {/* Bottom status bar */}
        <div
          className="mt-4 border-t-4 border-white pt-4 flex flex-wrap justify-between items-center gap-3"
        >
          <span className="groove-font text-white" style={{ fontSize: 12 }}>
            ◀ TEAM MODE ACTIVATED ▶
          </span>
          <div className="flex gap-2">
            {["SYNC", "LOYALTY", "LOVE"].map((tag) => (
              <span
                key={tag}
                className="pixel-font px-2 py-1 border-2 border-white"
                style={{ backgroundColor: "#10B981", color: "#000", fontSize: 7 }}
              >
                +{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
