// Lucide icon geometry replayed as editable Figma vectors.

import { parseColor, solid } from "./color";
// ---------- shape / component helpers ----------
export function makeGlyph(
  name: string,
  data: string,
  hex: string,
  size?: number,
): VectorNode {
  var v = figma.createVector();
  v.name = name;
  v.vectorPaths = [{ windingRule: "NONZERO", data: data }];
  v.fills = solid(hex);
  v.strokes = [];
  v.resize(size || 16, size || 16);
  return v;
}

/**
 * Lucide icon geometry, rewritten as absolute M/L commands on the 24×24 grid.
 * Source: https://lucide.dev — stroke-width 2, round caps and joins.
 */
export var LUCIDE_ICONS: Record<string, string> = {
  "chevron-down": "M 6 9 L 12 15 L 18 9",
  "chevron-up": "M 18 15 L 12 9 L 6 15",
  "chevron-right": "M 9 18 L 15 12 L 9 6",
  "chevron-left": "M 15 18 L 9 12 L 15 6",
  check: "M 20 6 L 9 17 L 4 12",
  x: "M 18 6 L 6 18 M 6 6 L 18 18",
  minus: "M 5 12 L 19 12",
  plus: "M 5 12 L 19 12 M 12 5 L 12 19",
  "arrow-right": "M 5 12 L 19 12 M 12 5 L 19 12 L 12 19",
  "arrow-up-right": "M 7 17 L 17 7 M 7 7 L 17 7 L 17 17",
  info:
    "M 22 12 A 10 10 0 1 1 2 12 A 10 10 0 1 1 22 12 " +
    "M 12 16 L 12 12 M 12 8 L 12.01 8",
  "circle-alert":
    "M 22 12 A 10 10 0 1 1 2 12 A 10 10 0 1 1 22 12 " +
    "M 12 8 L 12 12 M 12 16 L 12.01 16",
  "triangle-alert":
    "M 21.73 18 L 13.73 4 A 2 2 0 0 0 10.27 4 L 2.27 18 " +
    "A 2 2 0 0 0 4 21 L 20 21 A 2 2 0 0 0 21.73 18 Z " +
    "M 12 9 L 12 13 M 12 17 L 12.01 17",
  "trash-2":
    "M 3 6 L 21 6 M 19 6 L 19 20 A 2 2 0 0 1 17 22 L 7 22 " +
    "A 2 2 0 0 1 5 20 L 5 6 M 8 6 L 8 4 A 2 2 0 0 1 10 2 " +
    "L 14 2 A 2 2 0 0 1 16 4 L 16 6 M 10 11 L 10 17 M 14 11 L 14 17",
  ellipsis:
    "M 13 12 A 1 1 0 1 1 11 12 A 1 1 0 1 1 13 12 " +
    "M 20 12 A 1 1 0 1 1 18 12 A 1 1 0 1 1 20 12 " +
    "M 6 12 A 1 1 0 1 1 4 12 A 1 1 0 1 1 6 12",
};

/** Scale Lucide path coordinates from the 24px grid to the requested icon size. */
export function scaleIconPath(data: string, factor: number): string {
  var parts = data.split(" ");
  var out: string[] = [];
  var cmd = "";
  var arg = 0;
  for (var i = 0; i < parts.length; i++) {
    var p = parts[i];
    if (p === "M" || p === "L" || p === "A" || p === "Z") {
      cmd = p;
      arg = 0;
      out.push(p);
      continue;
    }
    var n = parseFloat(p);
    // Arc params are rx ry rotation large-arc sweep x y: scale only geometry.
    var scale = cmd !== "A" || arg === 0 || arg === 1 || arg === 5 || arg === 6;
    out.push(scale ? String(Math.round(n * factor * 100) / 100) : p);
    arg++;
  }
  return out.join(" ");
}

/** CSS color string for the SVG importer, preserving token alpha. */
export function svgColor(hex: string): string {
  var c = parseColor(hex);
  var r = Math.round(c.r * 255);
  var g = Math.round(c.g * 255);
  var b = Math.round(c.b * 255);
  if (c.a >= 1) return "rgb(" + r + "," + g + "," + b + ")";
  return (
    "rgba(" + r + "," + g + "," + b + "," + Math.round(c.a * 100) / 100 + ")"
  );
}

export function makeIcon(name: string, hex: string, size?: number): FrameNode {
  var s = size || 16;
  var data = LUCIDE_ICONS[name] || LUCIDE_ICONS["x"];
  var weight = Math.max(1, Math.round(((s * 2) / 24) * 100) / 100);
  // Author the SVG in pixels (no viewBox scaling) so geometry and stroke weight
  // arrive in Figma exactly as the Lucide spec draws them at this size.
  var svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    s +
    '" height="' +
    s +
    '" viewBox="0 0 ' +
    s +
    " " +
    s +
    '" fill="none" stroke="' +
    svgColor(hex) +
    '" stroke-width="' +
    weight +
    '" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="' +
    scaleIconPath(data, s / 24) +
    '"/></svg>';
  var node = figma.createNodeFromSvg(svg);
  node.name = name;
  node.fills = [];
  node.strokes = [];
  node.clipsContent = false;
  return node;
}
