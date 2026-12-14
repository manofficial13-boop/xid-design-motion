import React from "react";
import { Easing, interpolate } from "remotion";
import { smoothOut } from "../theme";
import { FONTS } from "../fonts";

/**
 * Reel 04 — Light Editorial palette & @ruangseduh.bdg locked 3-color brand tokens.
 * Warm off-white stock (#F4F4F2) + crisp matte white card surface (#FFFFFF) + restrained semantic accents.
 */
export const LIGHT_EDITORIAL = {
  canvas: "#F4F4F2",
  surface: "#FFFFFF",
  surfaceMuted: "#ECECE8",
  ink: "#141414",
  muted: "#6E6E73",
  dim: "#9A9AA0",
  border: "rgba(20, 20, 20, 0.10)",
  borderStrong: "rgba(20, 20, 20, 0.22)",
  gridLine: "rgba(20, 20, 20, 0.045)",
  gridCrosshair: "rgba(20, 20, 20, 0.14)",
  // Restrained diagnostic accents
  red: "#C94A4A",
  redTint: "rgba(201, 74, 74, 0.09)",
  redBorder: "rgba(201, 74, 74, 0.36)",
  green: "#2E7D5B",
  greenTint: "rgba(46, 125, 91, 0.09)",
  greenBorder: "rgba(46, 125, 91, 0.42)",
  // Locked 3-color brand system for RUANG SEDUH (@ruangseduh.bdg)
  brandEspresso: "#231F1D",
  brandCream: "#EFEAE2",
  brandRoast: "#B86B35",
  brandEspressoSoft: "#332D2A",
  brandCreamInk: "#231F1D",
  brandCreamMuted: "#4A423B",
} as const;

export const BRAND_SWATCHES = [
  { hex: LIGHT_EDITORIAL.brandEspresso, name: "ESPRESSO" },
  { hex: LIGHT_EDITORIAL.brandCream, name: "CREAM" },
  { hex: LIGHT_EDITORIAL.brandRoast, name: "ROAST" },
] as const;

/**
 * Ultra-subtle static SVG fractalNoise paper grain (opacity strictly capped <= 0.022).
 * Deterministic across frames — zero per-frame shimmer, H.264 friendly.
 */
export const LightPaperGrainOverlay: React.FC<{
  readonly noiseId?: string;
  readonly opacity?: number;
}> = ({ noiseId = "reel04-light-grain", opacity = 0.02 }) => {
  const safeOpacity = Math.max(0, Math.min(0.022, opacity));
  if (safeOpacity <= 0.001) return null;

  return (
    <svg
      width="100%"
      height="100%"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity: safeOpacity,
        zIndex: 40,
      }}
    >
      <defs>
        <filter id={noiseId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.80"
            numOctaves={3}
            seed={17}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
      <rect width="100%" height="100%" filter={`url(#${noiseId})`} />
    </svg>
  );
};

/**
 * Ultra-subtle 1px Light Editorial architectural grid + '+' crosshairs.
 */
export const LightEditorialGrid: React.FC<{
  readonly opacity?: number;
  readonly columns?: number;
  readonly horizontalOffsets?: readonly number[];
  readonly safeBox?: {
    readonly left: number;
    readonly top: number;
    readonly contentWidth: number;
    readonly contentHeight: number;
  };
}> = ({
  opacity = 0.75,
  columns = 4,
  horizontalOffsets = [0, 200, 560, 960, 1298],
  safeBox = { left: 90, top: 230, contentWidth: 850, contentHeight: 1300 },
}) => {
  if (opacity <= 0.002) return null;

  const colWidth = safeBox.contentWidth / columns;
  const verticalLines = Array.from({ length: columns + 1 }, (_, i) =>
    Math.round(safeBox.left + i * colWidth)
  );
  const horizontalLines = horizontalOffsets.map((dy) =>
    Math.round(safeBox.top + dy)
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
        zIndex: 1,
      }}
    >
      {verticalLines.map((x) => (
        <div
          key={`lv-${x}`}
          style={{
            position: "absolute",
            left: x,
            top: 0,
            bottom: 0,
            width: 1,
            backgroundColor: LIGHT_EDITORIAL.gridLine,
          }}
        />
      ))}
      {horizontalLines.map((y) => (
        <div
          key={`lh-${y}`}
          style={{
            position: "absolute",
            top: y,
            left: 0,
            right: 0,
            height: 1,
            backgroundColor: LIGHT_EDITORIAL.gridLine,
          }}
        />
      ))}
      {verticalLines.map((x) =>
        horizontalLines.map((y) => (
          <div
            key={`lc-${x}-${y}`}
            style={{
              position: "absolute",
              left: x - 4,
              top: y - 4,
              width: 9,
              height: 9,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 4,
                top: 0,
                width: 1,
                height: 9,
                backgroundColor: LIGHT_EDITORIAL.gridCrosshair,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 4,
                width: 9,
                height: 1,
                backgroundColor: LIGHT_EDITORIAL.gridCrosshair,
              }}
            />
          </div>
        ))
      )}
    </div>
  );
};

// --- Minimalist Vector Coffee Artwork for @ruangseduh.bdg ---
type CoffeeArtKind =
  | "iced-latte"
  | "v60"
  | "cold-brew"
  | "espresso"
  | "beans-bag"
  | "cortado";

