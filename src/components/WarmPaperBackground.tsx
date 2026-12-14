import React from "react";
import { WARM_PAPER } from "../theme";

type Props = {
  /** Unique filter ID so multiple mounted instances never collide in SVG defs. */
  readonly noiseId?: string;
  /** Paper grain opacity, strictly capped at <= 0.03 per Warm Paper Editorial spec. */
  readonly grainOpacity?: number;
  /** Optional custom horizontal fold Y position in px (defaults to 50% vertical center). */
  readonly horizontalFoldY?: number | string;
  /** Whether to draw the horizontal center paper fold crease (default true). */
  readonly showHorizontalFold?: boolean;
  /** Whether to draw the vertical center paper fold crease (default true). */
  readonly showVerticalFold?: boolean;
};

/**
 * Tactile Warm Paper Editorial backdrop (#EFECE6):
 * - 4-panel subtle archival paper fold creases (1px soft shadow + highlight hairline)
 * - Ultra-subtle static SVG fractalNoise paper fiber texture (opacity <= 0.03)
 * Zero animation, zero per-frame noise jitter, 100% deterministic.
 */
export const WarmPaperBackground: React.FC<Props> = ({
  noiseId = "warm-paper-fiber",
  grainOpacity = 0.026,
  horizontalFoldY = "50%",
  showHorizontalFold = true,
  showVerticalFold = true,
}) => {
  const safeGrain = Math.max(0, Math.min(0.03, grainOpacity));

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: WARM_PAPER.canvas,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {/* 4-Panel Paper Fold Creases */}
      {showVerticalFold && (
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: "50%",
            width: 18,
            transform: "translateX(-9px)",
            background:
              "linear-gradient(90deg, rgba(20,20,20,0) 0%, rgba(20,20,20,0.032) 44%, rgba(20,20,20,0.09) 48%, rgba(255,255,255,0.52) 53%, rgba(255,255,255,0.16) 62%, rgba(20,20,20,0) 100%)",
          }}
        />
      )}

      {showHorizontalFold && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: horizontalFoldY,
            height: 18,
            transform: "translateY(-9px)",
            background:
              "linear-gradient(180deg, rgba(20,20,20,0) 0%, rgba(20,20,20,0.03) 44%, rgba(20,20,20,0.085) 48%, rgba(255,255,255,0.52) 53%, rgba(255,255,255,0.16) 62%, rgba(20,20,20,0) 100%)",
          }}
        />
      )}

      {/* Subtle tactile static SVG fractalNoise paper texture (opacity <= 0.03) */}
      {safeGrain > 0.001 && (
        <svg
          width="100%"
          height="100%"
          style={{
            position: "absolute",
            inset: 0,
            opacity: safeGrain,
          }}
        >
          <defs>
            <filter id={noiseId} x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.78"
                numOctaves={3}
                seed={7}
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </defs>
          <rect width="100%" height="100%" filter={`url(#${noiseId})`} />
        </svg>
      )}
    </div>
  );
};
