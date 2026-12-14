import React, { useCallback, useMemo } from "react";
import {
  getStaticFiles,
  interpolate,
  staticFile,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";

export type AudioLayerProps = {
  readonly hasVoiceover?: boolean;
  readonly hasBgm?: boolean;
  readonly voiceoverSrc?: string;
  readonly bgmSrc?: string;
};

const BGM_BASE_VOLUME = 0.12;
const BGM_FADEOUT_SECONDS = 1.2;

const normalizePublicPath = (p: string): string =>
  p.replace(/^\/+/, "").replace(/\\/g, "/");

/**
 * Checks Remotion's bundled public/ manifest synchronously via getStaticFiles().
 * Returns null only when getStaticFiles() is unavailable (e.g. embedded Player).
 */
const checkStaticFileExists = (relativePath: string): boolean | null => {
  try {
    const files = getStaticFiles();
    if (!Array.isArray(files) || files.length === 0) {
      return null;
    }
    const target = normalizePublicPath(relativePath);
    return files.some((file) => normalizePublicPath(file.name) === target);
  } catch {
    return null;
  }
};

/**
 * AudioLayer:
 * - Plays public/audio/voiceover.mp3 at volume 1.0 only if the file exists in public/
 * - Optionally plays public/bgm/bgm.mp3 at volume 0.12 with smooth fade-out only if the file exists in public/
 */
export const AudioLayer: React.FC<AudioLayerProps> = ({
  hasVoiceover,
  hasBgm,
  voiceoverSrc = "audio/voiceover.mp3",
  bgmSrc = "bgm/bgm.mp3",
}) => {
  const { durationInFrames, fps } = useVideoConfig();

  const shouldRenderVoiceover = useMemo(() => {
    const existsInPublic = checkStaticFileExists(voiceoverSrc);
    if (existsInPublic !== null) {
      return hasVoiceover === undefined ? existsInPublic : hasVoiceover && existsInPublic;
    }
    return Boolean(hasVoiceover);
  }, [hasVoiceover, voiceoverSrc]);

  const shouldRenderBgm = useMemo(() => {
    const existsInPublic = checkStaticFileExists(bgmSrc);
    if (existsInPublic !== null) {
      return hasBgm === undefined ? existsInPublic : hasBgm && existsInPublic;
    }
    return Boolean(hasBgm);
  }, [hasBgm, bgmSrc]);

  const fadeFrames = Math.max(1, Math.round(fps * BGM_FADEOUT_SECONDS));
  const fadeStart = Math.max(0, durationInFrames - fadeFrames);

  const bgmVolume = useCallback(
    (frame: number): number => {
      if (durationInFrames <= fadeFrames) {
        return interpolate(
          frame,
          [0, Math.max(1, durationInFrames - 1)],
          [BGM_BASE_VOLUME, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        );
      }

      return interpolate(
        frame,
        [fadeStart, Math.max(fadeStart + 1, durationInFrames - 1)],
        [BGM_BASE_VOLUME, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }
      );
    },
    [durationInFrames, fadeFrames, fadeStart]
  );

  return (
    <>
      {shouldRenderVoiceover && (
        <Audio src={staticFile(voiceoverSrc)} volume={1.0} />
      )}
      {shouldRenderBgm && (
        <Audio src={staticFile(bgmSrc)} volume={bgmVolume} loop />
      )}
    </>
  );
};
