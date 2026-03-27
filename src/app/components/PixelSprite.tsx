import React from "react";

type PixelGrid = number[][];

interface SpriteProps {
  grid: PixelGrid;
  palette: string[];
  pixelSize?: number;
  className?: string;
}

function PixelSprite({ grid, palette, pixelSize = 6, className }: SpriteProps) {
  const h = grid.length;
  const w = h > 0 ? grid[0].length : 0;
  return (
    <svg
      width={w * pixelSize}
      height={h * pixelSize}
      className={className}
      style={{ imageRendering: "pixelated", display: "block" }}
    >
      {grid.flatMap((row, y) =>
        row.map((colorIdx, x) => {
          if (colorIdx === 0) return null;
          return (
            <rect
              key={`${x}-${y}`}
              x={x * pixelSize}
              y={y * pixelSize}
              width={pixelSize}
              height={pixelSize}
              fill={palette[colorIdx - 1]}
            />
          );
        })
      )}
    </svg>
  );
}

// ── GIRL CHARACTER ─────────────────────────────────────────────────────────────
const GIRL_GRID: PixelGrid = [
  [0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [1, 1, 2, 2, 2, 2, 2, 2, 1, 0],
  [1, 2, 2, 3, 2, 2, 3, 2, 2, 0],
  [1, 2, 2, 2, 2, 2, 2, 2, 2, 0],
  [1, 2, 7, 2, 2, 2, 2, 7, 2, 0],
  [0, 2, 2, 3, 3, 2, 3, 2, 0, 0],
  [0, 0, 4, 4, 4, 4, 4, 4, 0, 0],
  [0, 4, 4, 4, 4, 4, 4, 4, 4, 0],
  [0, 4, 4, 4, 4, 4, 4, 4, 4, 0],
  [0, 0, 4, 4, 4, 4, 4, 4, 0, 0],
  [0, 0, 5, 5, 0, 0, 5, 5, 0, 0],
  [0, 0, 5, 5, 0, 0, 5, 5, 0, 0],
  [0, 0, 5, 5, 0, 0, 5, 5, 0, 0],
  [0, 0, 6, 6, 0, 0, 6, 6, 0, 0],
  [0, 0, 6, 6, 0, 0, 6, 6, 0, 0],
];
const GIRL_PALETTE = [
  "#EC4899", // 1 pink hair
  "#FFD4A0", // 2 skin
  "#1A1A2E", // 3 dark
  "#A855F7", // 4 purple outfit
  "#60A5FA", // 5 blue pants
  "#0A0A0A", // 6 dark shoes
  "#FF8FAB", // 7 blush
];

// ── BOY CHARACTER ──────────────────────────────────────────────────────────────
const BOY_GRID: PixelGrid = [
  [0, 0, 0, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 1, 1, 2, 2, 2, 2, 2, 1, 0],
  [0, 1, 2, 2, 3, 2, 3, 2, 2, 0],
  [0, 1, 2, 2, 2, 2, 2, 2, 2, 0],
  [0, 0, 2, 2, 2, 2, 2, 2, 0, 0],
  [0, 0, 2, 3, 3, 3, 3, 2, 0, 0],
  [0, 0, 4, 4, 4, 4, 4, 4, 0, 0],
  [0, 4, 4, 4, 4, 4, 4, 4, 4, 0],
  [0, 4, 4, 4, 4, 4, 4, 4, 4, 0],
  [0, 0, 4, 4, 4, 4, 4, 4, 0, 0],
  [0, 0, 5, 5, 0, 0, 5, 5, 0, 0],
  [0, 0, 5, 5, 0, 0, 5, 5, 0, 0],
  [0, 0, 5, 5, 0, 0, 5, 5, 0, 0],
  [0, 0, 6, 6, 0, 0, 6, 6, 0, 0],
  [0, 0, 6, 6, 0, 0, 6, 6, 0, 0],
];
const BOY_PALETTE = [
  "#92400E", // 1 brown hair
  "#FFD4A0", // 2 skin
  "#1A1A2E", // 3 dark
  "#2563EB", // 4 blue shirt
  "#64748B", // 5 gray pants
  "#0A0A0A", // 6 dark shoes
];

// ── DRAGON BOSS ────────────────────────────────────────────────────────────────
const DRAGON_GRID: PixelGrid = [
  [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  [0, 0, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 1, 4, 1, 3, 1, 3, 1, 4, 1, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 1, 2, 4, 4, 4, 4, 4, 2, 1, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
  [0, 5, 1, 1, 1, 1, 1, 1, 5, 0, 0, 0],
  [5, 5, 1, 1, 1, 1, 1, 1, 5, 5, 0, 0],
  [0, 5, 1, 1, 1, 1, 1, 1, 5, 0, 0, 0],
  [0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 0],
  [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0],
];
const DRAGON_PALETTE = [
  "#EF4444", // 1 red body
  "#0A0A0A", // 2 dark
  "#FBBF24", // 3 yellow
  "#FFFFFF", // 4 white teeth/eyes
  "#F97316", // 5 orange wings
];

// ── SLIME BOSS ─────────────────────────────────────────────────────────────────
const SLIME_GRID: PixelGrid = [
  [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 1, 2, 1, 3, 1, 3, 1, 2, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 1, 1, 4, 4, 4, 4, 1, 1, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
  [0, 0, 1, 0, 0, 0, 0, 1, 0, 0],
];
const SLIME_PALETTE = [
  "#10B981", // 1 green body
  "#FFFFFF", // 2 white eyes
  "#0A0A0A", // 3 dark pupils
  "#FB7185", // 4 pink mouth
];

// ── GHOST BOSS ─────────────────────────────────────────────────────────────────
const GHOST_GRID: PixelGrid = [
  [0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [1, 2, 1, 3, 1, 3, 1, 1, 1, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [1, 1, 4, 4, 4, 4, 4, 1, 1, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [1, 0, 1, 0, 1, 1, 0, 1, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
];
const GHOST_PALETTE = [
  "#E2E8F0", // 1 white ghost
  "#93C5FD", // 2 blue shade
  "#0A0A0A", // 3 dark eyes
  "#7C3AED", // 4 purple mouth
];

// ── BAT BOSS ───────────────────────────────────────────────────────────────────
const BAT_GRID: PixelGrid = [
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
  [1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0],
  [1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [1, 1, 2, 3, 1, 1, 1, 3, 2, 1, 1, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 1, 1, 2, 2, 1, 0, 0, 0, 0],
  [0, 0, 0, 0, 1, 2, 2, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
];
const BAT_PALETTE = [
  "#7C3AED", // 1 purple body
  "#0A0A0A", // 2 dark fangs
  "#FBBF24", // 3 yellow eyes
];

// ── SKULL BOSS ─────────────────────────────────────────────────────────────────
const SKULL_GRID: PixelGrid = [
  [0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
  [1, 1, 2, 1, 1, 1, 2, 1, 1, 0],
  [1, 1, 2, 1, 1, 1, 2, 1, 1, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 1, 2, 1, 2, 1, 2, 1, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
];
const SKULL_PALETTE = [
  "#E2E8F0", // 1 white
  "#1A1A2E", // 2 dark holes
];

// ── ITEM ICONS (8×8) ───────────────────────────────────────────────────────────
const COFFEE_GRID: PixelGrid = [
  [0, 2, 0, 2, 0, 0, 0, 0],
  [0, 0, 2, 0, 0, 0, 0, 0],
  [0, 1, 1, 1, 1, 1, 0, 0],
  [0, 1, 3, 3, 3, 1, 4, 0],
  [0, 1, 3, 3, 3, 1, 4, 0],
  [0, 1, 3, 3, 3, 1, 0, 0],
  [0, 0, 1, 1, 1, 0, 0, 0],
  [0, 1, 1, 1, 1, 1, 0, 0],
];
const COFFEE_PALETTE = ["#92400E", "#94A3B8", "#C2410C", "#78350F"];

const HEADPHONE_GRID: PixelGrid = [
  [0, 1, 1, 1, 1, 1, 0, 0],
  [1, 1, 0, 0, 0, 1, 1, 0],
  [1, 0, 0, 0, 0, 0, 1, 0],
  [2, 2, 0, 0, 0, 2, 2, 0],
  [2, 2, 0, 0, 0, 2, 2, 0],
  [2, 2, 0, 0, 0, 2, 2, 0],
  [2, 2, 0, 0, 0, 2, 2, 0],
  [0, 2, 2, 0, 2, 2, 0, 0],
];
const HEADPHONE_PALETTE = ["#0A0A0A", "#A855F7"];

const HEART_GRID: PixelGrid = [
  [0, 1, 1, 0, 1, 1, 0, 0],
  [1, 1, 1, 1, 1, 1, 1, 0],
  [1, 2, 1, 1, 1, 2, 1, 0],
  [1, 1, 1, 1, 1, 1, 1, 0],
  [0, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 1, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
];
const HEART_PALETTE = ["#EF4444", "#FB7185"];

const FOOD_GRID: PixelGrid = [
  [0, 0, 2, 2, 2, 2, 0, 0],
  [0, 1, 2, 2, 2, 2, 1, 0],
  [1, 1, 3, 3, 3, 3, 1, 1],
  [1, 1, 3, 3, 3, 3, 1, 1],
  [0, 1, 1, 1, 1, 1, 1, 0],
  [0, 0, 1, 1, 1, 1, 0, 0],
  [0, 0, 1, 1, 1, 1, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
];
const FOOD_PALETTE = ["#0A0A0A", "#FBBF24", "#FFFFFF"];

const TICKET_GRID: PixelGrid = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 0],
  [0, 1, 2, 2, 2, 2, 1, 0],
  [0, 0, 1, 2, 2, 1, 1, 0],
  [0, 0, 1, 2, 2, 1, 1, 0],
  [0, 0, 0, 1, 1, 1, 0, 0],
  [0, 1, 1, 1, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
];
const TICKET_PALETTE = ["#FBBF24", "#1D4ED8"];

const CONTROLLER_GRID: PixelGrid = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 0],
  [1, 1, 2, 1, 1, 2, 1, 1],
  [1, 2, 2, 2, 1, 1, 1, 1],
  [1, 1, 2, 1, 1, 2, 2, 1],
  [0, 1, 1, 1, 1, 2, 1, 0],
  [0, 0, 1, 1, 1, 1, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
];
const CONTROLLER_PALETTE = ["#1A1A2E", "#94A3B8"];

// ── TROPHY ICON ────────────────────────────────────────────────────────────────
const TROPHY_GRID: PixelGrid = [
  [0, 3, 3, 3, 3, 3, 3, 0],
  [1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 2, 1, 1, 2, 1, 1],
  [1, 1, 2, 1, 1, 2, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 1, 1, 0],
  [0, 0, 1, 1, 1, 1, 0, 0],
  [0, 0, 3, 3, 3, 3, 0, 0],
  [0, 3, 3, 3, 3, 3, 3, 0],
  [3, 3, 3, 3, 3, 3, 3, 3],
];
const TROPHY_PALETTE = ["#FBBF24", "#0A0A0A", "#94A3B8"];

// ── STAIRCASE ──────────────────────────────────────────────────────────────────
const STAIRS_GRID: PixelGrid = [
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
  [0, 0, 0, 0, 0, 0, 1, 1, 0, 0],
  [0, 0, 0, 0, 0, 1, 1, 1, 0, 0],
  [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
  [0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
  [0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
  [0, 1, 1, 1, 0, 0, 0, 0, 0, 0],
  [1, 1, 0, 0, 0, 0, 0, 0, 0, 0],
  [1, 1, 0, 0, 0, 0, 0, 0, 0, 0],
];
const STAIRS_PALETTE = ["#FBBF24"];

// ── STAR ───────────────────────────────────────────────────────────────────────
const STAR_GRID: PixelGrid = [
  [0, 0, 0, 1, 0, 0, 0, 0],
  [0, 0, 0, 1, 0, 0, 0, 0],
  [1, 1, 1, 1, 1, 1, 1, 0],
  [0, 0, 1, 1, 1, 0, 0, 0],
  [0, 1, 0, 1, 0, 1, 0, 0],
  [1, 0, 0, 1, 0, 0, 1, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
];
const STAR_PALETTE = ["#FBBF24"];

// ── COIN ───────────────────────────────────────────────────────────────────────
const COIN_GRID: PixelGrid = [
  [0, 0, 1, 1, 1, 0, 0, 0],
  [0, 1, 1, 2, 1, 1, 0, 0],
  [1, 1, 2, 1, 2, 1, 1, 0],
  [1, 1, 1, 2, 1, 1, 1, 0],
  [1, 1, 2, 1, 2, 1, 1, 0],
  [0, 1, 1, 2, 1, 1, 0, 0],
  [0, 0, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
];
const COIN_PALETTE = ["#FBBF24", "#F59E0B"];

// ── EXPORTED SPRITE COMPONENTS ─────────────────────────────────────────────────
export function GirlSprite({ pixelSize = 6 }: { pixelSize?: number }) {
  return <PixelSprite grid={GIRL_GRID} palette={GIRL_PALETTE} pixelSize={pixelSize} />;
}
export function BoySprite({ pixelSize = 6 }: { pixelSize?: number }) {
  return <PixelSprite grid={BOY_GRID} palette={BOY_PALETTE} pixelSize={pixelSize} />;
}
export function DragonBoss({ pixelSize = 5 }: { pixelSize?: number }) {
  return <PixelSprite grid={DRAGON_GRID} palette={DRAGON_PALETTE} pixelSize={pixelSize} />;
}
export function SlimeBoss({ pixelSize = 5 }: { pixelSize?: number }) {
  return <PixelSprite grid={SLIME_GRID} palette={SLIME_PALETTE} pixelSize={pixelSize} />;
}
export function GhostBoss({ pixelSize = 5 }: { pixelSize?: number }) {
  return <PixelSprite grid={GHOST_GRID} palette={GHOST_PALETTE} pixelSize={pixelSize} />;
}
export function BatBoss({ pixelSize = 5 }: { pixelSize?: number }) {
  return <PixelSprite grid={BAT_GRID} palette={BAT_PALETTE} pixelSize={pixelSize} />;
}
export function SkullBoss({ pixelSize = 5 }: { pixelSize?: number }) {
  return <PixelSprite grid={SKULL_GRID} palette={SKULL_PALETTE} pixelSize={pixelSize} />;
}
export function CoffeeIcon({ pixelSize = 4 }: { pixelSize?: number }) {
  return <PixelSprite grid={COFFEE_GRID} palette={COFFEE_PALETTE} pixelSize={pixelSize} />;
}
export function HeadphoneIcon({ pixelSize = 4 }: { pixelSize?: number }) {
  return <PixelSprite grid={HEADPHONE_GRID} palette={HEADPHONE_PALETTE} pixelSize={pixelSize} />;
}
export function HeartIcon({ pixelSize = 4 }: { pixelSize?: number }) {
  return <PixelSprite grid={HEART_GRID} palette={HEART_PALETTE} pixelSize={pixelSize} />;
}
export function FoodIcon({ pixelSize = 4 }: { pixelSize?: number }) {
  return <PixelSprite grid={FOOD_GRID} palette={FOOD_PALETTE} pixelSize={pixelSize} />;
}
export function TicketIcon({ pixelSize = 4 }: { pixelSize?: number }) {
  return <PixelSprite grid={TICKET_GRID} palette={TICKET_PALETTE} pixelSize={pixelSize} />;
}
export function ControllerIcon({ pixelSize = 4 }: { pixelSize?: number }) {
  return <PixelSprite grid={CONTROLLER_GRID} palette={CONTROLLER_PALETTE} pixelSize={pixelSize} />;
}
export function TrophyIcon({ pixelSize = 4 }: { pixelSize?: number }) {
  return <PixelSprite grid={TROPHY_GRID} palette={TROPHY_PALETTE} pixelSize={pixelSize} />;
}
export function StaircaseIcon({ pixelSize = 8 }: { pixelSize?: number }) {
  return <PixelSprite grid={STAIRS_GRID} palette={STAIRS_PALETTE} pixelSize={pixelSize} />;
}
export function StarIcon({ pixelSize = 4 }: { pixelSize?: number }) {
  return <PixelSprite grid={STAR_GRID} palette={STAR_PALETTE} pixelSize={pixelSize} />;
}
export function CoinIcon({ pixelSize = 4 }: { pixelSize?: number }) {
  return <PixelSprite grid={COIN_GRID} palette={COIN_PALETTE} pixelSize={pixelSize} />;
}
