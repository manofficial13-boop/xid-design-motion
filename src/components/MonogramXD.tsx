import React from "react";
import { COLORS, WARM_PAPER } from "../theme";
import { FONTS } from "../fonts";

type Props = {
  readonly size?: number;
  readonly variant?: "dark" | "paper" | "light";
};

export const MonogramXD: React.FC<Props> = ({
  size = 64,
  variant = "dark",
}) => {
  const isPaper = variant === "paper";
  const isLight = variant === "light";
  const borderColor = isLight
    ? "#141414"
    : isPaper
    ? WARM_PAPER.ink
    : COLORS.borderStrong;
  const bgColor = isLight
    ? "#FFFFFF"
    : isPaper
    ? WARM_PAPER.surface
    : COLORS.surface;
  const inkColor = isLight
    ? "#141414"
    : isPaper
    ? WARM_PAPER.ink
    : COLORS.ink;
  const cornerColor = isLight
    ? "#6E6E73"
    : isPaper
    ? WARM_PAPER.muted
    : COLORS.muted;

  return (
    <div
      style={{
        width: size,
        height: size,
        border:
          isPaper || isLight
            ? `1.5px solid ${borderColor}`
            : `1px solid ${borderColor}`,
        backgroundColor: bgColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        boxSizing: "border-box",
      }}
    >
      {/* Subtle Swiss corner hairlines */}
      <div
        style={{
          position: "absolute",
          top: 5,
          left: 5,
          width: 6,
          height: 1,
          backgroundColor: cornerColor,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 5,
          right: 5,
          width: 6,
          height: 1,
          backgroundColor: cornerColor,
        }}
      />
      <span
        style={{
          fontFamily: FONTS.sans,
          fontSize: Math.round(size * 0.4),
          fontWeight: 600,
          letterSpacing: "-0.05em",
          color: inkColor,
          lineHeight: 1,
        }}
      >
        XD
      </span>
    </div>
  );
};
