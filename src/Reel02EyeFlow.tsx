import React from "react";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Audio } from "@remotion/media";
import { REEL_SAFE, WARM_PAPER, smoothOut } from "./theme";
import { FONTS } from "./fonts";
import { REEL02_SFX_CUES } from "./sfxConfig";
import {
  EyeFlowCard,
  EyeFlowCompare,
  HighlightSweep,
  MonogramXD,
  WarmPaperBackground,
} from "./components";

export const REEL02_FRAMES = 855; // 14.25 seconds @ 60fps

const CARD_WIDTH = REEL_SAFE.contentWidth; // 850px (left 90px, right 140px >= 130px)
const CARD_HEIGHT = 760;
const CARD_TOP = 516; // 516 + 760 = 1276px (254px clear above bottom safe edge 1530px)

type HeadlinePhase = {
  readonly id: string;
  readonly start: number;
  readonly end: number;
  readonly tag: string;
  readonly dotColor: string;
  readonly renderHeadline: (enterStart: number) => React.ReactNode;
};

const HEADLINE_PHASES: readonly HeadlinePhase[] = [
  {
    id: "hook",
    start: 0,
    end: 85,
    tag: "002 / EYE FLOW",
    dotColor: WARM_PAPER.ink,
    renderHeadline: () => (
      <>
        <div style={{ color: WARM_PAPER.ink }}>
          Mata manusia{" "}
          <HighlightSweep
            variant="paper"
            highlightColor={WARM_PAPER.highlight}
            startFrame={24}
            durationInFrames={22}
          >
            nggak baca
          </HighlightSweep>
        </div>
        <div style={{ color: WARM_PAPER.muted, fontWeight: 500 }}>
          desain dari atas ke bawah.
        </div>
      </>
    ),
  },
  {
    id: "no-hierarchy",
    start: 85,
    end: 265,
    tag: "01 / TANPA HIERARKI",
    dotColor: WARM_PAPER.terracotta,
    renderHeadline: () => (
      <>
        <div style={{ color: WARM_PAPER.ink }}>Kalau semua sama besar,</div>
        <div style={{ color: WARM_PAPER.muted, fontWeight: 500 }}>
          mata tersesat.
        </div>
      </>
    ),
  },
  {
    id: "the-shift",
    start: 265,
    end: 395,
    tag: "THE SHIFT",
    dotColor: WARM_PAPER.ink,
    renderHeadline: () => (
      <>
        <div style={{ color: WARM_PAPER.ink }}>Mata selalu mencari</div>
        <div style={{ color: WARM_PAPER.muted, fontWeight: 500 }}>
          kontras paling kuat dulu.
        </div>
      </>
    ),
  },
  {
    id: "guided-flow",
    start: 395,
    end: 615,
    tag: "02 / GUIDED FLOW",
    dotColor: WARM_PAPER.olive,
    renderHeadline: () => (
      <>
        <div style={{ color: WARM_PAPER.ink }}>Atur skala, kamu</div>
        <div style={{ color: WARM_PAPER.muted, fontWeight: 500 }}>
          mengatur arah pandang.
        </div>
      </>
    ),
  },
  {
    id: "compare",
    start: 615,
    end: 735,
    tag: "COMPARE  ·  BEFORE / AFTER",
    dotColor: WARM_PAPER.ink,
    renderHeadline: (enterStart) => (
      <>
        <div style={{ color: WARM_PAPER.ink }}>
          Desain yang baik tidak memaksa.
        </div>
        <div style={{ color: WARM_PAPER.muted, fontWeight: 500 }}>
          Ia{" "}
          <HighlightSweep
            variant="paper"
            highlightColor={WARM_PAPER.highlight}
            startFrame={enterStart + 18}
            durationInFrames={22}
          >
            menuntun.
          </HighlightSweep>
        </div>
      </>
    ),
  },
];

