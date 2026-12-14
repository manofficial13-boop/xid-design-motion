import React from "react";
import { COLORS, REEL_SAFE } from "../theme";

type SafeBox = {
  readonly left: number;
  readonly top: number;
  readonly contentWidth: number;
  readonly contentHeight: number;
};

type Props = {
  /** Keep overall visual grid opacity <= 0.08 feel; 1.0 uses COLORS.gridLine (0.045 alpha). */
  readonly opacity?: number;
  readonly columns?: number;
  readonly horizontalOffsets?: readonly number[];
  readonly safeBox?: SafeBox;
};

/**
 * Ultra-subtle 1px Geist architectural hairline grid with faint '+' crosshairs
 * at key intersections. Static GPU-friendly layer with zero visual clutter.
 */
export const GeistEditorialGrid: React.FC<Props> = ({
  opacity = 1,
  columns = 4,
  horizontalOffsets = [0, 260, 640, 1020, 1300],
  safeBox = {
    left: REEL_SAFE.left,
    top: REEL_SAFE.top,
    contentWidth: REEL_SAFE.contentWidth,
    contentHeight: REEL_SAFE.contentHeight,
  },
}) => {
  if (opacity <= 0.001) return null;

  const colWidth = safeBox.contentWidth / columns;
  const verticalLines = Array.from({ length: columns + 1 }, (_, i) =>
    Math.round(safeBox.left + i * colWidth)
  );
  const horizontalLines = horizontalOffsets.map((off) => safeBox.top + off);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
      }}
    >
      {/* Ultra-thin 1px vertical hairlines (0.045 alpha <= 0.08) */}
      {verticalLines.map((x) => (
        <div
          key={`v-${x}`}
          style={{
            position: "absolute",
            left: x,
            top: safeBox.top,
            width: 1,
            height: safeBox.contentHeight,
            backgroundColor: COLORS.gridLine,
          }}
        />
      ))}

      {/* Ultra-thin 1px horizontal hairlines */}
      {horizontalLines.map((y) => (
        <div
          key={`h-${y}`}
          style={{
            position: "absolute",
            left: safeBox.left,
            top: y,
            width: safeBox.contentWidth,
            height: 1,
            backgroundColor: COLORS.gridLine,
          }}
        />
      ))}

      {/* Subtle '+' intersection crosshairs on outer & alternating nodes */}
      {verticalLines.map((x, xi) =>
        horizontalLines.map((y, yi) => {
          if ((xi + yi) % 2 !== 0 && xi !== 0 && xi !== columns) return null;
          return (
            <div
              key={`cross-${x}-${y}`}
              style={{
                position: "absolute",
                left: x - 5,
                top: y - 5,
                width: 11,
                height: 11,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  width: 7,
                  height: 1,
                  backgroundColor: COLORS.gridCrosshair,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  width: 1,
                  height: 7,
                  backgroundColor: COLORS.gridCrosshair,
                }}
              />
            </div>
          );
        })
      )}
    </div>
  );
};
