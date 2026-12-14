import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Audio } from "@remotion/media";
import { REEL_SAFE, smoothOut } from "./theme";
import { FONTS } from "./fonts";
import { REEL04_SFX_CUES } from "./sfxConfig";
import {
  FeedBrandSwatchPills,
  FeedCompareView,
  FeedPersistentStage,
  FeedTimelineMarkers,
  LIGHT_EDITORIAL,
  LightEditorialGrid,
  LightPaperGrainOverlay,
  MonogramXD,
} from "./components";

/**
 * VO-FIRST SYNC TIMING (tightened public/vo/reel04-vo-clean.wav @ 60fps):
 * - Clean tightened VO exact duration: 27.335s = 1640 frames (inter-beat gaps 0.32–0.33s)
 * - Clean Outro CTA landing hold: 0.665s = 40 frames (total Outro dwell = 3.70s)
 * - Total exact duration: 1680 frames (28.00s @ 60fps)
 */
export const REEL04_VO_FRAMES = 1640;
export const REEL04_BUFFER_FRAMES = 40;
export const REEL04_FRAMES = REEL04_VO_FRAMES + REEL04_BUFFER_FRAMES; // 1680f

// Beat boundaries locked directly to tightened inter-sentence pauses of reel04-vo-clean.wav
export const REEL04_BEATS = {
  beat1Start: 0,
  beat1End: 288, // 4.80s (pause 4.56s..4.89s before "Pertama")
  beat2Start: 288,
  beat2End: 578, // 9.63s (pause 9.40s..9.72s before "Kedua")
  beat3Start: 578,
  beat3End: 918, // 15.30s (pause 15.10s..15.42s before "Ketiga")
  beat4Start: 918,
  beat4End: 1262, // 21.03s (pause 20.86s..21.19s before "Feed yang rapi")
  beat5CompareStart: 1262,
  beat5CompareEnd: 1458, // 24.30s (pause 24.10s..24.43s before "Mau dirapiin")
  beat5OutroStart: 1458,
  beat5OutroEnd: REEL04_FRAMES, // 28.00s
} as const;

const FEED_MARKERS: FeedTimelineMarkers = {
  // Beat 1: fast 1px #141414 wiper peek right during "masih kayak gini" (~1.8s..3.1s)
  wiperStart: 108,
  wiperApex: 142,
  wiperHoldEnd: 152,
  wiperEnd: 186,
  // Beat 2: ZERO-DELAY color lock starts right at "Pertama" (f293 -> morph f294..f342)
  colorMorphStart: 294,
  colorMorphEnd: 342,
  // Beat 3: ZERO-DELAY type & space morph starts simultaneously with title at "Kedua" (f583 -> morph f580..f628)
  typeMorphStart: 580,
  typeMorphEnd: 628,
  // Beat 4: ZERO-DELAY checkerboard rhythm starts right at "Ketiga" (f925 -> morph f922..f972)
  rhythmMorphStart: 922,
  rhythmMorphEnd: 972,
  // Tilted ✓ COHESIVE stamp locks cleanly right when checkerboard completes (f976, shutter sync!)
  stampFrame: 976,
  // Smooth ease-in-out short scroll during "biar mata nyaman pas scroll" (f1152..f1244), landing intact at 0px
  scrollStart: 1148,
  scrollPeak: 1194,
  scrollEnd: 1244,
  beat4End: REEL04_BEATS.beat4End,
};

// Stage geometry strictly inside Safe Zone (top >= 220, bottom >= 380, left >= 90, right >= 130)
const STAGE_WIDTH = 580; // Centered inside 850px safe column (left=225px >= 90, right=275px >= 130)
const STAGE_HEIGHT = 809; // Exact pixel-fit for 88px profile header + 3x3 (175x219) 4:5 grid
const STAGE_LEFT =
  REEL_SAFE.left + Math.round((REEL_SAFE.contentWidth - STAGE_WIDTH) / 2); // 225px
const STAGE_TOP = 430; // 430 + 809 = 1239px

type HeadlinePhase = {
  readonly id: string;
  readonly start: number;
  readonly end: number;
  readonly tag: string;
  readonly dotColor: string;
  readonly linePrimary: string;
  readonly lineMuted: string;
};

