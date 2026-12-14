import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, expProgress, snappySpring } from "../theme";
import { FONTS } from "../fonts";

type CounterProps = {
  readonly from: number;
  readonly to: number;
  readonly startFrame: number;
  readonly durationInFrames?: number;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly decimals?: number;
};

export const AnimatedCounter: React.FC<CounterProps> = ({
  from,
  to,
  startFrame,
  durationInFrames = 36,
  prefix = "",
  suffix = "",
  decimals = 0,
}) => {
  const frame = useCurrentFrame();
  const progress = expProgress(frame, startFrame, startFrame + durationInFrames);
  const current = from + (to - from) * progress;
  const formatted =
    decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();

  return (
    <span style={{ fontVariantNumeric: "tabular-nums" }}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

type CardProps = {
  readonly label: string;
  readonly value: React.ReactNode;
  readonly caption: string;
  readonly startFrame: number;
  readonly staggerIndex?: number;
  readonly accentBorder?: boolean;
  readonly style?: React.CSSProperties;
};

/**
 * Remocn-derived BentoMetricCard stripped of blue/purple glow & glassmorphism:
 * flat Dark Matte surface (#1E1E22) + crisp 1px border + damped spring settle.
 */
export const BentoMetricCard: React.FC<CardProps> = ({
  label,
  value,
  caption,
  startFrame,
  staggerIndex = 0,
  accentBorder = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = snappySpring(frame, fps, startFrame + staggerIndex * 6);
  const translateY = interpolate(enter, [0, 1], [18, 0]);

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: COLORS.surface,
        border: `1px solid ${accentBorder ? COLORS.borderStrong : COLORS.border}`,
        padding: "18px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        opacity: enter,
        translate: `0px ${translateY.toFixed(2)}px`,
        ...style,
      }}
    >
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 12,
          fontWeight: 500,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: COLORS.dim,
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: FONTS.sans,
          fontSize: 34,
          fontWeight: 600,
          letterSpacing: "-0.03em",
          lineHeight: 1.05,
          color: COLORS.ink,
        }}
      >
        {value}
      </span>
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 12,
          letterSpacing: "0.06em",
          color: COLORS.muted,
        }}
      >
        {caption}
      </span>
    </div>
  );
};
