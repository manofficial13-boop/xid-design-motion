import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Audio } from "@remotion/media";
import { COLORS, REEL_SAFE, smoothOut } from "./theme";
import { FONTS } from "./fonts";
import { REEL03_SFX_CUES } from "./sfxConfig";
import {
  DARK_MODE_TOKENS,
  DarkMatteGrainOverlay,
  DarkModeCompare,
  DarkModePersistentCard,
  DarkModeSwatchBar,
  GeistEditorialGrid,
  MonogramXD,
} from "./components";

export const REEL03_FRAMES = 810; // 13.5 seconds @ 60fps

const CARD_WIDTH = REEL_SAFE.contentWidth; // 850px (left 90px, right 140px >= 130px)
const CARD_HEIGHT = 610;
const CARD_TOP = 504; // 504 + 610 = 1114px (swatch bar 1150..1214px -> 316px clear above bottom safe edge 1530px)

type HeadlinePhase = {
  readonly id: string;
  readonly start: number;
  readonly end: number;
  readonly tag: string;
  readonly dotColor: string;
  readonly renderHeadline: (frame: number) => React.ReactNode;
};

const HEADLINE_PHASES: readonly HeadlinePhase[] = [
  {
    id: "hook",
    start: 0,
    end: 95,
    tag: "003 / DARK MODE",
    dotColor: DARK_MODE_TOKENS.red,
    renderHeadline: (frame) => {
      // Rapid thin red strikethrough sweeping across #000000 chip starting at exact f15
      const strikeP = smoothOut(frame, 15, 29);
      return (
        <>
          <div
            style={{
              color: DARK_MODE_TOKENS.ink,
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <span>Hitam</span>
            <span
              style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                fontFamily: FONTS.mono,
                fontSize: 38,
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: DARK_MODE_TOKENS.badInk,
                backgroundColor: DARK_MODE_TOKENS.badBg,
                border: `1px solid ${DARK_MODE_TOKENS.hairlineStrong}`,
                borderRadius: 8,
                padding: "2px 14px",
                lineHeight: 1.18,
              }}
            >
              #000000
              {/* Crisp thin red strikethrough sweeping left-to-right on GPU */}
              <span
                style={{
                  position: "absolute",
                  left: 6,
                  right: 6,
                  top: "52%",
                  height: 3,
                  borderRadius: 2,
                  backgroundColor: DARK_MODE_TOKENS.red,
                  transformOrigin: "left center",
                  transform: `scaleX(${strikeP.toFixed(4)})`,
                  willChange: "transform",
                }}
              />
            </span>
            <span>bikin</span>
          </div>
          <div style={{ color: DARK_MODE_TOKENS.muted, fontWeight: 500 }}>
            desain kelihatan murahan.
          </div>
        </>
      );
    },
  },
  {
    id: "base-canvas",
    start: 95,
    end: 240,
    tag: "01 / BASE CANVAS",
    dotColor: DARK_MODE_TOKENS.ink,
    renderHeadline: () => (
      <>
        <div style={{ color: DARK_MODE_TOKENS.ink }}>Ganti hitam mati</div>
        <div style={{ color: DARK_MODE_TOKENS.muted, fontWeight: 500 }}>
          ke arang matte.
        </div>
      </>
    ),
  },
  {
    id: "text-contrast",
    start: 240,
    end: 390,
    tag: "02 / TEXT CONTRAST",
    dotColor: DARK_MODE_TOKENS.ink,
    renderHeadline: () => (
      <>
        <div style={{ color: DARK_MODE_TOKENS.ink }}>Turunkan putih silau</div>
        <div style={{ color: DARK_MODE_TOKENS.muted, fontWeight: 500 }}>
          biar mata tenang.
        </div>
      </>
    ),
  },
  {
    id: "surface-hairline",
    start: 390,
    end: 540,
    tag: "03 / SURFACE & HAIRLINE",
    dotColor: DARK_MODE_TOKENS.green,
    renderHeadline: () => (
      <>
        <div style={{ color: DARK_MODE_TOKENS.ink }}>
          Pisahkan layer pakai tonal,
        </div>
        <div style={{ color: DARK_MODE_TOKENS.muted, fontWeight: 500 }}>
          bukan garis tebal.
        </div>
      </>
    ),
  },
  {
    id: "compare",
    start: 540,
    end: 690,
    tag: "COMPARE  ·  HEX CHEAT SHEET",
    dotColor: DARK_MODE_TOKENS.ink,
    renderHeadline: () => (
      <>
        <div style={{ color: DARK_MODE_TOKENS.ink }}>
          Dark mode mahal itu tenang,
        </div>
        <div style={{ color: DARK_MODE_TOKENS.muted, fontWeight: 500 }}>
          bukan gelap pekat.
        </div>
      </>
    ),
  },
];