const CoffeeArtSvg: React.FC<{
  readonly kind: CoffeeArtKind;
  readonly stroke: string;
  readonly accent: string;
  readonly fillSoft: string;
  readonly size: number;
}> = ({ kind, stroke, accent, fillSoft, size }) => {
  switch (kind) {
    case "iced-latte":
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
          {/* Tall iced coffee glass with layered espresso & cream */}
          <path
            d="M24 22H56L52 66C51.8 68.2 50 70 47.8 70H32.2C30 70 28.2 68.2 28 66L24 22Z"
            fill={fillSoft}
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M26.5 40H53.5L51.5 64C51.3 66 49.8 67.5 47.8 67.5H32.2C30.2 67.5 28.7 66 28.5 64L26.5 40Z" fill={accent} opacity="0.88" />
          <rect x="31" y="28" width="8" height="8" rx="1.5" stroke={stroke} strokeWidth="1.6" />
          <rect x="42" y="30" width="7" height="7" rx="1.5" stroke={stroke} strokeWidth="1.6" />
          <path d="M46 11L41 34" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "v60":
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
          {/* Pour-over V60 dripper + server */}
          <path
            d="M22 18H58L44 41H36L22 18Z"
            fill={fillSoft}
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M29 18L40 36" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="25" y1="41" x2="55" y2="41" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M28 41H52L56 64C56.4 66.8 54.2 69 51.4 69H28.6C25.8 69 23.6 66.8 24 64L28 41Z"
            fill={fillSoft}
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M26.5 55H53.5L55 63.5C55.2 65.5 53.7 67 51.7 67H28.3C26.3 67 24.8 65.5 25 63.5L26.5 55Z" fill={accent} opacity="0.85" />
          <path d="M54 46H60C62.2 46 64 47.8 64 50V56C64 58.2 62.2 60 60 60H55.5" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "cold-brew":
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
          {/* Minimal amber cold brew bottle */}
          <rect x="33" y="12" width="14" height="7" rx="1.5" fill={accent} stroke={stroke} strokeWidth="2" />
          <path
            d="M34 19H46L52 29V64C52 66.8 49.8 69 47 69H33C30.2 69 28 66.8 28 64V29L34 19Z"
            fill={fillSoft}
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="31" y="36" width="18" height="21" rx="2" fill={stroke} opacity="0.92" />
          <line x1="35" y1="43" x2="45" y2="43" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="35" y1="49" x2="43" y2="49" stroke={fillSoft} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "espresso":
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
          {/* Espresso cup & saucer + subtle steam */}
          <path d="M32 19C32 15 35 15 35 12" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M41 19C41 15 44 15 44 12" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M21 28H53V45C53 53.8 45.8 61 37 61C28.2 61 21 53.8 21 45V28Z"
            fill={fillSoft}
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M23 33H51V39H23V33Z" fill={accent} opacity="0.9" />
          <path d="M53 33H59C62.3 33 65 35.7 65 39C65 42.3 62.3 45 59 45H53" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="16" y1="67" x2="60" y2="67" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "beans-bag":
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
          {/* Specialty coffee beans pouch */}
          <path
            d="M24 16H56L59 24V66C59 67.7 57.7 69 56 69H24C22.3 69 21 67.7 21 66V24L24 16Z"
            fill={fillSoft}
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <line x1="21" y1="24" x2="59" y2="24" stroke={stroke} strokeWidth="1.8" />
          <rect x="28" y="33" width="24" height="24" rx="2" fill={accent} opacity="0.92" />
          <circle cx="40" cy="45" r="5" stroke={stroke} strokeWidth="1.8" />
          <path d="M38 41C40 43.5 40 46.5 42 49" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "cortado":
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
          {/* Low ceramic cortado glass */}
          <path
            d="M22 28H58L54 64C53.7 66.8 51.3 69 48.5 69H31.5C28.7 69 26.3 66.8 26 64L22 28Z"
            fill={fillSoft}
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <ellipse cx="40" cy="34" rx="14" ry="4" fill={accent} opacity="0.9" />
          <path d="M26 48H54" stroke={stroke} strokeWidth="1.6" opacity="0.45" />
        </svg>
      );
  }
};

export type FeedStage = 0 | 1 | 2 | 3;

type MessyTileSpec = {
  readonly id: string;
  readonly chaosBg: string;
  readonly lockedBg: string;
  readonly lockedInk: string;
  readonly lockedAccent: string;
  readonly chaosTextBg: string;
  readonly chaosTextColor: string;
  readonly promoText: string;
  readonly promoSub: string;
  readonly promoFont: string;
  readonly tiltDeg: number;
  readonly art?: CoffeeArtKind;
  readonly cleanKind: "product" | "info";
  readonly cleanEyebrow: string;
  readonly cleanTitle: string;
  readonly cleanSub: string;
};

/**
 * Unordered/clustered tile sequence (used in Stages 0, 1, and 2).
 * Notice how in Stage 2 (clean type & space, BEFORE rhythm), products and info are still clustered unevenly!
 */
