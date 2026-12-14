import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { smoothOut } from "../theme";

type Props = {
  readonly startFrame?: number;
  readonly durationInFrames?: number;
  readonly staggerIndex?: number;
  readonly staggerFrames?: number;
  readonly blurPx?: number;
  readonly distance?: number;
  readonly style?: React.CSSProperties;
  readonly children: React.ReactNode;
};

/**
 * GPU-composited BlurReveal using Easing.bezier(0.22, 1, 0.36, 1):
 * translate3d + opacity + brief gaussian blur (0px at rest, zero layout jitter).
 */
export const BlurReveal: React.FC<Props> = ({
  startFrame = 0,
  durationInFrames = 26,
  staggerIndex = 0,
  staggerFrames = 5,
  blurPx = 6,
  distance = 12,
  style,
  children,
}) => {
  const frame = useCurrentFrame();

  const delay = startFrame + staggerIndex * staggerFrames;
  const progress = smoothOut(frame, delay, delay + durationInFrames);
  const opacity = interpolate(progress, [0, 0.7, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blur = (1 - progress) * blurPx;
  const translateY = (1 - progress) * distance;

  return (
    <div
      style={{
        opacity,
        transform: `translate3d(0px, ${translateY.toFixed(2)}px, 0px)`,
        filter: blur > 0.12 ? `blur(${blur.toFixed(2)}px)` : undefined,
        willChange: "transform, opacity",
        ...style,
      }}
    >
      {children}
    </div>
  );
};
