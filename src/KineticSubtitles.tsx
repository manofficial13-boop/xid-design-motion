import React, { useMemo } from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "./fonts";

export type SubtitleWord = {
  readonly word: string;
  readonly start: number;
  readonly end: number;
};

type SubtitlePhrase = {
  readonly words: readonly SubtitleWord[];
  readonly start: number;
  readonly end: number;
};

export type KineticSubtitlesProps = {
  readonly subtitles: readonly SubtitleWord[];
};

const SUBTITLE_COLORS = {
  active: "#F4F4F2",
  inactive: "#8A8A8E",
  surface: "rgba(20, 20, 20, 0.88)",
  border: "#1E1E22",
} as const;

const SENTENCE_END_RE = /[.?!:]$/;
const CLAUSE_END_RE = /[,;—]$/;

/**
 * Group word timestamps into crisp 3-4 word editorial phrases,
 * respecting natural sentence and clause boundaries.
 */
function groupIntoPhrases(
  subtitles: readonly SubtitleWord[]
): readonly SubtitlePhrase[] {
  const phrases: SubtitlePhrase[] = [];
  let bucket: SubtitleWord[] = [];

  const flush = () => {
    if (bucket.length === 0) return;
    phrases.push({
      words: bucket,
      start: bucket[0].start,
      end: bucket[bucket.length - 1].end,
    });
    bucket = [];
  };

  for (let i = 0; i < subtitles.length; i++) {
    const item = subtitles[i];
    bucket.push(item);

    const isSentenceEnd = SENTENCE_END_RE.test(item.word);
    const isClauseEnd = CLAUSE_END_RE.test(item.word);
    const remaining = subtitles.length - 1 - i;

    if (bucket.length >= 4) {
      flush();
    } else if (bucket.length >= 3 && (isSentenceEnd || isClauseEnd)) {
      flush();
    } else if (bucket.length >= 2 && isSentenceEnd) {
      flush();
    } else if (bucket.length === 3 && remaining === 2) {
      // Avoid leaving a 1-word orphan on the next phrase
      flush();
    }
  }

  flush();
  return phrases;
}

/**
 * KineticSubtitles:
 * - Renders 3-4 word phrases inside the bottom safe zone (bottom: 420px, marginX: 90px)
 * - Currently spoken word highlights automatically in #F4F4F2 bold; inactive words stay #8A8A8E
 * - Zero horizontal reflow jitter via locked bold-width wrapper per word
 */
export const KineticSubtitles: React.FC<KineticSubtitlesProps> = ({
  subtitles,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  const phrases = useMemo(() => groupIntoPhrases(subtitles), [subtitles]);

  if (phrases.length === 0) {
    return null;
  }

  // Locate active phrase (allows slight carry-over across micro-gaps until next phrase starts)
  let activePhraseIndex = -1;
  for (let i = 0; i < phrases.length; i++) {
    const phrase = phrases[i];
    const nextPhrase = phrases[i + 1];
    const windowEnd = nextPhrase
      ? Math.min(nextPhrase.start, phrase.end + 0.35)
      : phrase.end + 0.45;

    if (currentTime >= phrase.start - 0.04 && currentTime <= windowEnd) {
      activePhraseIndex = i;
      break;
    }
  }

  if (activePhraseIndex === -1) {
    return null;
  }

  const activePhrase = phrases[activePhraseIndex];
  const phraseStartFrame = Math.floor(activePhrase.start * fps);
  const phraseEndFrame = Math.ceil((activePhrase.end + 0.35) * fps);

  const enter = interpolate(
    frame,
    [phraseStartFrame - 1, phraseStartFrame + 5],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }
  );

  const exit = interpolate(
    frame,
    [phraseEndFrame - 4, phraseEndFrame],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }
  );

  const containerOpacity = Math.min(enter, exit);
  const containerTy = (1 - enter) * 8;

  // Determine active word index inside the phrase (never flickers between consecutive words)
  let activeWordIndex = -1;
  for (let i = 0; i < activePhrase.words.length; i++) {
    const w = activePhrase.words[i];
    const nextW = activePhrase.words[i + 1];
    const wordEnd = nextW ? nextW.start : w.end + 0.25;
    if (currentTime >= w.start && currentTime < wordEnd) {
      activeWordIndex = i;
      break;
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        right: 90,
        bottom: 420,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: containerOpacity,
        transform: `translate3d(0px, ${containerTy.toFixed(2)}px, 0px)`,
        willChange: "transform, opacity",
      }}
    >
      <div
        style={{
          backgroundColor: SUBTITLE_COLORS.surface,
          border: `1px solid ${SUBTITLE_COLORS.border}`,
          borderRadius: 2,
          padding: "20px 30px",
          maxWidth: 900,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          columnGap: 14,
          rowGap: 6,
          fontFamily: FONTS.sans,
          fontSize: 42,
          lineHeight: 1.25,
          letterSpacing: "-0.025em",
        }}
      >
        {activePhrase.words.map((item, idx) => {
          const isSpoken = idx === activeWordIndex;
          return (
            <span
              key={`${activePhraseIndex}-${idx}-${item.word}`}
              style={{
                position: "relative",
                display: "inline-block",
              }}
            >
              {/* Invisible bold layout lock prevents horizontal jitter when toggling weight */}
              <span
                aria-hidden="true"
                style={{
                  fontWeight: 700,
                  visibility: "hidden",
                }}
              >
                {item.word}
              </span>
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  right: 0,
                  textAlign: "center",
                  fontWeight: isSpoken ? 700 : 500,
                  color: isSpoken
                    ? SUBTITLE_COLORS.active
                    : SUBTITLE_COLORS.inactive,
                }}
              >
                {item.word}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
};