const UNORDERED_TILES: readonly MessyTileSpec[] = [
  {
    id: "u0",
    chaosBg: "#FFE600",
    lockedBg: LIGHT_EDITORIAL.brandEspresso,
    lockedInk: LIGHT_EDITORIAL.brandCream,
    lockedAccent: LIGHT_EDITORIAL.brandRoast,
    chaosTextBg: "#E61919",
    chaosTextColor: "#FFFFFF",
    promoText: "DISKON 50%!!",
    promoSub: "TERMURAH SE-BDG",
    promoFont: FONTS.beforeDisplay,
    tiltDeg: -6,
    art: "iced-latte",
    cleanKind: "product",
    cleanEyebrow: "SIGNATURE",
    cleanTitle: "Aren Oat",
    cleanSub: "ICED LATTE",
  },
  {
    id: "u1",
    chaosBg: "#0057FF",
    lockedBg: LIGHT_EDITORIAL.brandEspresso,
    lockedInk: LIGHT_EDITORIAL.brandCream,
    lockedAccent: LIGHT_EDITORIAL.brandRoast,
    chaosTextBg: "#FFE600",
    chaosTextColor: "#141414",
    promoText: "BUY 1 GET 1",
    promoSub: "KHUSUS HARI INI!",
    promoFont: FONTS.beforeBody,
    tiltDeg: 5,
    art: "v60",
    cleanKind: "product",
    cleanEyebrow: "MANUAL",
    cleanTitle: "V60 Gayo",
    cleanSub: "POUR OVER",
  },
  {
    id: "u2",
    chaosBg: "#E61919",
    lockedBg: LIGHT_EDITORIAL.brandRoast,
    lockedInk: LIGHT_EDITORIAL.brandCream,
    lockedAccent: LIGHT_EDITORIAL.brandEspresso,
    chaosTextBg: "#00E5FF",
    chaosTextColor: "#141414",
    promoText: "BEST SELLER",
    promoSub: "WAJIB COBA >>>",
    promoFont: FONTS.beforeAccent,
    tiltDeg: -4,
    art: "cold-brew",
    cleanKind: "product",
    cleanEyebrow: "COLD BREW",
    cleanTitle: "18h Steep",
    cleanSub: "SMALL BATCH",
  },
  {
    id: "u3",
    chaosBg: "#6B8E23",
    lockedBg: LIGHT_EDITORIAL.brandCream,
    lockedInk: LIGHT_EDITORIAL.brandEspresso,
    lockedAccent: LIGHT_EDITORIAL.brandRoast,
    chaosTextBg: "#FF00AA",
    chaosTextColor: "#FFFFFF",
    promoText: "OPEN ORDER",
    promoSub: "JAM 07-21 WIB!!",
    promoFont: FONTS.beforeBody,
    tiltDeg: 7,
    cleanKind: "info",
    cleanEyebrow: "OPEN DAILY",
    cleanTitle: "07:00–21:00",
    cleanSub: "DAGO, BDG",
  },
  {
    id: "u4",
    chaosBg: "#D9268E",
    lockedBg: LIGHT_EDITORIAL.brandEspresso,
    lockedInk: LIGHT_EDITORIAL.brandCream,
    lockedAccent: LIGHT_EDITORIAL.brandRoast,
    chaosTextBg: "#FFE600",
    chaosTextColor: "#E61919",
    promoText: "GRATIS ONGKIR",
    promoSub: "ORDER WA SEKARANG",
    promoFont: FONTS.beforeDisplay,
    tiltDeg: -8,
    art: "espresso",
    cleanKind: "product",
    cleanEyebrow: "ESPRESSO",
    cleanTitle: "House Blend",
    cleanSub: "DARK COCOA",
  },
  {
    id: "u5",
    chaosBg: "#FF6B00",
    lockedBg: LIGHT_EDITORIAL.brandEspresso,
    lockedInk: LIGHT_EDITORIAL.brandCream,
    lockedAccent: LIGHT_EDITORIAL.brandRoast,
    chaosTextBg: "#0038FF",
    chaosTextColor: "#FFFFFF",
    promoText: "STOK TERBATAS",
    promoSub: "ROAST BEANS 250G",
    promoFont: FONTS.beforeAccent,
    tiltDeg: 4,
    art: "beans-bag",
    cleanKind: "product",
    cleanEyebrow: "ROASTERY",
    cleanTitle: "Whole Beans",
    cleanSub: "250G PACK",
  },
  {
    id: "u6",
    chaosBg: "#00B8D4",
    lockedBg: LIGHT_EDITORIAL.brandCream,
    lockedInk: LIGHT_EDITORIAL.brandEspresso,
    lockedAccent: LIGHT_EDITORIAL.brandRoast,
    chaosTextBg: "#E61919",
    chaosTextColor: "#FFE600",
    promoText: "MENU BARU!!",
    promoSub: "AREN OAT LATTE",
    promoFont: FONTS.beforeDisplay,
    tiltDeg: -5,
    cleanKind: "info",
    cleanEyebrow: "ORIGIN",
    cleanTitle: "Single Origin",
    cleanSub: "ACEH GAYO",
  },
  {
    id: "u7",
    chaosBg: "#8BC34A",
    lockedBg: LIGHT_EDITORIAL.brandCream,
    lockedInk: LIGHT_EDITORIAL.brandEspresso,
    lockedAccent: LIGHT_EDITORIAL.brandRoast,
    chaosTextBg: "#6A1B9A",
    chaosTextColor: "#FFFFFF",
    promoText: "PROMO WEEKEND",
    promoSub: "DISKON 30% ALL",
    promoFont: FONTS.beforeBody,
    tiltDeg: 6,
    cleanKind: "info",
    cleanEyebrow: "FRESH",
    cleanTitle: "Roasted",
    cleanSub: "EVERY MON",
  },
  {
    id: "u8",
    chaosBg: "#6A1B9A",
    lockedBg: LIGHT_EDITORIAL.brandCream,
    lockedInk: LIGHT_EDITORIAL.brandEspresso,
    lockedAccent: LIGHT_EDITORIAL.brandRoast,
    chaosTextBg: "#FFE600",
    chaosTextColor: "#141414",
    promoText: "CEK BIO >>>",
    promoSub: "FOLLOW & LIKE!",
    promoFont: FONTS.beforeAccent,
    tiltDeg: -5,
    cleanKind: "info",
    cleanEyebrow: "SEASONAL",
    cleanTitle: "Kintamani",
    cleanSub: "HONEY PROCESS",
  },
  // Row 4 fallback (only scrolled into view in Stage 3)
  {
    id: "u9",
    chaosBg: "#FFE600",
    lockedBg: LIGHT_EDITORIAL.brandCream,
    lockedInk: LIGHT_EDITORIAL.brandEspresso,
    lockedAccent: LIGHT_EDITORIAL.brandRoast,
    chaosTextBg: "#E61919",
    chaosTextColor: "#FFFFFF",
    promoText: "BREW",
    promoSub: "",
    promoFont: FONTS.beforeBody,
    tiltDeg: 0,
    cleanKind: "info",
    cleanEyebrow: "GUIDE",
    cleanTitle: "Manual Brew",
    cleanSub: "1:15 RATIO",
  },
  {
    id: "u10",
    chaosBg: "#0057FF",
    lockedBg: LIGHT_EDITORIAL.brandEspresso,
    lockedInk: LIGHT_EDITORIAL.brandCream,
    lockedAccent: LIGHT_EDITORIAL.brandRoast,
    chaosTextBg: "#FFE600",
    chaosTextColor: "#141414",
    promoText: "KOPI",
    promoSub: "",
    promoFont: FONTS.beforeBody,
    tiltDeg: 0,
    art: "cortado",
    cleanKind: "product",
    cleanEyebrow: "BAR",
    cleanTitle: "Cortado",
    cleanSub: "CERAMIC CUP",
  },
  {
    id: "u11",
    chaosBg: "#E61919",
    lockedBg: LIGHT_EDITORIAL.brandCream,
    lockedInk: LIGHT_EDITORIAL.brandEspresso,
    lockedAccent: LIGHT_EDITORIAL.brandRoast,
    chaosTextBg: "#FFE600",
    chaosTextColor: "#141414",
    promoText: "INFO",
    promoSub: "",
    promoFont: FONTS.beforeBody,
    tiltDeg: 0,
    cleanKind: "info",
    cleanEyebrow: "STORY",
    cleanTitle: "Ruang Seduh",
    cleanSub: "EST. 2024",
  },
];

