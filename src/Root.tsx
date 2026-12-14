import React from "react";
import { Composition, Still } from "remotion";
import {
  DEFAULT_SUBTITLES,
  MAIN_VIDEO_FPS,
  MAIN_VIDEO_HEIGHT,
  MAIN_VIDEO_WIDTH,
  MainVideo,
  calculateMainVideoMetadata,
  computeDurationFromSubtitles,
} from "./MainVideo";
import { REEL01_V2_FRAMES, Reel01Redesign } from "./Reel01Redesign";
import { Reel01Cover } from "./Reel01Cover";
import { Reel01Cover9x16 } from "./Reel01Cover9x16";
import { REEL02_FRAMES, Reel02EyeFlow } from "./Reel02EyeFlow";
import { Reel02Cover4x5 } from "./Reel02Cover4x5";
import { Reel02Cover9x16 } from "./Reel02Cover9x16";
import { REEL03_FRAMES, Reel03DarkMode } from "./Reel03DarkMode";
import { Reel03Cover4x5 } from "./Reel03Cover4x5";
import { Reel03Cover9x16 } from "./Reel03Cover9x16";
import { REEL04_FRAMES, Reel04FeedSystem } from "./Reel04FeedSystem";
import { Reel04Cover4x5 } from "./Reel04Cover4x5";
import { Reel04Cover9x16 } from "./Reel04Cover9x16";

const DEFAULT_MAIN_VIDEO_DURATION =
  computeDurationFromSubtitles(DEFAULT_SUBTITLES).durationInFrames;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MainVideo"
        component={MainVideo}
        durationInFrames={DEFAULT_MAIN_VIDEO_DURATION}
        fps={MAIN_VIDEO_FPS}
        width={MAIN_VIDEO_WIDTH}
        height={MAIN_VIDEO_HEIGHT}
        calculateMetadata={calculateMainVideoMetadata}
        defaultProps={{
          subtitles: DEFAULT_SUBTITLES,
          hasVoiceover: false,
          hasBgm: false,
          indexLabel: "001 / 2026 — DESIGN NOTE",
        }}
      />
      <Composition
        id="Reel01Redesign"
        component={Reel01Redesign}
        durationInFrames={REEL01_V2_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Still
        id="Reel01Cover"
        component={Reel01Cover}
        width={1080}
        height={1350}
      />
      <Still
        id="Reel01Cover9x16"
        component={Reel01Cover9x16}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel02EyeFlow"
        component={Reel02EyeFlow}
        durationInFrames={REEL02_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Still
        id="Reel02Cover4x5"
        component={Reel02Cover4x5}
        width={1080}
        height={1350}
      />
      <Still
        id="Reel02Cover9x16"
        component={Reel02Cover9x16}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel03DarkMode"
        component={Reel03DarkMode}
        durationInFrames={REEL03_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Still
        id="Reel03Cover4x5"
        component={Reel03Cover4x5}
        width={1080}
        height={1350}
      />
      <Still
        id="Reel03Cover9x16"
        component={Reel03Cover9x16}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel04FeedSystem"
        component={Reel04FeedSystem}
        durationInFrames={REEL04_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Still
        id="Reel04Cover4x5"
        component={Reel04Cover4x5}
        width={1080}
        height={1350}
      />
      <Still
        id="Reel04Cover9x16"
        component={Reel04Cover9x16}
        width={1080}
        height={1920}
      />
    </>
  );
};
