import React from "react";
import { useCurrentFrame } from "remotion";
import { COLORS, WARM_PAPER, smoothOut } from "../theme";

type Props = {
  readonly startFrame: number;
  readonly durationInFrames?: number;
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
  /** "dark" (default, Reel 01 Dark Matte) or "paper" (Warm Paper stabilo clip-path wipe). */
  readonly variant?: "dark" | "paper";
  /** Optional override color for paper stabilo sweep (defaults to #E5C85C). */
  readonly highlightColor?: string;
};

/**
 * GPU-composited editorial HighlightSweep:
 * - "dark": warm-subtle matte highlight tint + hairline underline sweeping via scaleX.
 * - "paper": tactile muted stabilo (#E5C85C) sweeping smoothly behind keyword via clip-path.
 */
export const HighlightSweep: React.FC<Props> = ({
  startFrame,
  durationInFrames = 24,
  children,
  style,
  variant = "dark",
  highlightColor = WARM_PAPER.highlight,
}) => {
  const frame = useCurrentFrame();
  const progress = smoothOut(frame, startFrame, startFrame + durationInFrames);

  if (variant === "paper") {
    const rightInset = ((1 - progress) * 100).toFixed(3);
    return (
      <span
        style={{
          position: "relative",
          display: "inline-block",
          padding: "0 8px",
          margin: "0 -4px",
          color: WARM_PAPER.ink,
          ...style,
        }}
      >
        <span
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "8%",
            bottom: "2%",
            backgroundColor: highlightColor,
            opacity: 0.82,
            borderRadius: 2,
            clipPath: `inset(0 ${rightInset}% 0 0)`,
            willChange: "clip-path",
            zIndex: 0,
            pointerEvents: "none",
          }}
        />
        <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
      </span>
    );
  }

  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        padding: "0 8px",
        margin: "0 -4px",
        color: COLORS.ink,
        ...style,
      }}
    >
      <span
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 2,
          bottom: 2,
          backgroundColor: COLORS.highlightFill,
          borderBottom: `1.5px solid ${COLORS.highlightRule}`,
          transformOrigin: "left center",
          transform: `scaleX(${progress.toFixed(4)})`,
          willChange: "transform",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
    </span>
  );
};
