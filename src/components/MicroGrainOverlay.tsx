import React from "react";

type Props = {
  /** Strictly capped at <= 0.04 so matte texture stays subtle & H.264 size stays lean. */
  readonly opacity?: number;
};

/**
 * Ultra-lightweight static SVG <pattern> matte micro-grain overlay.
 * Zero feTurbulence CPU overhead, zero background-image warnings, and lean H.264 bitrate.
 */
export const MicroGrainOverlay: React.FC<Props> = ({ opacity = 0.025 }) => {
  const safeOpacity = Math.max(0, Math.min(0.04, opacity));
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
        <pattern
          id="xid-dot-grain"
          width="48"
          height="48"
          patternUnits="userSpaceOnUse"
        >
          <g fill="#F4F4F2">
            <rect x="2" y="5" width="1" height="1" opacity="0.7" />
            <rect x="11" y="2" width="1" height="1" opacity="0.45" />
            <rect x="23" y="7" width="1" height="1" opacity="0.6" />
            <rect x="37" y="4" width="1" height="1" opacity="0.5" />
            <rect x="44" y="11" width="1" height="1" opacity="0.7" />
            <rect x="7" y="15" width="1" height="1" opacity="0.55" />
            <rect x="18" y="19" width="1" height="1" opacity="0.65" />
            <rect x="29" y="14" width="1" height="1" opacity="0.45" />
            <rect x="41" y="22" width="1" height="1" opacity="0.6" />
            <rect x="4" y="27" width="1" height="1" opacity="0.5" />
            <rect x="14" y="31" width="1" height="1" opacity="0.7" />
            <rect x="26" y="28" width="1" height="1" opacity="0.55" />
            <rect x="35" y="33" width="1" height="1" opacity="0.65" />
            <rect x="46" y="37" width="1" height="1" opacity="0.5" />
            <rect x="9" y="42" width="1" height="1" opacity="0.6" />
            <rect x="21" y="45" width="1" height="1" opacity="0.45" />
            <rect x="32" y="41" width="1" height="1" opacity="0.7" />
            <rect x="43" y="46" width="1" height="1" opacity="0.55" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#xid-dot-grain)" />
    </svg>
  );
};