const HEADLINE_PHASES: readonly HeadlinePhase[] = [
  {
    id: "hook",
    start: REEL04_BEATS.beat1Start,
    end: REEL04_BEATS.beat1End,
    tag: "FEED AUDIT",
    dotColor: LIGHT_EDITORIAL.red,
    linePrimary: "Produk bagus, tapi feed",
    lineMuted: "masih berantakan?",
  },
  {
    id: "color-system",
    start: REEL04_BEATS.beat2Start,
    end: REEL04_BEATS.beat2End,
    tag: "01 / COLOR SYSTEM",
    dotColor: LIGHT_EDITORIAL.brandRoast,
    linePrimary: "Kunci 3 warna",
    lineMuted: "utama saja.",
  },
  {
    id: "type-space",
    start: REEL04_BEATS.beat3Start,
    end: REEL04_BEATS.beat3End,
    tag: "02 / TYPE & SPACE",
    dotColor: LIGHT_EDITORIAL.ink,
    linePrimary: "Rapihin tipografi &",
    lineMuted: "beri ruang kosong.",
  },
  {
    id: "grid-rhythm",
    start: REEL04_BEATS.beat4Start,
    end: REEL04_BEATS.beat4End,
    tag: "03 / GRID RHYTHM",
    dotColor: LIGHT_EDITORIAL.green,
    linePrimary: "Atur ritme visual",
    lineMuted: "& informasi.",
  },
  {
    id: "compare",
    start: REEL04_BEATS.beat5CompareStart,
    end: REEL04_BEATS.beat5CompareEnd,
    tag: "BEFORE  →  AFTER",
    dotColor: LIGHT_EDITORIAL.ink,
    linePrimary: "Beda sistem,",
    lineMuted: "beda kelas.",
  },
];

type SubtitleCue = {
  readonly id: string;
  readonly start: number;
  readonly end: number;
  readonly line1: string;
  readonly line2?: string;
};

/**
 * Editorial Subtitles synced frame-by-frame to tightened reel04-vo-clean.wav (27.335s).
 * Max 2 crisp lines, strictly above bottom safe zone (>= 390px from bottom).
 */
const SUBTITLE_CUES: readonly SubtitleCue[] = [
  {
    id: "sub-1a",
    start: 2,
    end: 194,
    line1: "Produk bagus, tapi kalau feed",
    line2: "Instagram-nya masih kayak gini,",
  },
  {
    id: "sub-1b",
    start: 198,
    end: 276,
    line1: "calon pembeli langsung ragu.",
  },
  {
    id: "sub-2a",
    start: 290,
    end: 424,
    line1: "Pertama, kunci tiga warna utama aja,",
  },
  {
    id: "sub-2b",
    start: 428,
    end: 568,
    line1: "biar seluruh grid terasa satu identitas.",
  },
  {
    id: "sub-3a",
    start: 580,
    end: 760,
    line1: "Kedua, rapihin tipografi",
    line2: "dan kasih ruang kosong.",
  },
  {
    id: "sub-3b",
    start: 764,
    end: 908,
    line1: "Jangan biarin teks promo",
    line2: "nutupin produknya.",
  },
  {
    id: "sub-4a",
    start: 922,
    end: 1148,
    line1: "Ketiga, atur ritme selang-seling",
    line2: "antara visual produk dan informasi,",
  },
  {
    id: "sub-4b",
    start: 1152,
    end: 1254,
    line1: "biar mata nyaman pas scroll.",
  },
  {
    id: "sub-5a",
    start: 1268,
    end: 1448,
    line1: "Feed yang rapi bikin kualitas produk",
    line2: "langsung kelihatan.",
  },
  {
    id: "sub-5b",
    start: 1462,
    end: 1550,
    line1: "Mau dirapiin kayak gini?",
  },
  {
    id: "sub-5c",
    start: 1554,
    end: 1644,
    line1: "DM atau cek link di bio.",
  },
];

