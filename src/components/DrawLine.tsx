import React from "react";
import { COLORS } from "../theme";

type Props = {
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
  readonly progress: number;
  readonly color?: string;
  readonly strokeWidth?: number;
  readonly arrowEnd?: boolean;
  readonly tickEnds?: boolean;
  readonly tickSize?: number;
  readonly dashed?: boolean;
};

/**
 * Deenukhan-derived procedural SVG path drawing via strokeDashoffset ONLY.
 * Designed exclusively for crisp architectural dimension lines, arrows, and wireframes.
 */
export const DrawLine: React.FC<Props> = ({
  x1,
  y1,
  x2,
  y2,
  progress,
  color = COLORS.borderStrong,
  strokeWidth = 1.25,
  arrowEnd = false,
  tickEnds = false,
  tickSize = 7,
  dashed = false,
}) => {
  const p = Math.max(0, Math.min(1, progress));
  if (p <= 0.001) return null;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy);
  if (length <= 0.01) return null;

  const ux = dx / length;
  const uy = dy / length;
  // Perpendicular unit vector
  const px = -uy;
  const py = ux;

  // Arrowhead geometry at (x2, y2)
  const arrowLen = 9;
  const arrowHalfW = 4.5;
  const ax1 = x2 - ux * arrowLen + px * arrowHalfW;
  const ay1 = y2 - uy * arrowLen + py * arrowHalfW;
  const ax2 = x2 - ux * arrowLen - px * arrowHalfW;
  const ay2 = y2 - uy * arrowLen - py * arrowHalfW;

  const endOpacity = p > 0.72 ? (p - 0.72) / 0.28 : 0;

  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? "5 4" : `${length}`}
        strokeDashoffset={dashed ? length * (1 - p) : length * (1 - p)}
        strokeLinecap="square"
      />

      {tickEnds && (
        <>
          <line
            x1={x1 - px * tickSize}
            y1={y1 - py * tickSize}
            x2={x1 + px * tickSize}
            y2={y1 + py * tickSize}
            stroke={color}
            strokeWidth={strokeWidth}
            opacity={Math.min(1, p * 3)}
          />
          <line
            x1={x2 - px * tickSize}
            y1={y2 - py * tickSize}
            x2={x2 + px * tickSize}
            y2={y2 + py * tickSize}
            stroke={color}
            strokeWidth={strokeWidth}
            opacity={endOpacity}
          />
        </>
      )}

      {arrowEnd && endOpacity > 0.01 && (
        <polyline
          points={`${ax1},${ay1} ${x2},${y2} ${ax2},${ay2}`}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="square"
          strokeLinejoin="miter"
          opacity={endOpacity}
        />
      )}
    </g>
  );
};