/**
 * Checkerboard Editorial Rhythm (Stage 3 — Final Cohesive System):
 * [Produk Gelap] - [Info Cream] - [Produk Gelap]
 * [Info Cream]   - [Produk Roast]- [Info Cream]
 * [Produk Gelap] - [Info Cream] - [Produk Gelap]
 * [Info Cream]   - [Produk Gelap]- [Info Cream] (Row 4 revealed smoothly during scroll)
 */
const RHYTHM_TILES: readonly MessyTileSpec[] = [
  UNORDERED_TILES[0], // R1C1: Produk Gelap (Iced Latte)
  UNORDERED_TILES[6], // R1C2: Info Cream (Single Origin Gayo)
  UNORDERED_TILES[1], // R1C3: Produk Gelap (V60 Pour Over)
  UNORDERED_TILES[3], // R2C1: Info Cream (07:00–21:00 Dago)
  UNORDERED_TILES[2], // R2C2: Produk Roast Hero (Cold Brew 18h)
  UNORDERED_TILES[7], // R2C3: Info Cream (Roasted Every Mon)
  UNORDERED_TILES[4], // R3C1: Produk Gelap (Espresso House Blend)
  UNORDERED_TILES[8], // R3C2: Info Cream (Aren Oat New Menu)
  UNORDERED_TILES[5], // R3C3: Produk Gelap (Whole Beans 250g)
  UNORDERED_TILES[9], // R4C1: Info Cream (Manual Brew Guide)
  UNORDERED_TILES[10], // R4C2: Produk Gelap (Ceramic Cortado)
  UNORDERED_TILES[11], // R4C3: Info Cream (Ruang Seduh Est. 2024)
];

type GridCellProps = {
  readonly tile: MessyTileSpec;
  readonly stage: FeedStage;
  readonly width: number;
  readonly height: number;
  readonly compact?: boolean;
};

