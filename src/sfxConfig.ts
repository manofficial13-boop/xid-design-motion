export type SfxCue = {
  readonly id: string;
  readonly src: string;
  readonly from: number;
  readonly volume: number;
};

/**
 * Reel01Redesign Ultra-Clean SFX cue sheet — sourced from public/sfx/manifest.json
 * (sfx-xid-48k, 48kHz 16-bit stereo WAV), volume discipline 0.15 - 0.35, 780f @ 60fps.
 */
export const REEL01_SFX_CUES: readonly SfxCue[] = [
  // f0–115: Hook entrance
  {
    id: "hook-pop",
    src: "sfx/pop/smooth-pop.wav",
    from: 4,
    volume: 0.2,
  },
  // f115–250: 01 / GRID (AXIS X draw + flush-left cross-morph)
  {
    id: "grid-axis-click",
    src: "sfx/clicks/cinematic-click.wav",
    from: 118,
    volume: 0.22,
  },
  {
    id: "grid-settle-gear",
    src: "sfx/gear/soft-gear-1.wav",
    from: 136,
    volume: 0.18,
  },
  // f250–390: 02 / HIERARCHY (DESIGN TALK 26 cross-morph)
  {
    id: "type-click",
    src: "sfx/ui-sound-effects/ui-click-digital-04.wav",
    from: 256,
    volume: 0.22,
  },
  {
    id: "type-whoosh",
    src: "sfx/whooshes/simple-whoosh.wav",
    from: 266,
    volume: 0.17,
  },
  // f390–530: 03 / BREATHING ROOM (Dark Matte transition + 48px guide)
  {
    id: "matte-select",
    src: "sfx/ui-sound-effects/ui-granular-button-select.wav",
    from: 398,
    volume: 0.2,
  },
  {
    id: "dim-lock-click",
    src: "sfx/clicks/cinematic-click.wav",
    from: 446,
    volume: 0.21,
  },
  // f530–660: BEFORE · AFTER WIPE (shutter triggers at exact frame 624 = 100% AFTER lock!)
  {
    id: "wipe-whoosh",
    src: "sfx/whooshes/whoosh-deep-short.wav",
    from: 540,
    volume: 0.24,
  },
  {
    id: "wipe-lock-shutter",
    src: "sfx/camera-shutters/smooth-camera-shutter.wav",
    from: 624,
    volume: 0.28,
  },
  // f660–780: OUTRO CLEAN
  {
    id: "outro-click",
    src: "sfx/ui-sound-effects/ui-click-digital-03.wav",
    from: 668,
    volume: 0.19,
  },
];

/**
 * Reel02EyeFlow Warm Paper Editorial SFX cue sheet — sourced from public/sfx/manifest.json
 * (sfx-xid-48k, 48kHz 16-bit stereo WAV), volume discipline 0.15 - 0.35, 855f @ 60fps.
 */
export const REEL02_SFX_CUES: readonly SfxCue[] = [
  // f0–85: Hook (card appear + stabilo highlight sweep)
  {
    id: "r2-hook-pop",
    src: "sfx/pop/smooth-pop.wav",
    from: 5,
    volume: 0.22,
  },
  {
    id: "r2-hook-highlight",
    src: "sfx/ui-sound-effects/type-and-delete-v4-2.wav",
    from: 24,
    volume: 0.18,
  },
  // f85–265: 01 / TANPA HIERARKI (4 chaotic bounce clicks + LOST FOCUS stamp, shifted -45f)
  {
    id: "r2-chaos-click-1",
    src: "sfx/clicks/cinematic-click.wav",
    from: 100,
    volume: 0.24,
  },
  {
    id: "r2-chaos-click-2",
    src: "sfx/clicks/cinematic-click.wav",
    from: 125,
    volume: 0.24,
  },
  {
    id: "r2-chaos-click-3",
    src: "sfx/clicks/cinematic-click.wav",
    from: 150,
    volume: 0.24,
  },
  {
    id: "r2-chaos-click-4",
    src: "sfx/clicks/cinematic-click.wav",
    from: 175,
    volume: 0.24,
  },
  {
    id: "r2-lost-focus-stamp",
    src: "sfx/ui-sound-effects/ui-click-digital-04.wav",
    from: 210,
    volume: 0.25,
  },
  // f265–395: THE SHIFT (Cross-Morph into 3-level hierarchy + Visual Anchor ribbon, shifted -45f)
  {
    id: "r2-shift-whoosh",
    src: "sfx/whooshes/simple-whoosh.wav",
    from: 270,
    volume: 0.22,
  },
  {
    id: "r2-shift-gear",
    src: "sfx/gear/soft-gear-1.wav",
    from: 300,
    volume: 0.2,
  },
  // f395–615: 02 / GUIDED FLOW (Nodes 01 -> 02 -> 03 + CLEAR PATH shutter lock, shifted -45f)
  {
    id: "r2-node-01",
    src: "sfx/pop/smooth-pop.wav",
    from: 420,
    volume: 0.22,
  },
  {
    id: "r2-node-02",
    src: "sfx/clicks/cinematic-click.wav",
    from: 470,
    volume: 0.25,
  },
  {
    id: "r2-node-03",
    src: "sfx/ui-sound-effects/ui-granular-button-select.wav",
    from: 520,
    volume: 0.24,
  },
  {
    id: "r2-clear-path-shutter",
    src: "sfx/camera-shutters/smooth-camera-shutter.wav",
    from: 575,
    volume: 0.28,
  },
  // f615–735: COMPARE BERSIH (shifted -45f)
  {
    id: "r2-compare-whoosh",
    src: "sfx/whooshes/whoosh-deep-short.wav",
    from: 620,
    volume: 0.24,
  },
  // f735–855: OUTRO WARM PAPER (shifted -45f)
  {
    id: "r2-outro-click",
    src: "sfx/ui-sound-effects/ui-click-digital-03.wav",
    from: 745,
    volume: 0.2,
  },
];