const SfxTrack: React.FC = () => (
  <>
    {REEL03_SFX_CUES.map((cue) => (
      <Audio
        key={cue.id}
        name={cue.id}
        src={staticFile(cue.src)}
        from={cue.from}
        volume={cue.volume}
      />
    ))}
  </>
);

/**
 * Pure GPU-composited Cross-Morph Headline Stack (Dark Matte Editorial):
 * Zero hard-swaps, zero layout jumps, zero text jitter.
 */
const CrossMorphHeader: React.FC<{ readonly frame: number }> = ({ frame }) => {
  const morphLen = 20;

  return (
    <div style={{ position: "relative", height: 192 }}>
      {HEADLINE_PHASES.map((phase) => {
        const isFirst = phase.start === 0;
        const enterStart = isFirst ? 0 : phase.start - 4;
        const exitStart = phase.end - 10;
        const exitEnd = phase.end + 10;

        if (frame < enterStart - 2 || frame > exitEnd + 2) return null;

        // Instant Hook (f0): start already visible (0.5 -> 1.0 in 12f) for ZERO dead air
        const enterP = isFirst
          ? interpolate(frame, [0, 12], [0.55, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.22, 1, 0.36, 1),
            })
          : smoothOut(frame, enterStart, enterStart + morphLen);

        const exitP = smoothOut(frame, exitStart, exitEnd);

        const opacity = enterP * (1 - exitP);
        if (opacity <= 0.002) return null;

        const ty = (1 - enterP) * (isFirst ? 10 : 11) - exitP * 9;
        const blur =
          !isFirst && enterP < 1
            ? (1 - enterP) * 3.5
            : exitP > 0
            ? exitP * 3.5
            : 0;

        return (
          <div
            key={phase.id}
            style={{
              position: "absolute",
              inset: 0,
              opacity,
              transform:
                ty !== 0
                  ? `translate3d(0px, ${ty.toFixed(2)}px, 0px)`
                  : undefined,
              filter: blur > 0.12 ? `blur(${blur.toFixed(2)}px)` : undefined,
              willChange: "transform, opacity",
            }}
          >
            {/* Quiet Mono Tag */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  backgroundColor: phase.dotColor,
                }}
              />
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  color: DARK_MODE_TOKENS.muted,
                }}
              >
                {phase.tag}
              </span>
            </div>

            {/* Clean Two-Tone Dark Matte Editorial Headline */}
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: phase.id === "hook" ? 44 : 43,
                fontWeight: 600,
                lineHeight: 1.18,
                letterSpacing: "-0.035em",
                maxWidth: 850,
              }}
            >
              {phase.renderHeadline(frame)}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const Reel03DarkMode: React.FC = () => {
  const frame = useCurrentFrame();

  // --- Persistent Hero UI Card (f0–540) ---
  // Instant entrance from f0 (starts at 0.55 opacity -> 1.0 by f12) for ZERO dead air, then rock-solid still!
  const cardEnterP = interpolate(frame, [0, 12], [0.55, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const cardExitToCompare = smoothOut(frame, 534, 556);
  const cardOpacity = cardEnterP * (1 - cardExitToCompare);
  const cardTy = (1 - cardEnterP) * 16 - cardExitToCompare * 14;
  const cardScale = interpolate(cardExitToCompare, [0, 1], [1, 0.96]);

  // --- Phase 4 (f540–690): Side-by-Side Compare + Cheat Sheet ---
  const compareEnter = smoothOut(frame, 540, 562);
  const compareExit = smoothOut(frame, 678, 698);
  const compareOpacity = compareEnter * (1 - compareExit);
  const compareExitTy = -compareExit * 14;

  // --- Phase 5 (f690–810): Outro Dark Matte (clean canvas, zero stray header divider) ---
  const outroOpacity = smoothOut(frame, 696, 728);
  const outroTy = (1 - outroOpacity) * 14;

  // Top hairline timeline progress (GPU scaleX, fades to 0 completely before Outro)
  const totalProgress = interpolate(frame, [0, REEL03_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headerBarOpacity = 1 - smoothOut(frame, 672, 688);
  const gridOpacity = (1 - smoothOut(frame, 676, 696)) * 0.55;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.canvas,
        overflow: "hidden",
      }}
    >
      {/* Clean 48kHz Stereo SFX Track (exact Reel 03 cues from public/sfx/manifest.json) */}
      <SfxTrack />

      {/* Ultra-subtle 1px Geist architectural grid (fades out cleanly before Outro) */}
      <GeistEditorialGrid opacity={gridOpacity} />

      {/* TOP SAFE-ZONE HEADER (top: 230px, left: 90px, width: 850px, right: 140px) */}
      <div
        style={{
          position: "absolute",
          top: REEL_SAFE.top,
          left: REEL_SAFE.left,
          width: REEL_SAFE.contentWidth,
          zIndex: 12,
        }}
      >
        {/* Minimal Hairline Timeline Progress — completely absent during Outro */}
        {headerBarOpacity > 0.002 && (
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 1,
              backgroundColor: DARK_MODE_TOKENS.hairline,
              marginBottom: 22,
              opacity: headerBarOpacity,
              willChange: "opacity",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: DARK_MODE_TOKENS.ink,
                transformOrigin: "left center",
                transform: `scaleX(${totalProgress.toFixed(4)})`,
                willChange: "transform",
              }}
            />
          </div>
        )}

        {/* Cross-Morph Editorial Headline Stack */}
        <CrossMorphHeader frame={frame} />
      </div>

      {/* PERSISTENT HERO UI CARD (f0–540, exact 850x610, zero hard-cut reset) */}
      {cardOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            left: REEL_SAFE.left,
            top: CARD_TOP,
            width: CARD_WIDTH,
            height: CARD_HEIGHT,
            opacity: cardOpacity,
            transform: `translate3d(0px, ${cardTy.toFixed(2)}px, 0px) scale(${cardScale.toFixed(4)})`,
            transformOrigin: "center center",
            willChange: "transform, opacity",
            zIndex: 8,
          }}
        >
          <DarkModePersistentCard
            frame={frame}
            width={CARD_WIDTH}
            height={CARD_HEIGHT}
          />
        </div>
      )}

      {/* PHASE 01 & 02 ONLY: 1-Row Diagnostic Swatch Pills below card (max 2 pills) */}
      <div
        style={{
          position: "absolute",
          left: REEL_SAFE.left,
          top: CARD_TOP + CARD_HEIGHT + 36,
          width: CARD_WIDTH,
          zIndex: 10,
        }}
      >
        <DarkModeSwatchBar frame={frame} width={CARD_WIDTH} />
      </div>

      {/* PHASE 4 (f540–690): SIDE-BY-SIDE COMPARE + HEX CODE CHEAT SHEET */}
      {compareOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            left: REEL_SAFE.left,
            top: 506,
            width: CARD_WIDTH,
            opacity: compareOpacity,
            transform:
              compareExitTy !== 0
                ? `translate3d(0px, ${compareExitTy.toFixed(2)}px, 0px)`
                : undefined,
            willChange: "transform, opacity",
            zIndex: 9,
          }}
        >
          <DarkModeCompare frame={frame} width={CARD_WIDTH} />
        </div>
      )}

      {/* PHASE 5 (f690–810): OUTRO DARK MATTE — BERSIH TOTAL (~42% vertical height) */}
      {outroOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            left: REEL_SAFE.left,
            top: 745,
            width: CARD_WIDTH,
            opacity: outroOpacity,
            transform: `translate3d(0px, ${outroTy.toFixed(2)}px, 0px)`,
            willChange: "transform, opacity",
            display: "flex",
            flexDirection: "column",
            gap: 30,
            zIndex: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <MonogramXD size={68} variant="dark" />
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 30,
                  fontWeight: 600,
                  letterSpacing: "-0.025em",
                  color: DARK_MODE_TOKENS.ink,
                }}
              >
                Xid Design
              </span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  color: "#B4B4B8",
                }}
              >
                REEL 003 / 2026
              </span>
            </div>
          </div>

          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 29,
              fontWeight: 400,
              letterSpacing: "-0.02em",
              lineHeight: 1.38,
              color: DARK_MODE_TOKENS.muted,
            }}
          >
            Save{" "}
            <span style={{ color: DARK_MODE_TOKENS.ink, fontWeight: 600 }}>
              hex code-nya
            </span>{" "}
            buat project dark mode berikutnya.
          </div>
        </div>
      )}

      {/* Ultra-subtle static SVG fractalNoise matte grain (opacity 0.022 <= 0.025) */}
      <DarkMatteGrainOverlay noiseId="reel03-main-grain" opacity={0.022} />
    </AbsoluteFill>
  );
};
