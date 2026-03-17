import { COLOR_THEMES } from "../constants";

export const genId   = () => `note_${Date.now()}_${Math.random().toString(36).slice(2)}`;
export const now     = () => new Date().toISOString();
export const fmtDate = (iso) => {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};
export const colorFor  = (id) => COLOR_THEMES.find((c) => c.id === id) || COLOR_THEMES[0];
export const applyFmt  = (cmd) => document.execCommand(cmd, false, null);
export const plainText = (html) => html.replace(/<[^>]+>/g, "").trim();