/**
 * Reel03DarkMode Dark Matte Editorial SFX cue sheet — sourced strictly from
 * public/sfx/manifest.json (sfx-xid-48k, 48kHz 16-bit stereo WAV), 810f @ 60fps.
 */
export const REEL03_SFX_CUES: readonly SfxCue[] = [
  // f0–95: INSTANT HOOK (whoosh entrance + wiper peek apex click at f45)
  {
    id: "r3-hook-whoosh",
    src: "sfx/whooshes/simple-whoosh.wav",
    from: 5,
    volume: 0.24,
  },
  {
    id: "r3-hook-wiper-click",
    src: "sfx/clicks/cinematic-click.wav",
    from: 45,
    volume: 0.25,
  },
  // f95–240: 01 / BASE CANVAS (#000000 -> #16161A matte surface morph)
  {
    id: "r3-base-pop",
    src: "sfx/pop/smooth-pop.wav",
    from: 100,
    volume: 0.22,
  },
  {
    id: "r3-base-gear",
    src: "sfx/gear/soft-gear-1.wav",
    from: 145,
    volume: 0.2,
  },
  // f240–390: 02 / TEXT CONTRAST (#FFFFFF -> #F4F4F2 / #8A8A8E)
  {
    id: "r3-text-click",
    src: "sfx/clicks/cinematic-click.wav",
    from: 248,
    volume: 0.24,
  },
  {
    id: "r3-text-select",
    src: "sfx/ui-sound-effects/ui-granular-button-select.wav",
    from: 300,
    volume: 0.24,
  },
  // f390–540: 03 / SURFACE & HAIRLINE + ✓ BALANCED shutter lock at f475
  {
    id: "r3-surface-whoosh",
    src: "sfx/whooshes/simple-whoosh.wav",
    from: 395,
    volume: 0.22,
  },
  {
    id: "r3-balanced-shutter",
    src: "sfx/camera-shutters/smooth-camera-shutter.wav",
    from: 475,
    volume: 0.28,
  },
  // f540–690: COMPARE + CHEAT SHEET HEX CODE
  {
    id: "r3-compare-whoosh",
    src: "sfx/whooshes/whoosh-deep-short.wav",
    from: 545,
    volume: 0.24,
  },
  {
    id: "r3-cheatsheet-click",
    src: "sfx/ui-sound-effects/ui-click-digital-04.wav",
    from: 590,
    volume: 0.22,
  },
  // f690–810: OUTRO DARK MATTE
  {
    id: "r3-outro-click",
    src: "sfx/ui-sound-effects/ui-click-digital-03.wav",
    from: 700,
    volume: 0.2,
  },
];

/**
 * Reel04FeedSystem VO-FIRST SFX cue sheet — sourced strictly from
 * public/sfx/manifest.json (sfx-xid-48k, 48kHz 16-bit stereo WAV), 1680f @ 60fps.
 * Placed at tightened beat transitions / breath pauses at crisp 0.20–0.24 volume
 * while keeping human VO (volume 1.0) 100% dominant in front.
 */
export const REEL04_SFX_CUES: readonly SfxCue[] = [
  // Beat 1 Hook wiper peek apex (72% reveal)
  {
    id: "r4-hook-wiper-click",
    src: "sfx/clicks/cinematic-click.wav",
    from: 142,
    volume: 0.21,
  },
  // Pause Beat 1 -> Beat 2 (f274..f293) -> 01 / COLOR SYSTEM
  {
    id: "r4-beat2-color-whoosh",
    src: "sfx/whooshes/simple-whoosh.wav",
    from: 282,
    volume: 0.2,
  },
  // Beat 2 swatch palette lock settle
  {
    id: "r4-beat2-palette-lock",
    src: "sfx/ui-sound-effects/ui-granular-button-select.wav",
    from: 342,
    volume: 0.2,
  },
  // Pause Beat 2 -> Beat 3 (f564..f583) -> 02 / TYPE & SPACE (zero-delay sync)
  {
    id: "r4-beat3-type-click",
    src: "sfx/ui-sound-effects/ui-click-digital-04.wav",
    from: 576,
    volume: 0.22,
  },
  // Pause Beat 3 -> Beat 4 (f906..f925) -> 03 / GRID RHYTHM
  {
    id: "r4-beat4-rhythm-gear",
    src: "sfx/gear/soft-gear-1.wav",
    from: 916,
    volume: 0.2,
  },
  // Beat 4 checkerboard completion -> ✓ COHESIVE stamp shutter lock
  {
    id: "r4-cohesive-shutter",
    src: "sfx/camera-shutters/smooth-camera-shutter.wav",
    from: 976,
    volume: 0.24,
  },
  // Pause Beat 4 -> Beat 5A Compare (f1252..f1271)
  {
    id: "r4-compare-whoosh",
    src: "sfx/whooshes/simple-whoosh.wav",
    from: 1258,
    volume: 0.2,
  },
  // Pause Beat 5A -> Beat 5B Outro CTA Card (f1446..f1466)
  {
    id: "r4-outro-click",
    src: "sfx/ui-sound-effects/ui-click-digital-03.wav",
    from: 1456,
    volume: 0.22,
  },
];
