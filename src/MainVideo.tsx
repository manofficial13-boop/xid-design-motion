import React from "react";
import {
  AbsoluteFill,
  CalculateMetadataFunction,
  getStaticFiles,
  staticFile,
  useVideoConfig,
} from "remotion";
import subtitlesData from "./data/subtitles.json";
import { EditorialStage } from "./EditorialStage";
import { KineticSubtitles, SubtitleWord } from "./KineticSubtitles";
import { AudioLayer } from "./AudioLayer";

export const MAIN_VIDEO_FPS = 30;
export const MAIN_VIDEO_WIDTH = 1080;
export const MAIN_VIDEO_HEIGHT = 1920;
export const MAIN_VIDEO_BUFFER_FRAMES = 24;

export type MainVideoProps = {
  readonly subtitles: readonly SubtitleWord[];
  readonly hasVoiceover: boolean;
  readonly hasBgm: boolean;
  readonly indexLabel?: string;
};

export const DEFAULT_SUBTITLES: readonly SubtitleWord[] =
  subtitlesData as readonly SubtitleWord[];

export function computeDurationFromSubtitles(
  subtitles: readonly SubtitleWord[],
  fps: number = MAIN_VIDEO_FPS,
  bufferFrames: number = MAIN_VIDEO_BUFFER_FRAMES
): { readonly audioDurationFrames: number; readonly durationInFrames: number } {
  const lastEndSeconds = subtitles.reduce(
    (maxEnd, item) => (item.end > maxEnd ? item.end : maxEnd),
    0
  );
  const audioDurationFrames = Math.max(
    fps * 3,
    Math.ceil(lastEndSeconds * fps)
  );
  return {
    audioDurationFrames,
    durationInFrames: audioDurationFrames + bufferFrames,
  };
}

async function assetExists(relativePublicPath: string): Promise<boolean> {
  const normalized = relativePublicPath.replace(/^\/+/, "").replace(/\\/g, "/");
  try {
    const files = getStaticFiles();
    if (Array.isArray(files) && files.length > 0) {
      return files.some(
        (file) =>
          file.name.replace(/^\/+/, "").replace(/\\/g, "/") === normalized
      );
    }
  } catch {
    // Fallback to HTTP HEAD probe below
  }

  try {
    const response = await fetch(staticFile(normalized), {
      method: "HEAD",
    });
    if (!response.ok) {
      return false;
    }
    const contentType = response.headers.get("content-type") ?? "";
    return !contentType.includes("text/html");
  } catch {
    return false;
  }
}

export const calculateMainVideoMetadata: CalculateMetadataFunction<
  MainVideoProps
> = async ({ props }) => {
  const subtitles =
    props.subtitles && props.subtitles.length > 0
      ? props.subtitles
      : DEFAULT_SUBTITLES;

  const { durationInFrames } = computeDurationFromSubtitles(
    subtitles,
    MAIN_VIDEO_FPS,
    MAIN_VIDEO_BUFFER_FRAMES
  );

  const [hasVoiceover, hasBgm] = await Promise.all([
    assetExists("audio/voiceover.mp3"),
    assetExists("bgm/bgm.mp3"),
  ]);

  return {
    durationInFrames,
    fps: MAIN_VIDEO_FPS,
    width: MAIN_VIDEO_WIDTH,
    height: MAIN_VIDEO_HEIGHT,
    props: {
      ...props,
      subtitles,
      hasVoiceover,
      hasBgm,
    },
  };
};

export const MainVideo: React.FC<MainVideoProps> = ({
  subtitles,
  hasVoiceover,
  hasBgm,
  indexLabel = "001 / 2026 — DESIGN NOTE",
}) => {
  const { durationInFrames } = useVideoConfig();
  const audioDurationFrames = Math.max(
    1,
    durationInFrames - MAIN_VIDEO_BUFFER_FRAMES
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E0E10" }}>
      <EditorialStage
        audioDurationFrames={audioDurationFrames}
        indexLabel={indexLabel}
      />
      <KineticSubtitles subtitles={subtitles} />
      <AudioLayer hasVoiceover={hasVoiceover} hasBgm={hasBgm} />
    </AbsoluteFill>
  );
};
