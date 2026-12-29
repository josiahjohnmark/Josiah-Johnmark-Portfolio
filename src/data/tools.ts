/* ==========================================================================
   Tools I work with, shown with their official full-colour logos.
   Logo files live in public/tools/ (from SVG Logos, Devicon, LobeHub icons
   and Simple Icons). Only tools with a real logo are listed.
   ========================================================================== */

export type Tool = { name: string; icon: string };

const t = (name: string, icon: string): Tool => ({ name, icon: `/tools/${icon}.svg` });

export const tools: Tool[] = [
  t("Premiere Pro", "premiere-pro"),
  t("DaVinci Resolve", "davinci-resolve"),
  t("CapCut", "capcut"),
  t("Blender", "blender"),
  t("Rive", "rive"),
  t("Figma", "figma"),
  t("Canva", "canva"),
  t("VS Code", "vscode"),
  t("Cursor", "cursor"),
  t("Antigravity", "antigravity"),
  t("React", "react"),
  t("Three.js", "threejs"),
  t("TypeScript", "typescript"),
  t("Tailwind CSS", "tailwind"),
  t("Unity", "unity"),
  t("Unreal Engine", "unreal-engine"),
  t("GitHub", "github"),
  t("Vercel", "vercel"),
  t("Claude", "claude"),
  t("Gemini", "gemini"),
];