const AudioMixTrack: React.FC = () => (
  <>
    {/* Primary VO Anchor (volume 1.0, 48kHz stereo PCM, zero dead air at frame 0) */}
    <Audio
      name="reel04-vo-clean"
      src={staticFile("vo/reel04-vo-clean.wav")}
      from={0}
      volume={1.0}
    />

    {/* Crisp Transition SFX in breath pauses (volume 0.20–0.24, never competes with VO) */}
    {REEL04_SFX_CUES.map((cue) => (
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
 * Pure GPU-composited Cross-Morph Headline Stack (Light Editorial):
 * Zero hard-swaps, zero layout jumps, zero text jitter.
 */
const CrossMorphHeader: React.FC<{ readonly frame: number }> = ({ frame }) => {
  const morphLen = 18;

  return (
    <div style={{ position: "relative", height: 174 }}>
      {HEADLINE_PHASES.map((phase) => {
        const isFirst = phase.start === 0;
        const enterStart = isFirst ? 0 : phase.start - 4;
        const exitStart = phase.end - 10;
        const exitEnd = phase.end + 8;

        if (frame < enterStart - 2 || frame > exitEnd + 2) return null;

        // Instant Hook at f0 (0.6 -> 1.0 in 12f) for ZERO dead air
        const enterP = isFirst
          ? interpolate(frame, [0, 12], [0.6, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.22, 1, 0.36, 1),
            })
          : smoothOut(frame, enterStart, enterStart + morphLen);

        const exitP = smoothOut(frame, exitStart, exitEnd);

        const opacity = enterP * (1 - exitP);
        if (opacity <= 0.002) return null;

        const ty = (1 - enterP) * (isFirst ? 8 : 10) - exitP * 8;
        const blur =
          !isFirst && enterP < 1
            ? (1 - enterP) * 3.0
            : exitP > 0
            ? exitP * 3.0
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
                marginBottom: 14,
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
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  color: LIGHT_EDITORIAL.muted,
                }}
              >
                {phase.tag}
              </span>
            </div>

            {/* Crisp Two-Tone Light Editorial Headline */}
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: phase.id === "compare" ? 48 : 44,
                fontWeight: 600,
                lineHeight: 1.15,
                letterSpacing: "-0.035em",
                maxWidth: 850,
              }}
            >
              <div style={{ color: LIGHT_EDITORIAL.ink }}>
                {phase.linePrimary}
              </div>
              <div style={{ color: LIGHT_EDITORIAL.muted, fontWeight: 500 }}>
                {phase.lineMuted}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/**
 * Clean Editorial Subtitle Strip (mute-friendly, max 2 lines, strictly above bottom safe edge >= 390px).
 * Pure GPU opacity + gentle 4px translate3d glide, zero font-size animation.
 */
const EditorialSubtitleBar: React.FC<{ readonly frame: number }> = ({
  frame,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        left: REEL_SAFE.left,
        top: 1358,
        width: REEL_SAFE.contentWidth,
        height: 118, // Bottom edge = 1476px (444px clear from bottom >= 390px safe zone)
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 24,
      }}
    >
      {SUBTITLE_CUES.map((cue) => {
        if (frame < cue.start - 2 || frame > cue.end + 8) return null;

        const enterP = smoothOut(frame, cue.start, cue.start + 8);
        const exitP = smoothOut(frame, cue.end - 4, cue.end + 4);
        const opacity = enterP * (1 - exitP);
        if (opacity <= 0.002) return null;

        const ty = (1 - enterP) * 5 - exitP * 4;

        return (
          <div
            key={cue.id}
            style={{
              position: "absolute",
              maxWidth: 790,
              padding: "12px 24px",
              borderRadius: 12,
              backgroundColor: "rgba(255, 255, 255, 0.92)",
              border: `1px solid ${LIGHT_EDITORIAL.border}`,
              boxShadow: "0 8px 24px rgba(20, 20, 20, 0.06)",
              textAlign: "center",
              opacity,
              transform:
                ty !== 0
                  ? `translate3d(0px, ${ty.toFixed(2)}px, 0px)`
                  : undefined,
              willChange: "transform, opacity",
            }}
          >
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 27,
                fontWeight: 600,
                lineHeight: 1.32,
                letterSpacing: "-0.02em",
                color: LIGHT_EDITORIAL.ink,
              }}
            >
              <div>{cue.line1}</div>
              {cue.line2 && <div>{cue.line2}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const Reel04FeedSystem: React.FC = () => {
  const frame = useCurrentFrame();

  // --- Persistent 3x3 Feed Mockup (Beat 1 -> Beat 4, f0..f1262) ---
  // Instant entry at f0 (0.65 -> 1.0 in 12f) for ZERO dead air, then rock-solid still!
  const stageEnterP = interpolate(frame, [0, 12], [0.65, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const stageExitToCompare = smoothOut(
    frame,
    REEL04_BEATS.beat4End - 6,
    REEL04_BEATS.beat4End + 12
  );
  const stageOpacity = stageEnterP * (1 - stageExitToCompare);
  const stageTy = (1 - stageEnterP) * 14 - stageExitToCompare * 14;
  const stageScale = interpolate(stageExitToCompare, [0, 1], [1, 0.96]);

  // --- Beat 2 ONLY Helper: 3 Brand Swatch Pills below grid (f324..f576) ---
  const swatchEnter = smoothOut(frame, 322, 344);
  const swatchExit = smoothOut(
    frame,
    REEL04_BEATS.beat2End - 14,
    REEL04_BEATS.beat2End + 2
  );
  const swatchOpacity = swatchEnter * (1 - swatchExit);
  const swatchTy = (1 - swatchEnter) * 10 - swatchExit * 6;

  // --- Beat 5A: Side-by-Side Compare (f1262..f1458) ---
  const compareEnter = smoothOut(
    frame,
    REEL04_BEATS.beat5CompareStart + 2,
    REEL04_BEATS.beat5CompareStart + 20
  );
  const compareExit = smoothOut(
    frame,
    REEL04_BEATS.beat5CompareEnd - 12,
    REEL04_BEATS.beat5CompareEnd + 6
  );
  const compareOpacity = compareEnter * (1 - compareExit);
  const compareTy = (1 - compareEnter) * 12 - compareExit * 14;

  // --- Beat 5B: Centered Editorial CTA Card (f1458..f1680 — zero stray top divider!) ---
  const outroOpacity = smoothOut(
    frame,
    REEL04_BEATS.beat5OutroStart + 4,
    REEL04_BEATS.beat5OutroStart + 26
  );
  const outroTy = (1 - outroOpacity) * 16;
  const outroBtnP = smoothOut(
    frame,
    REEL04_BEATS.beat5OutroStart + 18,
    REEL04_BEATS.beat5OutroStart + 38
  );
  const outroBtnTy = (1 - outroBtnP) * 10;

  // Top hairline timeline progress (GPU scaleX, fades to 0 completely before Outro)
  const totalProgress = interpolate(frame, [0, REEL04_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headerBarOpacity =
    1 -
    smoothOut(
      frame,
      REEL04_BEATS.beat5CompareEnd - 16,
      REEL04_BEATS.beat5CompareEnd - 2
    );
  const gridOpacity =
    (1 -
      smoothOut(
        frame,
        REEL04_BEATS.beat5CompareEnd - 14,
        REEL04_BEATS.beat5CompareEnd + 4
      )) *
    0.72;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: LIGHT_EDITORIAL.canvas,
        overflow: "hidden",
      }}
    >
      {/* VO-FIRST Audio Mix (clean tightened VO @ 1.0 + crisp transition SFX @ 0.20–0.24) */}
      <AudioMixTrack />

      {/* Ultra-subtle 1px Light Editorial Grid (fades out cleanly before Outro) */}
      <LightEditorialGrid opacity={gridOpacity} />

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
              backgroundColor: LIGHT_EDITORIAL.border,
              marginBottom: 18,
              opacity: headerBarOpacity,
              willChange: "opacity",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: LIGHT_EDITORIAL.ink,
                transformOrigin: "left center",
                transform: `scaleX(${totalProgress.toFixed(4)})`,
                willChange: "transform",
              }}
            />
          </div>
        )}

        {/* Cross-Morph Headline Stack */}
        <CrossMorphHeader frame={frame} />
      </div>

      {/* PERSISTENT 3x3 IG FEED STAGE (Beat 1 -> Beat 4, exact 580x809, zero hard-cut resets) */}
      {stageOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            left: STAGE_LEFT,
            top: STAGE_TOP,
            width: STAGE_WIDTH,
            height: STAGE_HEIGHT,
            opacity: stageOpacity,
            transform: `translate3d(0px, ${stageTy.toFixed(2)}px, 0px) scale(${stageScale.toFixed(4)})`,
            transformOrigin: "center center",
            willChange: "transform, opacity",
            zIndex: 8,
          }}
        >
          <FeedPersistentStage
            frame={frame}
            width={STAGE_WIDTH}
            height={STAGE_HEIGHT}
            markers={FEED_MARKERS}
          />
        </div>
      )}

      {/* BEAT 2 ONLY: 3 Compact Brand Swatch Pills below Feed Mockup */}
      {swatchOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            left: REEL_SAFE.left,
            top: STAGE_TOP + STAGE_HEIGHT + 24,
            width: REEL_SAFE.contentWidth,
            zIndex: 10,
          }}
        >
          <FeedBrandSwatchPills opacity={swatchOpacity} ty={swatchTy} />
        </div>
      )}

      {/* BEAT 5A: SIDE-BY-SIDE COMPARE (✕ ACAK vs ✓ SISTEM, exact fixed height) */}
      {compareOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            left: REEL_SAFE.left,
            top: 492,
            width: REEL_SAFE.contentWidth,
            opacity: compareOpacity,
            transform:
              compareTy !== 0
                ? `translate3d(0px, ${compareTy.toFixed(2)}px, 0px)`
                : undefined,
            willChange: "transform, opacity",
            zIndex: 9,
          }}
        >
          <FeedCompareView width={REEL_SAFE.contentWidth} />
        </div>
      )}

      {/* BEAT 5B: CENTERED EDITORIAL CTA CARD (bold, proportional, converting) */}
      {outroOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            left: REEL_SAFE.left + 35,
            top: 656,
            width: REEL_SAFE.contentWidth - 70, // 780px centered inside 850px safe column
            opacity: outroOpacity,
            transform: `translate3d(0px, ${outroTy.toFixed(2)}px, 0px)`,
            willChange: "transform, opacity",
            backgroundColor: LIGHT_EDITORIAL.surface,
            border: `1px solid ${LIGHT_EDITORIAL.borderStrong}`,
            borderRadius: 24,
            boxShadow: "0 24px 64px rgba(20, 20, 20, 0.075)",
            padding: "64px 52px 58px 52px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 34,
            zIndex: 14,
          }}
        >
          {/* Top Brand Lockup: Crisp XD Monogram + Archive Tag */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
            }}
          >
            <MonogramXD size={78} variant="light" />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: "0.2em",
                color: LIGHT_EDITORIAL.muted,
                whiteSpace: "nowrap",
              }}
            >
              XID DESIGN · REEL 004 / 2026
            </span>
          </div>

          {/* Subtle Editorial Hairline Rule */}
          <div
            style={{
              width: 72,
              height: 1.5,
              backgroundColor: LIGHT_EDITORIAL.borderStrong,
            }}
          />

          {/* Bold Converting CTA Headline */}
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.035em",
              color: LIGHT_EDITORIAL.ink,
              maxWidth: 640,
            }}
          >
            <div>Mau feed brand lu</div>
            <div>naik kelas?</div>
          </div>

          {/* Action Pill Button + Sub-label */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
              marginTop: 6,
              opacity: outroBtnP,
              transform:
                outroBtnTy !== 0
                  ? `translate3d(0px, ${outroBtnTy.toFixed(2)}px, 0px)`
                  : undefined,
              willChange: "transform, opacity",
            }}
          >
            <div
              style={{
                height: 76,
                padding: "0 44px",
                borderRadius: 999,
                backgroundColor: LIGHT_EDITORIAL.ink,
                boxShadow: "0 12px 28px rgba(20, 20, 20, 0.18)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
                boxSizing: "border-box",
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 26,
                  fontWeight: 600,
                  letterSpacing: "-0.015em",
                  color: LIGHT_EDITORIAL.canvas,
                  whiteSpace: "nowrap",
                }}
              >
                DM @xiddesignn
              </span>
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 26,
                  fontWeight: 500,
                  color: LIGHT_EDITORIAL.canvas,
                  lineHeight: 1,
                }}
              >
                →
              </span>
            </div>

            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 14,
                fontWeight: 600,
                letterSpacing: "0.16em",
                color: LIGHT_EDITORIAL.muted,
                whiteSpace: "nowrap",
              }}
            >
              ATAU KLIK LINK PORTOFOLIO DI BIO
            </span>
          </div>
        </div>
      )}

      {/* MUTE-FRIENDLY EDITORIAL SUBTITLES (strictly above bottom safe zone >= 390px) */}
      <EditorialSubtitleBar frame={frame} />

      {/* Ultra-fine static paper grain (opacity 0.020 <= 0.022) */}
      <LightPaperGrainOverlay noiseId="reel04-main-grain" opacity={0.02} />
    </AbsoluteFill>
  );
};