const FeedGridCell: React.FC<GridCellProps> = ({
  tile,
  stage,
  width,
  height,
  compact = false,
}) => {
  const isColorLocked = stage >= 1;
  const isCleanType = stage >= 2;

  const bg = isColorLocked ? tile.lockedBg : tile.chaosBg;
  const isDarkTile =
    isColorLocked &&
    (tile.lockedBg === LIGHT_EDITORIAL.brandEspresso ||
      tile.lockedBg === LIGHT_EDITORIAL.brandRoast);

  // Stage 0 & 1: Loud promo stickers covering coffee illustration, zero clean margin
  if (!isCleanType) {
    const stickerBg = isColorLocked
      ? tile.lockedBg === LIGHT_EDITORIAL.brandCream
        ? LIGHT_EDITORIAL.brandEspresso
        : LIGHT_EDITORIAL.brandRoast
      : tile.chaosTextBg;
    const stickerInk = isColorLocked
      ? LIGHT_EDITORIAL.brandCream
      : tile.chaosTextColor;
    const strokeCol = isColorLocked
      ? isDarkTile
        ? LIGHT_EDITORIAL.brandCream
        : LIGHT_EDITORIAL.brandEspresso
      : "#141414";
    const artAccent = isColorLocked
      ? tile.lockedBg === LIGHT_EDITORIAL.brandRoast
        ? LIGHT_EDITORIAL.brandEspresso
        : LIGHT_EDITORIAL.brandRoast
      : "#FFFFFF";

    return (
      <div
        style={{
          position: "relative",
          width,
          height,
          backgroundColor: bg,
          overflow: "hidden",
          boxSizing: "border-box",
          border: isColorLocked
            ? "1px solid rgba(20,20,20,0.08)"
            : "2px solid rgba(0,0,0,0.22)",
        }}
      >
        {/* Background coffee art partially obscured by huge promo overlay */}
        {tile.art && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: isColorLocked ? 0.55 : 0.72,
            }}
          >
            <CoffeeArtSvg
              kind={tile.art}
              stroke={strokeCol}
              accent={artAccent}
              fillSoft={
                isDarkTile
                  ? "rgba(239,234,226,0.14)"
                  : "rgba(255,255,255,0.45)"
              }
              size={compact ? 74 : 114}
            />
          </div>
        )}

        {/* Cluttered oversized promo sticker directly blocking the product */}
        <div
          style={{
            position: "absolute",
            left: compact ? -4 : -6,
            right: compact ? -4 : -6,
            top: compact ? "30%" : "28%",
            backgroundColor: stickerBg,
            color: stickerInk,
            padding: compact ? "5px 4px" : "8px 6px",
            transform: `rotate(${tile.tiltDeg}deg)`,
            textAlign: "center",
            border: isColorLocked
              ? `1px solid ${LIGHT_EDITORIAL.brandCream}`
              : "2px solid #141414",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              fontFamily: tile.promoFont,
              fontSize: compact ? 13 : 20,
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            {tile.promoText}
          </div>
        </div>

        {/* Cramped bottom loud sub-ribbon right on edge (zero margin) */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: compact ? 2 : 4,
            textAlign: "center",
            fontFamily: tile.promoFont,
            fontSize: compact ? 8.5 : 12.5,
            fontWeight: 700,
            color: isColorLocked
              ? tile.lockedInk
              : tile.chaosBg === "#FFE600" || tile.chaosBg === "#8BC34A"
              ? "#141414"
              : "#FFFFFF",
            backgroundColor: isColorLocked
              ? "transparent"
              : "rgba(0,0,0,0.34)",
            padding: compact ? "2px 2px" : "3px 4px",
            letterSpacing: "0.02em",
            whiteSpace: "nowrap",
          }}
        >
          {tile.promoSub}
        </div>
      </div>
    );
  }

  // Stage 2 & 3: Clean Inter + JetBrains Mono typography & generous breathing space
  const pad = compact ? 10 : 15;
  const ink = tile.lockedInk;
  const mutedInk = isDarkTile
    ? "rgba(239, 234, 226, 0.66)"
    : LIGHT_EDITORIAL.brandCreamMuted;
  const hairline = isDarkTile
    ? "rgba(239, 234, 226, 0.16)"
    : "rgba(35, 31, 29, 0.12)";
  const accentColor =
    tile.lockedBg === LIGHT_EDITORIAL.brandRoast
      ? LIGHT_EDITORIAL.brandCream
      : LIGHT_EDITORIAL.brandRoast;

  if (tile.cleanKind === "product" && tile.art) {
    return (
      <div
        style={{
          position: "relative",
          width,
          height,
          backgroundColor: bg,
          padding: pad,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          overflow: "hidden",
          border: `1px solid ${hairline}`,
        }}
      >
        {/* Top quiet eyebrow */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: compact ? 7.5 : 10,
              fontWeight: 500,
              letterSpacing: "0.14em",
              color: mutedInk,
              whiteSpace: "nowrap",
            }}
          >
            {tile.cleanEyebrow}
          </span>
          <div
            style={{
              width: compact ? 4 : 5,
              height: compact ? 4 : 5,
              borderRadius: 999,
              backgroundColor: accentColor,
            }}
          />
        </div>

        {/* Clean product illustration with generous negative space */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flex: 1,
          }}
        >
          <CoffeeArtSvg
            kind={tile.art}
            stroke={LIGHT_EDITORIAL.brandCream}
            accent={
              tile.lockedBg === LIGHT_EDITORIAL.brandRoast
                ? LIGHT_EDITORIAL.brandEspresso
                : LIGHT_EDITORIAL.brandRoast
            }
            fillSoft={
              tile.lockedBg === LIGHT_EDITORIAL.brandRoast
                ? "rgba(35,31,29,0.22)"
                : "rgba(239,234,226,0.08)"
            }
            size={compact ? 58 : 88}
          />
        </div>

        {/* Bottom calm caption */}
        <div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: compact ? 11.5 : 16,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              color: ink,
              whiteSpace: "nowrap",
            }}
          >
            {tile.cleanTitle}
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: compact ? 7 : 9.5,
              letterSpacing: "0.12em",
              color: mutedInk,
              marginTop: compact ? 2 : 3,
              whiteSpace: "nowrap",
            }}
          >
            {tile.cleanSub}
          </div>
        </div>
      </div>
    );
  }

  // Clean Editorial Info Card (Cream #EFEAE2)
  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        backgroundColor: bg,
        padding: pad,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        border: `1px solid ${hairline}`,
      }}
    >
      {/* Top accent index rule */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: compact ? 7.5 : 10,
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: LIGHT_EDITORIAL.brandRoast,
            whiteSpace: "nowrap",
          }}
        >
          {tile.cleanEyebrow}
        </span>
        <div
          style={{
            width: compact ? 10 : 14,
            height: 1.5,
            backgroundColor: LIGHT_EDITORIAL.brandRoast,
          }}
        />
      </div>

      {/* Centered editorial typographic focus */}
      <div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: compact ? 13 : 19,
            fontWeight: 600,
            letterSpacing: "-0.03em",
            lineHeight: 1.12,
            color: ink,
          }}
        >
          {tile.cleanTitle}
        </div>
        <div
          style={{
            width: compact ? 16 : 22,
            height: 1,
            backgroundColor: hairline,
            margin: compact ? "6px 0" : "9px 0",
          }}
        />
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: compact ? 7.5 : 10,
            fontWeight: 500,
            letterSpacing: "0.14em",
            color: mutedInk,
            whiteSpace: "nowrap",
          }}
        >
          {tile.cleanSub}
        </div>
      </div>

      {/* Footer brand signature */}
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: compact ? 6.5 : 9,
          fontWeight: 600,
          letterSpacing: "0.14em",
          color: "rgba(35, 31, 29, 0.72)",
          whiteSpace: "nowrap",
        }}
      >
        RUANG SEDUH
      </div>
    </div>
  );
};

type FeedProfileFrameProps = {
  readonly stage: FeedStage;
  readonly width: number;
  readonly height: number;
  readonly scrollY?: number;
  readonly compact?: boolean;
};

/**
 * Stateless, pixel-locked Instagram Profile + 3x3 Feed Mockup (@ruangseduh.bdg).
 * Exact identical bounding boxes across stages 0, 1, 2, 3 so GPU Cross-Morph
 * has ZERO layout shift, ZERO font-size jitter, and ZERO subpixel drift.
 */
