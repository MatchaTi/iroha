// Text helpers for token-colored and plain text layers.

import { tokenPaint } from "./color";
export function makeTokenText(
  chars: string,
  size: number,
  style: string,
  token: string,
  varMap: Record<string, Variable>,
  name?: string,
  family?: string,
  fallback?: string,
): TextNode {
  var t = figma.createText();
  // family is always passed explicitly by callers; no default needed here.
  t.fontName = { family: family || "Inter", style: style };
  t.fontSize = size;
  t.characters = chars;
  t.fills = tokenPaint(token, varMap, fallback);
  if (name) t.name = name;
  return t;
}

export function cap(str: string) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
}

// ---------- font helpers ----------
export function toFigmaStyle(weight: string) {
  var map: Record<string, string> = {
    "100": "Thin",
    "200": "Extra Light",
    "300": "Light",
    "400": "Regular",
    "500": "Medium",
    "600": "Semi Bold",
    "700": "Bold",
    "800": "Extra Bold",
    "900": "Black",
  };
  return map[(weight || "400").toString()] || "Regular";
}

/** Figma style names use spaces ("Semi Bold"), web weights often do not. */
export function normalizeFontStyle(style: string) {
  return String(style || "Regular")
    .replace(/SemiBold/gi, "Semi Bold")
    .replace(/ExtraLight/gi, "Extra Light")
    .replace(/ExtraBold/gi, "Extra Bold");
}

// Web families may carry a " Variable" suffix; Figma usually registers the
// plain family name. Try the original name, then common aliases.
export function figmaFontCandidates(family: string) {
  var list: string[] = [];
  if (!family) return ["Inter"];
  list.push(family);
  var stripped = family.replace(/\s+Variable$/i, "").trim();
  if (stripped && list.indexOf(stripped) < 0) list.push(stripped);
  var lower = family.toLowerCase();
  if (lower.indexOf("inter") >= 0 && list.indexOf("Inter") < 0)
    list.push("Inter");
  if (list.indexOf("Inter") < 0) list.push("Inter");
  return list;
}

export async function loadFigmaFont(family: string, style: string) {
  var families = figmaFontCandidates(family);
  var normalized = normalizeFontStyle(style);
  var styles = [normalized];
  if (style && styles.indexOf(style) < 0) styles.push(style);
  if (styles.indexOf("Regular") < 0) styles.push("Regular");
  for (var f = 0; f < families.length; f++) {
    for (var s = 0; s < styles.length; s++) {
      try {
        await figma.loadFontAsync({ family: families[f], style: styles[s] });
        return { family: families[f], style: styles[s] };
      } catch (e) {
        /* try next */
      }
    }
  }
  return null;
}
