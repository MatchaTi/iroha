// Frame, layout, and shape primitives shared by every builder.

import { solid } from "./color";
import { makeTokenText } from "./text";
// ---------- layout helpers ----------
export function makeFrame(
  name: string,
  mode: "HORIZONTAL" | "VERTICAL" | "NONE",
  gap?: number,
  pad?: number,
  padY?: number,
): FrameNode {
  var f = figma.createFrame();
  f.name = name;
  f.layoutMode = mode;
  if (mode !== "NONE") {
    f.itemSpacing = gap || 0;
    f.primaryAxisSizingMode = "AUTO";
    f.counterAxisSizingMode = "AUTO";
  }
  f.fills = [];
  if (pad)
    f.paddingLeft = f.paddingRight = f.paddingTop = f.paddingBottom = pad;
  if (pad != null && padY != null) f.paddingTop = f.paddingBottom = padY;
  return f;
}

export function makeText(
  chars: string,
  size: number,
  style: string,
  hex: string,
  name?: string,
  family?: string,
): TextNode {
  var t = figma.createText();
  t.fontName = { family: family || "Inter", style: style };
  t.fontSize = size;
  t.characters = chars;
  t.fills = solid(hex);
  if (name) t.name = name;
  return t;
}

/** Token-colored text that wraps inside a fixed width. */
export function makeWrappedText(
  chars: string,
  size: number,
  style: string,
  token: string,
  varMap: Record<string, Variable>,
  width: number,
  name?: string,
  family?: string,
  fallback?: string,
): TextNode {
  var t = makeTokenText(
    chars,
    size,
    style,
    token,
    varMap,
    name,
    family,
    fallback,
  );
  t.textAutoResize = "HEIGHT";
  t.resize(Math.max(width, 1), Math.max(size * 1.4, 12));
  return t;
}

export function makeSectionFrame(
  name: string,
  title: string,
  description: string,
) {
  var f = makeFrame(name, "VERTICAL", 0, 48);
  f.cornerRadius = 24;
  f.fills = solid("#F1F5F9");

  var header = makeFrame("Header", "VERTICAL", 6);
  header.fills = [];
  header.appendChild(makeText(title, 20, "Bold", "#0F172A", "Title"));
  header.appendChild(
    makeText(description, 13, "Regular", "#64748B", "Description"),
  );
  f.appendChild(header);

  var sep = figma.createRectangle();
  sep.name = "Separator";
  sep.fills = solid("#E2E8F0");
  sep.resize(100, 1);
  sep.layoutAlign = "STRETCH";
  f.appendChild(sep);

  f.itemSpacing = 16;
  return f;
}
