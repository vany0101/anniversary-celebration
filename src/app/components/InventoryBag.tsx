import React, { useEffect, useRef, useState } from "react";
import {
  CoffeeIcon,
  HeadphoneIcon,
  HeartIcon,
  FoodIcon,
  TicketIcon,
  ControllerIcon,
} from "./PixelSprite";

interface InventoryItem {
  id: number;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  bonus: string;
  rarity: "COMMON" | "RARE" | "EPIC" | "LEGENDARY";
  rarityColor: string;
  bgColor: string;
  count: number;
}

const items: InventoryItem[] = [
  {
    id: 1,
    icon: <CoffeeIcon pixelSize={6} />,
    title: "Shared Addiction",
    subtitle: "Same Caffeine Taste",
    bonus: "+100 HP",
    rarity: "RARE",
    rarityColor: "#60A5FA",
    bgColor: "#78350F",
    count: 99,
  },
  {
    id: 2,
    icon: <HeadphoneIcon pixelSize={6} />,
    title: "Aux Cord Unlocked",
    subtitle: "Playlist Synced",
    bonus: "+80 Vibe",
    rarity: "EPIC",
    rarityColor: "#A855F7",
    bgColor: "#312E81",
    count: 1,
  },
  {
    id: 3,
    icon: <HeartIcon pixelSize={6} />,
    title: "1 Year Bond",
    subtitle: "Anniversary Buff",
    bonus: "+999 Love",
    rarity: "LEGENDARY",
    rarityColor: "#FBBF24",
    bgColor: "#7F1D1D",
    count: 1,
  },
  {
    id: 4,
    icon: <FoodIcon pixelSize={6} />,
    title: "Makan Bareng Combo",
    subtitle: "Shared Every Meal",
    bonus: "+50 Fullness",
    rarity: "COMMON",
    rarityColor: "#94A3B8",
    bgColor: "#14532D",
    count: 365,
  },
  {
    id: 5,
    icon: <TicketIcon pixelSize={6} />,
    title: "Movie Date Pass",
    subtitle: "Cinema Unlocked",
    bonus: "+120 Memory",
    rarity: "RARE",
    rarityColor: "#60A5FA",
    bgColor: "#1E3A5F",
    count: 12,
  },
  {
    id: 6,
    icon: <ControllerIcon pixelSize={6} />,
    title: "Gaming Session",
    subtitle: "Co-op Mode Activated",
    bonus: "+200 Fun",
    rarity: "EPIC",
    rarityColor: "#A855F7",
    bgColor: "#1C1917",
    count: 47,
  },
];

function ItemCard({ item }: { item: InventoryItem }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), item.id * 80);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [item.id]);

  return (
    <div
      ref={ref}
      className="border-4 border-white flex flex-col cursor-pointer relative overflow-hidden"
      style={{
        backgroundColor: "#0F172A",
        transform: visible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.95)",
        opacity: visible ? 1 : 0,
        transition: "transform 0.4s ease, opacity 0.4s ease",
        aspectRatio: "1",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Rarity bar */}
      <div
        className="h-2 w-full"
        style={{ backgroundColor: item.rarityColor }}
      />

      {/* Content */}
      <div
        className="flex flex-col items-center justify-center gap-2 p-3 flex-1 relative"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "8px 8px",
        }}
      >
        {/* Item count badge */}
        <div
          className="absolute top-2 right-2 border-2 border-white px-1"
          style={{ backgroundColor: "#1E3A8A" }}
        >
          <span className="pixel-font text-white" style={{ fontSize: 5 }}>
            x{item.count}
          </span>
        </div>

        {/* Rarity label */}
        <span
          className="pixel-font absolute top-2 left-2"
          style={{ color: item.rarityColor, fontSize: 5 }}
        >
          {item.rarity}
        </span>

        {/* Icon */}
        <div
          className="mt-4"
          style={{
            filter: hovered
              ? `drop-shadow(0 0 8px ${item.rarityColor})`
              : "none",
            transform: hovered ? "scale(1.1)" : "scale(1)",
            transition: "filter 0.3s, transform 0.3s",
          }}
        >
          {item.icon}
        </div>

        {/* Text */}
        <div className="text-center mt-1">
          <p
            className="pixel-font text-white"
            style={{ fontSize: "clamp(6px, 1.2vw, 8px)", lineHeight: 1.8 }}
          >
            {item.title}
          </p>
          <p
            className="groove-font"
            style={{ color: "#64748B", fontSize: "clamp(9px, 1.5vw, 11px)" }}
          >
            {item.subtitle}
          </p>
        </div>

        {/* Bonus chip */}
        <div
          className="border-2 border-white px-2 py-0.5 mt-auto"
          style={{ backgroundColor: item.bgColor }}
        >
          <span
            className="pixel-font"
            style={{ color: item.rarityColor, fontSize: 6 }}
          >
            {item.bonus}
          </span>
        </div>
      </div>

      {/* Hover glow overlay */}
      {hovered && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: `inset 0 0 20px ${item.rarityColor}30`,
          }}
        />
      )}
    </div>
  );
}

export function InventoryBag() {
  return (
    <section className="w-full">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="h-1 flex-1" style={{ backgroundColor: "#A855F7" }} />
        <h2
          className="pixel-font text-center text-white"
          style={{ fontSize: "clamp(9px, 2vw, 14px)" }}
        >
          ★ ITEM INVENTORY ★
        </h2>
        <div className="h-1 flex-1" style={{ backgroundColor: "#A855F7" }} />
      </div>

      <div
        className="border-4 border-white p-4"
        style={{ backgroundColor: "#1E3A8A" }}
      >
        {/* Inventory header bar */}
        <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
          <span className="groove-font text-white" style={{ fontSize: 12 }}>
            BAG — SLOT 6/6 FILLED
          </span>
          <div className="flex gap-2">
            {["COMMON", "RARE", "EPIC", "LEGENDARY"].map((r, i) => {
              const colors = ["#94A3B8", "#60A5FA", "#A855F7", "#FBBF24"];
              return (
                <div
                  key={r}
                  className="flex items-center gap-1"
                >
                  <div className="w-2 h-2" style={{ backgroundColor: colors[i] }} />
                  <span className="groove-font" style={{ color: colors[i], fontSize: 9 }}>
                    {r}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div
          className="grid gap-3"
          style={{ gridTemplateColumns: "repeat(3, 1fr)" }}
        >
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>

        {/* Footer */}
        <div
          className="mt-4 border-t-4 border-white pt-4 flex flex-wrap justify-between items-center gap-3"
        >
          <span className="groove-font text-white" style={{ fontSize: 12 }}>
            TOTAL ITEMS: 525 units
          </span>
          <span
            className="pixel-font border-2 border-white px-3 py-1"
            style={{ color: "#A855F7", fontSize: 7, backgroundColor: "#0F172A" }}
          >
            BAG FULL — UPGRADE?
          </span>
        </div>
      </div>
    </section>
  );
}
