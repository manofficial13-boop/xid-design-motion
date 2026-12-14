import React from "react";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Audio } from "@remotion/media";
import { COLORS, REEL_SAFE, smoothOut } from "./theme";
import { FONTS } from "./fonts";
import { REEL01_SFX_CUES } from "./sfxConfig";
import {
  DimensionGuides,
  DrawLine,
  EventCard,
  GeistEditorialGrid,
  HighlightSweep,
  MicroGrainOverlay,
  MonogramXD,
} from "./components";

export const REEL01_V2_FRAMES = 780; // 13.0 seconds @ 60fps

const CARD_WIDTH = REEL_SAFE.contentWidth; // 850px (left 90px, right 140px >= 130px)
const CARD_HEIGHT = 760;
const CARD_TOP = 520; // 520 + 760 = 1280 (250px clear above bottom safe edge 1530px)
const WIPE_LOCK_FRAME = 624; // Exact frame wipe reaches 100% AFTER (matches shutter SFX)

type HeadlinePhase = {
  readonly id: string;
  readonly start: number;
  readonly end: number;
  readonly tag: string;
  readonly linePrimary: string;
  readonly lineMutedPrefix?: string;
  readonly highlight?: string;
  readonly isHook?: boolean;
};

const HEADLINE_PHASES: readonly HeadlinePhase[] = [
  {
    id: "hook",
    start: 0,
    end: 115,
    tag: "001 / AUDIT",
    linePrimary: "Kenapa layout ini",
    lineMutedPrefix: "terasa ",
    highlight: "biasa aja?",
    isHook: true,
  },
  {
    id: "grid",
    start: 115,
    end: 250,
    tag: "01 / GRID",
    linePrimary: "Kunci semua elemen",
    lineMutedPrefix: "ke ",
    highlight: "satu sumbu kiri.",
  },
  {
    id: "hierarchy",
    start: 250,
    end: 390,
    tag: "02 / HIERARCHY",
    linePrimary: "Pisahkan skala judul",
    lineMutedPrefix: "dan ",
    highlight: "detail.",
  },
  {
    id: "space",
    start: 390,
    end: 530,
    tag: "03 / BREATHING ROOM",
    linePrimary: "Tenangkan warna.",
    lineMutedPrefix: "Buka ",
    highlight: "ruang napas.",
  },
  {
    id: "wipe",
    start: 530,
    end: 660,
    tag: "BEFORE  ·  AFTER",
    linePrimary: "Struktur yang sama.",
    lineMutedPrefix: "",
    highlight: "Ketenangan berbeda.",
  },
];

