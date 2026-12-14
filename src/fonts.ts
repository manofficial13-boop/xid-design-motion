import { continueRender, delayRender, staticFile } from "remotion";

type LocalFontSpec = {
  readonly family: string;
  readonly weight: string;
  readonly file: string;
};

const LOCAL_FONTS: readonly LocalFontSpec[] = [
  { family: "XidInter", weight: "400", file: "fonts/Inter_18pt-Regular.ttf" },
  { family: "XidInter", weight: "500", file: "fonts/Inter_18pt-Medium.ttf" },
  { family: "XidInter", weight: "600", file: "fonts/Inter_18pt-SemiBold.ttf" },
  { family: "XidInter", weight: "700", file: "fonts/Inter_18pt-Bold.ttf" },
  {
    family: "XidJetBrainsMono",
    weight: "400",
    file: "fonts/JetBrainsMono-Regular.ttf",
  },
  {
    family: "XidJetBrainsMono",
    weight: "500",
    file: "fonts/JetBrainsMono-Medium.ttf",
  },
  {
    family: "XidJetBrainsMono",
    weight: "600",
    file: "fonts/JetBrainsMono-SemiBold.ttf",
  },
  {
    family: "XidJetBrainsMono",
    weight: "700",
    file: "fonts/JetBrainsMono-Bold.ttf",
  },
];

let fontsLoaded = false;

const loadLocalFonts = () => {
  if (fontsLoaded || typeof document === "undefined") return;
  fontsLoaded = true;

  const handle = delayRender("Loading local Xid Inter & JetBrains Mono fonts");
  Promise.all(
    LOCAL_FONTS.map(async ({ family, weight, file }) => {
      const face = new FontFace(family, `url('${staticFile(file)}')`, {
        weight,
        style: "normal",
      });
      const loaded = await face.load();
      document.fonts.add(loaded);
    })
  )
    .then(() => continueRender(handle))
    .catch((err) => {
      console.error("Failed to load local Xid fonts:", err);
      continueRender(handle);
    });
};

loadLocalFonts();

export const FONTS = {
  sans: '"XidInter", "Inter", system-ui, sans-serif',
  mono: '"XidJetBrainsMono", "JetBrains Mono", monospace',
  // Intentionally mismatched system fonts for the BEFORE audit card
  beforeDisplay: 'Georgia, "Times New Roman", serif',
  beforeBody: '"Trebuchet MS", Verdana, sans-serif',
  beforeAccent: '"Courier New", monospace',
} as const;