const SfxTrack: React.FC = () => (
  <>
    {REEL02_SFX_CUES.map((cue) => (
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
 * Pure GPU-composited Cross-Morph Headline Stack (Warm Paper Editorial):
 * Zero hard-swaps, zero layout shifts, zero slow micro-zoom.
 */
const CrossMorphHeader: React.FC<{ readonly frame: number }> = ({ frame }) => {
  const morphLen = 20;

  return (
    <div style={{ position: "relative", height: 190 }}>
      {HEADLINE_PHASES.map((phase) => {
        const isFirst = phase.start === 0;
        const enterStart = isFirst ? 2 : phase.start - 4;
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
                marginBottom: 18,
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
                  color: WARM_PAPER.muted,
                }}
              >
                {phase.tag}
              </span>
            </div>

            {/* Clean Two-Tone Editorial Headline */}
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: phase.id === "hook" ? 45 : 43,
                fontWeight: 600,
                lineHeight: 1.18,
                letterSpacing: "-0.035em",
                maxWidth: 850,
              }}
            >
              {phase.renderHeadline(enterStart)}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const Reel02EyeFlow: React.FC = () => {
  const frame = useCurrentFrame();

  // --- Persistent Central Layout Card (f0–637) ---
  // Smooth calm entrance f4..f28, then rock-solid stationary (zero micro-zoom!)
  const cardEnterP = smoothOut(frame, 4, 28);
  const cardExitToCompare = smoothOut(frame, 615, 637);
  const cardOpacity = cardEnterP * (1 - cardExitToCompare);
  const cardTy = (1 - cardEnterP) * 24 - cardExitToCompare * 14;
  const cardScale = interpolate(cardExitToCompare, [0, 1], [1, 0.96]);

  // Phase 2 (THE SHIFT, f265–395): 2-Layer Cross-Morph from Flat 4-Block -> 3-Level Hierarchy
  const pShift = smoothOut(frame, 277, 329);

  // --- Phase 4 (f615–735): Compare Side-by-Side (Exact Fixed Height Mini-Canvases) ---
  const compareEnter = smoothOut(frame, 619, 641);
  const compareExit = smoothOut(frame, 729, 751);
  const compareOpacity = compareEnter * (1 - compareExit);
  const compareExitTy = -compareExit * 14;

  // --- Phase 5 (f735–855): Outro Warm Paper ---
  const outroOpacity = smoothOut(frame, 745, 779);
  const outroTy = (1 - outroOpacity) * 14;

  // Minimal top hairline timeline progress (GPU scaleX, fades out completely to 0 before Outro)
  const totalProgress = interpolate(frame, [0, REEL02_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headerBarOpacity = 1 - smoothOut(frame, 725, 747);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: WARM_PAPER.canvas,
        overflow: "hidden",
      }}
    >
      {/* 48kHz Stereo SFX Track (exact cue sync from public/sfx/manifest.json) */}
      <SfxTrack />

      {/* Warm Bone Paper (#EFECE6) + 4-Panel Paper Fold Creases + Subtle fractalNoise (<= 0.03) */}
      <WarmPaperBackground
        noiseId="reel02-paper-grain"
        grainOpacity={0.026}
      />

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
        {/* Minimal Hairline Timeline Progress (completely hidden during Outro) */}
        {headerBarOpacity > 0.002 && (
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 1,
              backgroundColor: WARM_PAPER.border,
              marginBottom: 22,
              opacity: headerBarOpacity,
              willChange: "opacity",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: WARM_PAPER.ink,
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

      {/* PERSISTENT HERO LAYOUT CANVAS (f0–682, exact 850x760, zero hard-cut reset) */}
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
          <EyeFlowCard
            frame={frame}
            pShift={pShift}
            width={CARD_WIDTH}
            height={CARD_HEIGHT}
          />
        </div>
      )}

      {/* PHASE 4: CLEAN SIDE-BY-SIDE COMPARE (f660–780, exact fixed-height mini-canvases) */}
      {compareOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            left: REEL_SAFE.left,
            top: 536,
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
          <EyeFlowCompare frame={frame} width={CARD_WIDTH} />
        </div>
      )}

      {/* PHASE 5: OUTRO WARM PAPER (f735–855 — centered ~42% height, zero stray top line) */}
      {outroOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            left: REEL_SAFE.left,
            top: 740,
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
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <MonogramXD size={68} variant="paper" />
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <span
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 30,
                    fontWeight: 600,
                    letterSpacing: "-0.025em",
                    color: WARM_PAPER.ink,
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
                    color: "#383530",
                  }}
                >
                  REEL 002 / 2026
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 30,
              fontWeight: 400,
              letterSpacing: "-0.02em",
              lineHeight: 1.35,
              color: WARM_PAPER.muted,
            }}
          >
            Save biar layout berikutnya lebih{" "}
            <span style={{ color: WARM_PAPER.ink, fontWeight: 600 }}>
              terarah.
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