const SfxTrack: React.FC = () => (
  <>
    {REEL01_SFX_CUES.map((cue) => (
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
 * Pure GPU-composited Cross-Morph Headline Stack:
 * fades out previous headline while gliding next headline in via translate3d + opacity + subtle blur.
 * Zero hard-swaps, zero layout jumps, zero text jitter.
 */
const CrossMorphHeader: React.FC<{ readonly frame: number }> = ({ frame }) => {
  const morphLen = 20;

  return (
    <div style={{ position: "relative", height: 184 }}>
      {HEADLINE_PHASES.map((phase) => {
        const isFirst = phase.start === 0;
        const enterStart = isFirst ? 2 : phase.start;
        const exitStart = phase.end - 10;
        const exitEnd = phase.end + 10;

        if (frame < enterStart - 2 || frame > exitEnd + 2) return null;

        const enterP = smoothOut(frame, enterStart, enterStart + morphLen);
        const exitP = smoothOut(frame, exitStart, exitEnd);

        const opacity = enterP * (1 - exitP);
        if (opacity <= 0.002) return null;

        const ty = (1 - enterP) * 11 - exitP * 9;
        const blur =
          enterP < 1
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
                ty !== 0 ? `translate3d(0px, ${ty.toFixed(2)}px, 0px)` : undefined,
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
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  backgroundColor: COLORS.ink,
                }}
              />
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  color: COLORS.muted,
                }}
              >
                {phase.tag}
              </span>
            </div>

            {/* Clean Two-Tone Geist Editorial Headline */}
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: phase.isHook ? 50 : 42,
                fontWeight: 600,
                lineHeight: 1.15,
                letterSpacing: "-0.035em",
                maxWidth: 820,
              }}
            >
              <div style={{ color: COLORS.ink }}>{phase.linePrimary}</div>
              <div style={{ color: COLORS.muted, fontWeight: 500 }}>
                {phase.lineMutedPrefix}
                {phase.highlight && (
                  <HighlightSweep
                    startFrame={enterStart + 16}
                    durationInFrames={22}
                  >
                    {phase.highlight}
                  </HighlightSweep>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const Reel01Redesign: React.FC = () => {
  const frame = useCurrentFrame();

  // --- Phase 0: Hook Card Smooth Entrance (settles 100% still at f30 — NO slow micro-zoom!) ---
  const cardEnterP = smoothOut(frame, 0, 30);
  const hookY = (1 - cardEnterP) * 26;

  // Hook subtle 2 diagnostic tags (NO GRID · FLAT HIERARCHY) fade in then fade out before f115
  const hookTagsOpacity =
    frame < 115
      ? interpolate(frame, [24, 42, 92, 110], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const hookTagsY = (1 - smoothOut(frame, 24, 46)) * 8;

  // --- Phase 1: 01 / GRID (f115–250) ---
  const axisDraw = smoothOut(frame, 116, 150);
  const axisOpacity =
    frame >= 115 && frame < 248
      ? interpolate(frame, [115, 126, 218, 244], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const pGrid = smoothOut(frame, 134, 186);

  // --- Phase 2: 02 / HIERARCHY (f250–390) ---
  const pType = smoothOut(frame, 264, 320);

  // --- Phase 3: 03 / BREATHING ROOM (f390–530) ---
  const pSpace = smoothOut(frame, 400, 456);
  const dimDraw = smoothOut(frame, 426, 464);
  const dimOpacity =
    frame >= 424 && frame < 524
      ? interpolate(frame, [424, 438, 492, 520], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // --- Phase 4: BEFORE · AFTER WIPE (f530–660) ---
  // Smooth 12f dissolve into BEFORE (f530–542, zero harsh 1-frame flash), then
  // silky left-to-right wipe f544 -> f624 locking at 100% AFTER on exact shutter frame!
  const isWipePhase = frame >= 530 && frame < 660;
  const beforeFadeIn = isWipePhase ? smoothOut(frame, 530, 542) : 0;
  const wipePct = isWipePhase
    ? smoothOut(frame, 544, WIPE_LOCK_FRAME) * 100
    : 100;
  const wipeDividerOpacity = isWipePhase
    ? interpolate(
        frame,
        [538, 546, WIPE_LOCK_FRAME, WIPE_LOCK_FRAME + 14],
        [0, 1, 1, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }
      )
    : 0;

  // --- Phase 5: OUTRO CLEAN (f660–780) — persistent card glides calmly into frame, zero reset ---
  const pOutro = smoothOut(frame, 660, 706);
  const cardScale = interpolate(pOutro, [0, 1], [1, 0.74]);
  const cardTranslateY = hookY + interpolate(pOutro, [0, 1], [0, -110]);

  const outroOpacity = smoothOut(frame, 676, 708);
  const outroY = (1 - outroOpacity) * 12;

  // Subtle top hairline timeline progress (GPU scaleX, zero width animation)
  const totalProgress = interpolate(frame, [0, REEL01_V2_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.canvas,
        overflow: "hidden",
      }}
    >
      {/* Clean 48kHz SFX Track (sfx-xid-48k, shutter locked to exact wipe finish f624) */}
      <SfxTrack />

      {/* Ultra-Subtle 1px Geist Grid + '+' Crosshairs (opacity <= 0.08 feel) */}
      <GeistEditorialGrid opacity={0.85} />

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
        {/* Minimal hairline timeline progress */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 1,
            backgroundColor: COLORS.border,
            marginBottom: 22,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: COLORS.ink,
              transformOrigin: "left center",
              transform: `scaleX(${totalProgress.toFixed(4)})`,
              willChange: "transform",
            }}
          />
        </div>

        {/* Cross-Morph Headline Stack (fades out cleanly before Outro) */}
        <CrossMorphHeader frame={frame} />
      </div>

      {/* PERSISTENT HERO CARD STAGE (1 single card across entire 780f timeline, exact 850x760) */}
      <div
        style={{
          position: "absolute",
          left: REEL_SAFE.left,
          top: CARD_TOP,
          width: CARD_WIDTH,
          height: CARD_HEIGHT,
          opacity: cardEnterP,
          transform: `translate3d(0px, ${cardTranslateY.toFixed(2)}px, 0px) scale(${cardScale.toFixed(4)})`,
          transformOrigin: "center top",
          willChange: "transform, opacity",
          zIndex: 6,
        }}
      >
        {/* Subtle Editorial Showcase Frame (fades in smoothly during Outro) */}
        {pOutro > 0.002 && (
          <div
            style={{
              position: "absolute",
              inset: -24,
              border: `1px solid ${COLORS.border}`,
              backgroundColor: COLORS.surfaceSubtle,
              opacity: pOutro,
              pointerEvents: "none",
            }}
          />
        )}

        {isWipePhase ? (
          /* BEFORE · AFTER WIPE: exact identical 850x760 height & position */
          <div
            style={{
              position: "relative",
              width: CARD_WIDTH,
              height: CARD_HEIGHT,
            }}
          >
            {/* Persistent AFTER backing prevents any 1-frame pop when BEFORE dissolves in */}
            {beforeFadeIn < 0.999 && (
              <div style={{ position: "absolute", inset: 0 }}>
                <EventCard
                  pGrid={1}
                  pType={1}
                  pSpace={1}
                  width={CARD_WIDTH}
                  height={CARD_HEIGHT}
                />
              </div>
            )}

            {/* Base: Realistic BEFORE (smoothly dissolves in f530–542) */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: beforeFadeIn,
                willChange: "opacity",
              }}
            >
              <EventCard
                pGrid={0}
                pType={0}
                pSpace={0}
                width={CARD_WIDTH}
                height={CARD_HEIGHT}
              />
            </div>

            {/* GPU clip-path reveal: AFTER Dark Matte sweeping 0% -> 100% */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                clipPath: `inset(0 ${(100 - wipePct).toFixed(3)}% 0 0)`,
                willChange: "clip-path",
              }}
            >
              <EventCard
                pGrid={1}
                pType={1}
                pSpace={1}
                width={CARD_WIDTH}
                height={CARD_HEIGHT}
              />
            </div>

            {/* Minimal 1px Wipe Line + Quiet AFTER / BEFORE micro tags */}
            {wipeDividerOpacity > 0.002 && (
              <div
                style={{
                  position: "absolute",
                  top: -32,
                  bottom: -16,
                  left: 0,
                  width: 1.5,
                  backgroundColor: COLORS.ink,
                  opacity: wipeDividerOpacity,
                  transform: `translate3d(${((wipePct / 100) * CARD_WIDTH).toFixed(2)}px, 0px, 0px)`,
                  willChange: "transform, opacity",
                  zIndex: 20,
                }}
              >
                {wipePct > 14 && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      right: 10,
                      fontFamily: FONTS.mono,
                      fontSize: 12,
                      letterSpacing: "0.14em",
                      color: COLORS.ink,
                      backgroundColor: COLORS.canvas,
                      padding: "2px 6px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    AFTER
                  </div>
                )}
                {wipePct < 86 && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 10,
                      fontFamily: FONTS.mono,
                      fontSize: 12,
                      letterSpacing: "0.14em",
                      color: COLORS.muted,
                      backgroundColor: COLORS.canvas,
                      padding: "2px 6px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    BEFORE
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          /* CONTINUOUS 4-STATE GPU CROSS-MORPH */
          <EventCard
            pGrid={pGrid}
            pType={pType}
            pSpace={pSpace}
            width={CARD_WIDTH}
            height={CARD_HEIGHT}
          />
        )}
      </div>

      {/* HOOK ONLY: 2 ultra-short quiet diagnostic labels (fade in then fade out cleanly) */}
      {hookTagsOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            left: REEL_SAFE.left,
            top: CARD_TOP + CARD_HEIGHT + 30,
            display: "flex",
            alignItems: "center",
            gap: 16,
            opacity: hookTagsOpacity,
            transform: `translate3d(0px, ${hookTagsY.toFixed(2)}px, 0px)`,
            willChange: "transform, opacity",
            zIndex: 10,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 13,
              letterSpacing: "0.14em",
              color: COLORS.muted,
              border: `1px solid ${COLORS.border}`,
              padding: "6px 12px",
            }}
          >
            NO GRID
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 13,
              letterSpacing: "0.14em",
              color: COLORS.muted,
              border: `1px solid ${COLORS.border}`,
              padding: "6px 12px",
            }}
          >
            FLAT HIERARCHY
          </span>
        </div>
      )}

      {/* STEP 01 ONLY: 1px Procedural SVG Left Axis (AXIS X) — fades out cleanly once done */}
      {axisOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            opacity: axisOpacity,
            willChange: "opacity",
            zIndex: 14,
          }}
        >
          <svg
            width={REEL_SAFE.width}
            height={REEL_SAFE.height}
            style={{ position: "absolute", inset: 0 }}
          >
            <DrawLine
              x1={REEL_SAFE.left}
              y1={CARD_TOP - 28}
              x2={REEL_SAFE.left}
              y2={CARD_TOP + CARD_HEIGHT + 24}
              progress={axisDraw}
              color={COLORS.ink}
              strokeWidth={1}
              tickEnds
              tickSize={7}
            />
          </svg>
          <div
            style={{
              position: "absolute",
              left: REEL_SAFE.left + 12,
              top: CARD_TOP - 32,
              fontFamily: FONTS.mono,
              fontSize: 12,
              letterSpacing: "0.16em",
              color: COLORS.ink,
              opacity: axisDraw,
            }}
          >
            AXIS X
          </div>
        </div>
      )}

      {/* STEP 03 ONLY: Brief 48px Architectural Dimension Guide — fades out completely */}
      <DimensionGuides
        opacity={dimOpacity}
        drawProgress={dimDraw}
        cardTop={CARD_TOP}
        cardHeight={CARD_HEIGHT}
      />

      {/* PHASE 5: OUTRO CLEAN (XD Monogram + 001 / 2026 + 1 quiet line, zero clutter) */}
      {outroOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            left: REEL_SAFE.left,
            top: 1030,
            width: CARD_WIDTH,
            opacity: outroOpacity,
            transform: `translate3d(0px, ${outroY.toFixed(2)}px, 0px)`,
            willChange: "transform, opacity",
            display: "flex",
            flexDirection: "column",
            gap: 28,
            zIndex: 12,
          }}
        >
          <div
            style={{
              width: "100%",
              height: 1,
              backgroundColor: COLORS.border,
            }}
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <MonogramXD size={62} />
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                <span
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 28,
                    fontWeight: 600,
                    letterSpacing: "-0.025em",
                    color: COLORS.ink,
                  }}
                >
                  Xid Design
                </span>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 14,
                    letterSpacing: "0.18em",
                    color: COLORS.muted,
                  }}
                >
                  001 / 2026
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 28,
              fontWeight: 400,
              letterSpacing: "-0.015em",
              color: COLORS.muted,
            }}
          >
            Save buat referensi layout.
          </div>
        </div>
      )}

      {/* Ultra-light static matte texture (opacity 0.02 <= 0.04) */}
      <MicroGrainOverlay opacity={0.02} />
    </AbsoluteFill>
  );
};