export const FeedProfileFrame: React.FC<FeedProfileFrameProps> = ({
  stage,
  width,
  height,
  scrollY = 0,
  compact = false,
}) => {
  const padX = compact ? 14 : 20;
  const padTop = compact ? 14 : 18;
  const padBottom = compact ? 14 : 18;
  const headerH = compact ? 58 : 88;
  const gap = compact ? 5 : 7;

  const gridWidth = width - padX * 2;
  const cellW = Math.floor((gridWidth - gap * 2) / 3);
  const cellH = Math.round((cellW * 5) / 4); // Exact 4:5 Instagram vertical grid tile
  const viewportH = cellH * 3 + gap * 2;

  const tiles = stage === 3 ? RHYTHM_TILES : UNORDERED_TILES;
  const isCleanHeader = stage >= 1;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        backgroundColor: LIGHT_EDITORIAL.surface,
        borderRadius: compact ? 14 : 18,
        border: `1px solid ${LIGHT_EDITORIAL.border}`,
        boxShadow: compact
          ? "0 10px 26px rgba(20, 20, 20, 0.055)"
          : "0 18px 46px rgba(20, 20, 20, 0.065)",
        padding: `${padTop}px ${padX}px ${padBottom}px ${padX}px`,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
      }}
    >
      {/* Clean IG Profile Header (@ruangseduh.bdg) */}
      <div
        style={{
          height: headerH,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: compact ? 8 : 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: compact ? 9 : 13 }}>
            {/* Avatar monogram badge */}
            <div
              style={{
                width: compact ? 32 : 46,
                height: compact ? 32 : 46,
                borderRadius: 999,
                backgroundColor: isCleanHeader
                  ? LIGHT_EDITORIAL.brandEspresso
                  : "#E61919",
                border: isCleanHeader
                  ? `1.5px solid ${LIGHT_EDITORIAL.brandRoast}`
                  : "2px solid #FFE600",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxSizing: "border-box",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: compact ? 10 : 14,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  color: LIGHT_EDITORIAL.brandCream,
                }}
              >
                RS
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: compact ? 2 : 3 }}>
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: compact ? 13 : 17,
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                  color: LIGHT_EDITORIAL.ink,
                  lineHeight: 1.1,
                }}
              >
                @ruangseduh.bdg
              </span>
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: compact ? 10 : 12.5,
                  fontWeight: 400,
                  color: LIGHT_EDITORIAL.muted,
                  lineHeight: 1.1,
                }}
              >
                Ruang Seduh · Specialty Coffee
              </span>
            </div>
          </div>

          {!compact && (
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 15,
                    fontWeight: 600,
                    color: LIGHT_EDITORIAL.ink,
                    lineHeight: 1.1,
                  }}
                >
                  128
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 9.5,
                    letterSpacing: "0.1em",
                    color: LIGHT_EDITORIAL.muted,
                  }}
                >
                  POSTS
                </div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 15,
                    fontWeight: 600,
                    color: LIGHT_EDITORIAL.ink,
                    lineHeight: 1.1,
                  }}
                >
                  8.4K
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 9.5,
                    letterSpacing: "0.1em",
                    color: LIGHT_EDITORIAL.muted,
                  }}
                >
                  FOLLOWERS
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Minimalist Profile Tab Divider */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 1,
            backgroundColor: LIGHT_EDITORIAL.border,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: -1,
              width: "33.3%",
              height: 2,
              backgroundColor: LIGHT_EDITORIAL.ink,
            }}
          />
        </div>
      </div>

      {/* 3x3 Feed Grid Viewport (exact 4:5 cells, overflow hidden for smooth GPU scroll in Beat 4) */}
      <div
        style={{
          position: "relative",
          width: cellW * 3 + gap * 2,
          height: viewportH,
          overflow: "hidden",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(3, ${cellW}px)`,
            columnGap: gap,
            rowGap: gap,
            transform:
              scrollY !== 0
                ? `translate3d(0px, ${scrollY.toFixed(2)}px, 0px)`
                : undefined,
            willChange: scrollY !== 0 ? "transform" : undefined,
          }}
        >
          {tiles.slice(0, stage === 3 && !compact ? 12 : 9).map((tile) => (
            <FeedGridCell
              key={tile.id}
              tile={tile}
              stage={stage}
              width={cellW}
              height={cellH}
              compact={compact}
            />
          ))}
        </div>

        {/* Soft 18px top & bottom vertical fade masks active only during GPU scroll */}
        {Math.abs(scrollY) > 0.5 && (
          <>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 0,
                height: 18,
                background:
                  "linear-gradient(to bottom, rgba(255,255,255,0.92), rgba(255,255,255,0))",
                pointerEvents: "none",
                zIndex: 6,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 18,
                background:
                  "linear-gradient(to top, rgba(255,255,255,0.92), rgba(255,255,255,0))",
                pointerEvents: "none",
                zIndex: 6,
              }}
            />
          </>
        )}
      </div>
    </div>
  );
};

export type FeedTimelineMarkers = {
  readonly wiperStart: number;
  readonly wiperApex: number;
  readonly wiperHoldEnd: number;
  readonly wiperEnd: number;
  readonly colorMorphStart: number;
  readonly colorMorphEnd: number;
  readonly typeMorphStart: number;
  readonly typeMorphEnd: number;
  readonly rhythmMorphStart: number;
  readonly rhythmMorphEnd: number;
  readonly scrollStart: number;
  readonly scrollPeak: number;
  readonly scrollEnd: number;
  readonly stampFrame: number;
  readonly beat4End: number;
};

type FeedPersistentStageProps = {
  readonly frame: number;
  readonly width: number;
  readonly height: number;
  readonly markers: FeedTimelineMarkers;
};

/**
 * Persistent 3x3 Feed System Stage across Beat 1 -> Beat 4 (ZERO hard-cut resets):
 * - Beat 1: Stage 0 (ACAK) with quick 1px #141414 clipPath wiper peek of Stage 3 (RAPI).
 * - Beat 2: 2-layer GPU Cross-Morph Stage 0 -> Stage 1 (3-color brand lock).
 * - Beat 3: 2-layer GPU Cross-Morph Stage 1 -> Stage 2 (clean Inter type & breathing room).
 * - Beat 4: 2-layer GPU Cross-Morph Stage 2 -> Stage 3 (checkerboard rhythm + smooth GPU vertical scroll + ✓ COHESIVE stamp).
 */
export const FeedPersistentStage: React.FC<FeedPersistentStageProps> = ({
  frame,
  width,
  height,
  markers,
}) => {
  // Hook Wiper Peek (fast clipPath sweep revealing RAPI, then retreating)
  const isWiperActive =
    frame >= markers.wiperStart - 2 && frame <= markers.wiperEnd + 2;
  const peekPct = !isWiperActive
    ? 0
    : frame <= markers.wiperApex
    ? smoothOut(frame, markers.wiperStart, markers.wiperApex) * 72
    : frame <= markers.wiperHoldEnd
    ? 72
    : (1 - smoothOut(frame, markers.wiperHoldEnd, markers.wiperEnd)) * 72;

  const wiperLineOpacity = isWiperActive
    ? interpolate(
        frame,
        [
          markers.wiperStart - 1,
          markers.wiperStart + 4,
          markers.wiperEnd - 5,
          markers.wiperEnd + 1,
        ],
        [0, 1, 1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      )
    : 0;

  // Progressive 2-Layer GPU Cross-Morphs
  const pColor = smoothOut(frame, markers.colorMorphStart, markers.colorMorphEnd);
  const pType = smoothOut(frame, markers.typeMorphStart, markers.typeMorphEnd);
  const pRhythm = smoothOut(
    frame,
    markers.rhythmMorphStart,
    markers.rhythmMorphEnd
  );

  let lowerStage: FeedStage = 0;
  let upperStage: FeedStage | null = null;
  let upperOpacity = 0;

  if (frame < markers.colorMorphStart - 2) {
    lowerStage = 0;
  } else if (frame < markers.typeMorphStart - 2) {
    lowerStage = 0;
    upperStage = 1;
    upperOpacity = pColor;
  } else if (frame < markers.rhythmMorphStart - 2) {
    lowerStage = 1;
    upperStage = 2;
    upperOpacity = pType;
  } else {
    lowerStage = 2;
    upperStage = 3;
    upperOpacity = pRhythm;
  }

  // Beat 4 Smooth Ease-In-Out Short GPU Scroll during "biar mata nyaman pas scroll":
  // glides smoothly down -68px then returns cleanly to 0px (intact 3x3 grid) before Beat 5 cut!
  const scrollDown = interpolate(
    frame,
    [markers.scrollStart, markers.scrollPeak],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );
  const scrollReturn = interpolate(
    frame,
    [markers.scrollPeak + 6, markers.scrollEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );
  const scrollY = (scrollDown - scrollReturn) * -68;

  // Beat 4 Tilted Stamp: ✓ COHESIVE at top-right corner
  const stampEnter = smoothOut(frame, markers.stampFrame, markers.stampFrame + 16);
  const stampExit = smoothOut(frame, markers.beat4End - 12, markers.beat4End + 6);
  const stampOpacity = stampEnter * (1 - stampExit);
  const stampScale = interpolate(stampEnter, [0, 1], [1.08, 1]);

  return (
    <div style={{ position: "relative", width, height }}>
      {/* Lower static layout layer */}
      {upperOpacity < 0.999 && (
        <div style={{ position: "absolute", inset: 0 }}>
          <FeedProfileFrame
            stage={lowerStage}
            width={width}
            height={height}
            scrollY={0}
          />
        </div>
      )}

      {/* Upper GPU Cross-Morph layer */}
      {upperStage !== null && upperOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: upperOpacity,
            willChange: "opacity",
          }}
        >
          <FeedProfileFrame
            stage={upperStage}
            width={width}
            height={height}
            scrollY={upperStage === 3 ? scrollY : 0}
          />
        </div>
      )}

      {/* HOOK ONLY: Fast GPU clipPath peek of finished RAPI Stage 3 */}
      {peekPct > 0.05 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            clipPath: `inset(0 ${(100 - peekPct).toFixed(3)}% 0 0)`,
            willChange: "clip-path",
            zIndex: 12,
          }}
        >
          <FeedProfileFrame stage={3} width={width} height={height} />
        </div>
      )}

      {/* HOOK ONLY: Crisp 1px #141414 Wiper Line */}
      {wiperLineOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            top: -18,
            bottom: -18,
            left: 0,
            width: 1.5,
            backgroundColor: LIGHT_EDITORIAL.ink,
            opacity: wiperLineOpacity,
            transform: `translate3d(${((peekPct / 100) * width).toFixed(2)}px, 0px, 0px)`,
            willChange: "transform, opacity",
            zIndex: 20,
            pointerEvents: "none",
          }}
        >
          {peekPct > 16 && (
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 10,
                fontFamily: FONTS.mono,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.14em",
                color: LIGHT_EDITORIAL.green,
                backgroundColor: LIGHT_EDITORIAL.surface,
                border: `1px solid ${LIGHT_EDITORIAL.greenBorder}`,
                padding: "3px 8px",
                borderRadius: 3,
                whiteSpace: "nowrap",
              }}
            >
              SISTEM
            </div>
          )}
          {peekPct < 82 && (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 10,
                fontFamily: FONTS.mono,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.14em",
                color: LIGHT_EDITORIAL.red,
                backgroundColor: LIGHT_EDITORIAL.surface,
                border: `1px solid ${LIGHT_EDITORIAL.redBorder}`,
                padding: "3px 8px",
                borderRadius: 3,
                whiteSpace: "nowrap",
              }}
            >
              ACAK
            </div>
          )}
        </div>
      )}

      {/* BEAT 4 ONLY: Tilted Matte Green Stamp ✓ COHESIVE */}
      {stampOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            top: -26,
            right: -16,
            opacity: stampOpacity,
            transform: `rotate(-4deg) scale(${stampScale.toFixed(4)})`,
            willChange: "transform, opacity",
            backgroundColor: LIGHT_EDITORIAL.surface,
            border: `1.5px solid ${LIGHT_EDITORIAL.green}`,
            borderRadius: 4,
            padding: "9px 18px",
            display: "flex",
            alignItems: "center",
            gap: 9,
            boxShadow: "0 10px 24px rgba(20, 20, 20, 0.12)",
            zIndex: 25,
            pointerEvents: "none",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 18,
              fontWeight: 700,
              lineHeight: 1,
              color: LIGHT_EDITORIAL.green,
            }}
          >
            ✓
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: LIGHT_EDITORIAL.green,
              whiteSpace: "nowrap",
            }}
          >
            COHESIVE
          </span>
        </div>
      )}
    </div>
  );
};

/**
 * Beat 2 ONLY Helper: 3 compact swatch pills locked to @ruangseduh.bdg brand palette.
 */
export const FeedBrandSwatchPills: React.FC<{
  readonly opacity: number;
  readonly ty?: number;
}> = ({ opacity, ty = 0 }) => {
  if (opacity <= 0.002) return null;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        opacity,
        transform:
          ty !== 0 ? `translate3d(0px, ${ty.toFixed(2)}px, 0px)` : undefined,
        willChange: "transform, opacity",
      }}
    >
      {BRAND_SWATCHES.map((swatch) => (
        <div
          key={swatch.hex}
          style={{
            height: 46,
            padding: "0 16px",
            borderRadius: 999,
            backgroundColor: LIGHT_EDITORIAL.surface,
            border: `1px solid ${LIGHT_EDITORIAL.border}`,
            boxShadow: "0 6px 16px rgba(20, 20, 20, 0.04)",
            display: "flex",
            alignItems: "center",
            gap: 10,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 999,
              backgroundColor: swatch.hex,
              border: "1px solid rgba(20, 20, 20, 0.16)",
              boxSizing: "border-box",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: LIGHT_EDITORIAL.ink,
              whiteSpace: "nowrap",
            }}
          >
            {swatch.hex}
          </span>
        </div>
      ))}
    </div>
  );
};

/**
 * Beat 5A: Side-by-Side Exact Fixed-Height Compare (✕ ACAK vs ✓ SISTEM).
 */
export const FeedCompareView: React.FC<{
  readonly width?: number;
}> = ({ width = 850 }) => {
  const gap = 26;
  const colW = Math.floor((width - gap) / 2); // 412px each
  // Exact fixed height derived from compact FeedProfileFrame (padX=14 -> gridW=384 -> cellW=124, cellH=155 -> 3 rows=475 + header 58 + padY 28 = 574px)
  const cardH = 576;

  return (
    <div
      style={{
        width,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap,
      }}
    >
      {/* LEFT: ✕ ACAK */}
      <div style={{ width: colW, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "7px 15px",
              borderRadius: 5,
              backgroundColor: LIGHT_EDITORIAL.red,
              boxShadow: "0 4px 12px rgba(201, 74, 74, 0.24)",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 15,
                fontWeight: 700,
                color: "#FFFFFF",
                lineHeight: 1,
              }}
            >
              ✕
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.16em",
                color: "#FFFFFF",
              }}
            >
              ACAK
            </span>
          </div>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 12.5,
              fontWeight: 600,
              letterSpacing: "0.12em",
              color: LIGHT_EDITORIAL.muted,
            }}
          >
            BEFORE
          </span>
        </div>

        <FeedProfileFrame stage={0} width={colW} height={cardH} compact />
      </div>

      {/* RIGHT: ✓ SISTEM */}
      <div style={{ width: colW, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "7px 15px",
              borderRadius: 5,
              backgroundColor: LIGHT_EDITORIAL.green,
              boxShadow: "0 4px 12px rgba(46, 125, 91, 0.24)",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 15,
                fontWeight: 700,
                color: "#FFFFFF",
                lineHeight: 1,
              }}
            >
              ✓
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.16em",
                color: "#FFFFFF",
              }}
            >
              SISTEM
            </span>
          </div>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 12.5,
              fontWeight: 600,
              letterSpacing: "0.12em",
              color: LIGHT_EDITORIAL.muted,
            }}
          >
            AFTER
          </span>
        </div>

        <FeedProfileFrame stage={3} width={colW} height={cardH} compact />
      </div>
    </div>
  );
};

/**
 * Companion Cover Centerpiece Artwork: Clean 3x3 @ruangseduh.bdg RAPI preview +
 * ✓ COHESIVE badge + 3 locked brand swatch pills.
 */
export const FeedCoverArtwork: React.FC<{
  readonly width?: number;
}> = ({ width = 900 }) => {
  // Compact clean frame centered inside 900px cover content column
  const frameW = 486; // padX=20 -> gridW=446 -> cellW=144, cellH=180 -> 3 rows=554 + header 88 + padY 36 = 690px
  const frameH = 690;

  return (
    <div
      style={{
        width,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 24,
      }}
    >
      <div style={{ position: "relative", width: frameW, height: frameH }}>
        <FeedProfileFrame stage={3} width={frameW} height={frameH} />

        {/* Tilted ✓ COHESIVE Badge */}
        <div
          style={{
            position: "absolute",
            top: -26,
            right: -22,
            transform: "rotate(-4deg)",
            backgroundColor: LIGHT_EDITORIAL.surface,
            border: `1.5px solid ${LIGHT_EDITORIAL.green}`,
            borderRadius: 4,
            padding: "8px 16px",
            display: "flex",
            alignItems: "center",
            gap: 8,
            boxShadow: "0 10px 24px rgba(20, 20, 20, 0.11)",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 17,
              fontWeight: 700,
              lineHeight: 1,
              color: LIGHT_EDITORIAL.green,
            }}
          >
            ✓
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: LIGHT_EDITORIAL.green,
              whiteSpace: "nowrap",
            }}
          >
            COHESIVE
          </span>
        </div>
      </div>

      {/* 3 Locked Brand Swatch Pills */}
      <FeedBrandSwatchPills opacity={1} />
    </div>
  );
};
