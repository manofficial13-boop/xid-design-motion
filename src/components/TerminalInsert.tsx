import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, snappySpring } from "../theme";
import { FONTS } from "../fonts";

type Props = {
  readonly command: string;
  readonly status?: string;
  readonly statusTone?: "ink" | "muted" | "warn";
  readonly startFrame: number;
  readonly typingFrames?: number;
  readonly opacity?: number;
  readonly style?: React.CSSProperties;
};

/**
 * Liamrjohnston-derived minimalist editorial terminal/metadata bar
 * styled strictly in Xid Dark Matte (#161619 surface, 1px hairline border).
 */
export const TerminalInsert: React.FC<Props> = ({
  command,
  status,
  statusTone = "muted",
  startFrame,
  typingFrames = 32,
  opacity = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);
  const enter = snappySpring(frame, fps, startFrame);
  const chars = Math.floor(
    interpolate(localFrame, [4, 4 + typingFrames], [0, command.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const doneTyping = chars >= command.length;
  const statusOpacity = interpolate(
    localFrame,
    [typingFrames + 2, typingFrames + 12],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const cursorVisible = !doneTyping || Math.floor(localFrame / 18) % 2 === 0;

  const statusColor =
    statusTone === "ink"
      ? COLORS.ink
      : statusTone === "warn"
      ? "#D6B98C"
      : COLORS.muted;

  return (
    <div
      style={{
        opacity: enter * opacity,
        translate: `0px ${((1 - enter) * 10).toFixed(2)}px`,
        backgroundColor: COLORS.surfaceSubtle,
        border: `1px solid ${COLORS.border}`,
        padding: "14px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        fontFamily: FONTS.mono,
        fontSize: 15,
        letterSpacing: "0.04em",
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          minWidth: 0,
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ color: COLORS.dim }}>$</span>
        <span style={{ color: COLORS.ink }}>{command.slice(0, chars)}</span>
        <span
          style={{
            display: "inline-block",
            width: 7,
            height: 15,
            backgroundColor: COLORS.muted,
            opacity: cursorVisible ? 0.85 : 0,
          }}
        />
      </div>

      {status && (
        <span
          style={{
            color: statusColor,
            fontSize: 13,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            opacity: statusOpacity,
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          {status}
        </span>
      )}
    </div>
  );
};
