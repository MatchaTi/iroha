/// <reference path="./node_modules/@figma/plugin-typings/index.d.ts" />

// ─────────────────────────────────────────────────────────────────────────────
// Iroha Token Importer — adapted to the current iroha web design model.
//
// Payload (from "Export to Figma" in the web app):
// {
//   format: "iroha-design-system",
//   version: 2,
//   name: string,
//   description: string,
//   tokens: Record<string, { light: string, dark?: string }>,  // 32 shadcn (dark ignored)
//   tokens, hex (#RRGGBB / #RRGGBBAA), keys in kebab-case
//   typography: { sans: string | null, serif: string | null, mono: string | null },
//   radius: number | null,        // rem
//   shadow: { color, opacity, x, y, blur, spread } | null,
// }
//
// Generates:
//   · "Design Tokens" variables collection with a single Light mode (32 colors)
//   · One paint style per token, bound to its variable
//   · Text styles (Heading / Body / Serif / Mono) from the design typography
//   · A radius variable + corner preview tiers
//   · Effect styles for the shadow tiers (sm/md/lg/xl) + previews
//   · Tailwind primitives: the full v4 color palette and spacing scale as variables
//   · Button & Badge component sets bound to the color variables
//   · The rest of the shadcn/ui component library as Figma component sets
//   · An overview page matching the web Design Details screen
//   · One documentation frame per component (Overview / Example / Specs)
//   · Application screens: landing page, dashboard, and AI chat
// ─────────────────────────────────────────────────────────────────────────────

// ---------- Tailwind v4 primitives ----------
// Palette values are converted from Tailwind v4's oklch() definitions to sRGB.
var TAILWIND_SHADES = [
  "50",
  "100",
  "200",
  "300",
  "400",
  "500",
  "600",
  "700",
  "800",
  "900",
  "950",
];

var TAILWIND_COLORS: Array<{ name: string; shades: string[] }> = [
  {
    name: "slate",
    shades: [
      "#f8fafc",
      "#f1f5f9",
      "#e2e8f0",
      "#cad5e2",
      "#90a1b9",
      "#62748e",
      "#45556c",
      "#314158",
      "#1d293d",
      "#0f172b",
      "#020618",
    ],
  },
  {
    name: "gray",
    shades: [
      "#f9fafb",
      "#f3f4f6",
      "#e5e7eb",
      "#d1d5dc",
      "#99a1af",
      "#6a7282",
      "#4a5565",
      "#364153",
      "#1e2939",
      "#101828",
      "#030712",
    ],
  },
  {
    name: "zinc",
    shades: [
      "#fafafa",
      "#f4f4f5",
      "#e4e4e7",
      "#d4d4d8",
      "#9f9fa9",
      "#71717b",
      "#52525c",
      "#3f3f46",
      "#27272a",
      "#18181b",
      "#09090b",
    ],
  },
  {
    name: "neutral",
    shades: [
      "#fafafa",
      "#f5f5f5",
      "#e5e5e5",
      "#d4d4d4",
      "#a1a1a1",
      "#737373",
      "#525252",
      "#404040",
      "#262626",
      "#171717",
      "#0a0a0a",
    ],
  },
  {
    name: "stone",
    shades: [
      "#fafaf9",
      "#f5f5f4",
      "#e7e5e4",
      "#d6d3d1",
      "#a6a09b",
      "#79716b",
      "#57534d",
      "#44403b",
      "#292524",
      "#1c1917",
      "#0c0a09",
    ],
  },
  {
    name: "mauve",
    shades: [
      "#fafafa",
      "#f3f1f3",
      "#e7e4e7",
      "#d7d0d7",
      "#a89ea9",
      "#79697b",
      "#594c5b",
      "#463947",
      "#2a212c",
      "#1d161e",
      "#0c090c",
    ],
  },
  {
    name: "olive",
    shades: [
      "#fbfbf9",
      "#f4f4f0",
      "#e8e8e3",
      "#d8d8d0",
      "#abab9c",
      "#7c7c67",
      "#5b5b4b",
      "#474739",
      "#2b2b22",
      "#1d1d16",
      "#0c0c09",
    ],
  },
  {
    name: "mist",
    shades: [
      "#f9fbfb",
      "#f1f3f3",
      "#e3e7e8",
      "#d0d6d8",
      "#9ca8ab",
      "#67787c",
      "#4b585b",
      "#394447",
      "#22292b",
      "#161b1d",
      "#090b0c",
    ],
  },
  {
    name: "taupe",
    shades: [
      "#fbfaf9",
      "#f3f1f1",
      "#e8e4e3",
      "#d8d2d0",
      "#aba09c",
      "#7c6d67",
      "#5b4f4b",
      "#473c39",
      "#2b2422",
      "#1d1816",
      "#0c0a09",
    ],
  },
  {
    name: "red",
    shades: [
      "#fef2f2",
      "#ffe2e2",
      "#ffc9c9",
      "#ffa2a2",
      "#ff6467",
      "#fb2c36",
      "#e7000b",
      "#c10007",
      "#9f0712",
      "#82181a",
      "#460809",
    ],
  },
  {
    name: "orange",
    shades: [
      "#fff7ed",
      "#ffedd4",
      "#ffd6a7",
      "#ffb86a",
      "#ff8904",
      "#ff6900",
      "#f54900",
      "#ca3500",
      "#9f2d00",
      "#7e2a0c",
      "#441306",
    ],
  },
  {
    name: "amber",
    shades: [
      "#fffbeb",
      "#fef3c6",
      "#fee685",
      "#ffd230",
      "#ffb900",
      "#fe9a00",
      "#e17100",
      "#bb4d00",
      "#973c00",
      "#7b3306",
      "#461901",
    ],
  },
  {
    name: "yellow",
    shades: [
      "#fefce8",
      "#fef9c2",
      "#fff085",
      "#ffdf20",
      "#fdc700",
      "#f0b100",
      "#d08700",
      "#a65f00",
      "#894b00",
      "#733e0a",
      "#432004",
    ],
  },
  {
    name: "lime",
    shades: [
      "#f7fee7",
      "#ecfcca",
      "#d8f999",
      "#bbf451",
      "#9ae600",
      "#7ccf00",
      "#5ea500",
      "#497d00",
      "#3c6300",
      "#35530e",
      "#192e03",
    ],
  },
  {
    name: "green",
    shades: [
      "#f0fdf4",
      "#dcfce7",
      "#b9f8cf",
      "#7bf1a8",
      "#05df72",
      "#00c950",
      "#00a63e",
      "#008236",
      "#016630",
      "#0d542b",
      "#032e15",
    ],
  },
  {
    name: "emerald",
    shades: [
      "#ecfdf5",
      "#d0fae5",
      "#a4f4cf",
      "#5ee9b5",
      "#00d492",
      "#00bc7d",
      "#009966",
      "#007a55",
      "#006045",
      "#004f3b",
      "#002c22",
    ],
  },
  {
    name: "teal",
    shades: [
      "#f0fdfa",
      "#cbfbf1",
      "#96f7e4",
      "#46ecd5",
      "#00d5be",
      "#00bba7",
      "#009689",
      "#00786f",
      "#005f5a",
      "#0b4f4a",
      "#022f2e",
    ],
  },
  {
    name: "cyan",
    shades: [
      "#ecfeff",
      "#cefafe",
      "#a2f4fd",
      "#53eafd",
      "#00d3f2",
      "#00b8db",
      "#0092b8",
      "#007595",
      "#005f78",
      "#104e64",
      "#053345",
    ],
  },
  {
    name: "sky",
    shades: [
      "#f0f9ff",
      "#dff2fe",
      "#b8e6fe",
      "#74d4ff",
      "#00bcff",
      "#00a6f4",
      "#0084d1",
      "#0069a8",
      "#00598a",
      "#024a70",
      "#052f4a",
    ],
  },
  {
    name: "blue",
    shades: [
      "#eff6ff",
      "#dbeafe",
      "#bedbff",
      "#8ec5ff",
      "#51a2ff",
      "#2b7fff",
      "#155dfc",
      "#1447e6",
      "#193cb8",
      "#1c398e",
      "#162456",
    ],
  },
  {
    name: "indigo",
    shades: [
      "#eef2ff",
      "#e0e7ff",
      "#c6d2ff",
      "#a3b3ff",
      "#7c86ff",
      "#615fff",
      "#4f39f6",
      "#432dd7",
      "#372aac",
      "#312c85",
      "#1e1a4d",
    ],
  },
  {
    name: "violet",
    shades: [
      "#f5f3ff",
      "#ede9fe",
      "#ddd6ff",
      "#c4b4ff",
      "#a684ff",
      "#8e51ff",
      "#7f22fe",
      "#7008e7",
      "#5d0ec0",
      "#4d179a",
      "#2f0d68",
    ],
  },
  {
    name: "purple",
    shades: [
      "#faf5ff",
      "#f3e8ff",
      "#e9d4ff",
      "#dab2ff",
      "#c27aff",
      "#ad46ff",
      "#9810fa",
      "#8200db",
      "#6e11b0",
      "#59168b",
      "#3c0366",
    ],
  },
  {
    name: "fuchsia",
    shades: [
      "#fdf4ff",
      "#fae8ff",
      "#f6cfff",
      "#f4a8ff",
      "#ed6aff",
      "#e12afb",
      "#c800de",
      "#a800b7",
      "#8a0194",
      "#721378",
      "#4b004f",
    ],
  },
  {
    name: "pink",
    shades: [
      "#fdf2f8",
      "#fce7f3",
      "#fccee8",
      "#fda5d5",
      "#fb64b6",
      "#f6339a",
      "#e60076",
      "#c6005c",
      "#a3004c",
      "#861043",
      "#510424",
    ],
  },
  {
    name: "rose",
    shades: [
      "#fff1f2",
      "#ffe4e6",
      "#ffccd3",
      "#ffa1ad",
      "#ff637e",
      "#ff2056",
      "#ec003f",
      "#c70036",
      "#a50036",
      "#8b0836",
      "#4d0218",
    ],
  },
];

var TAILWIND_SPACING: Array<{ name: string; px: number }> = [
  { name: "0", px: 0 },
  { name: "px", px: 1 },
  { name: "0.5", px: 2 },
  { name: "1", px: 4 },
  { name: "1.5", px: 6 },
  { name: "2", px: 8 },
  { name: "2.5", px: 10 },
  { name: "3", px: 12 },
  { name: "3.5", px: 14 },
  { name: "4", px: 16 },
  { name: "5", px: 20 },
  { name: "6", px: 24 },
  { name: "7", px: 28 },
  { name: "8", px: 32 },
  { name: "9", px: 36 },
  { name: "10", px: 40 },
  { name: "11", px: 44 },
  { name: "12", px: 48 },
  { name: "14", px: 56 },
  { name: "16", px: 64 },
  { name: "20", px: 80 },
  { name: "24", px: 96 },
  { name: "28", px: 112 },
  { name: "32", px: 128 },
  { name: "36", px: 144 },
  { name: "40", px: 160 },
  { name: "44", px: 176 },
  { name: "48", px: 192 },
  { name: "52", px: 208 },
  { name: "56", px: 224 },
  { name: "60", px: 240 },
  { name: "64", px: 256 },
  { name: "72", px: 288 },
  { name: "80", px: 320 },
  { name: "96", px: 384 },
];

function tailwindVariableName(name: string) {
  return (name || "unnamed")
    .replace(/[^a-zA-Z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

// ---------- color helpers ----------
function hexToRgb(hex: string) {
  var n = parseInt(hex.replace("#", "").slice(0, 6), 16);
  return {
    r: ((n >> 16) & 255) / 255,
    g: ((n >> 8) & 255) / 255,
    b: (n & 255) / 255,
  };
}

/** Parse #RRGGBB / #RRGGBBAA into Figma RGBA (0–1). */
function parseColor(hex: string) {
  var h = (hex || "#000000").replace("#", "");
  var rgb = hexToRgb("#" + h.slice(0, 6));
  var a = h.length >= 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
  return { r: rgb.r, g: rgb.g, b: rgb.b, a: a };
}

function readableOn(hex: string) {
  var n = parseInt(hex.replace("#", "").slice(0, 6), 16);
  var lum = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum > 150 ? "#1A1A1A" : "#FFFFFF";
}

function solid(hex: string): SolidPaint[] {
  return [{ type: "SOLID", color: hexToRgb(hex) }];
}

/** Solid paint bound to a token variable (falls back to raw hex). */
function tokenPaint(
  token: string,
  varMap: Record<string, Variable>,
  fallback?: string,
): SolidPaint[] {
  var v = varMap[token];
  var hex = currentLightHex[token] || fallback || "#000000";
  if (v) {
    try {
      return [
        figma.variables.setBoundVariableForPaint(
          { type: "SOLID", color: hexToRgb(hex) },
          "color",
          v,
        ),
      ] as SolidPaint[];
    } catch (e) {
      /* fall through */
    }
  }
  return solid(hex);
}

function tokenHex(token: string, fallback: string) {
  return currentLightHex[token] || fallback;
}

/** Apply a uniform opacity to paints without losing variable bindings. */
function fade(paints: Paint[], opacity: number): Paint[] {
  var out: Paint[] = [];
  for (var i = 0; i < paints.length; i++) {
    var p = paints[i];
    if (p.type === "SOLID") {
      var copy = { ...(p as SolidPaint), opacity: opacity } as SolidPaint;
      out.push(copy);
    } else {
      out.push(p);
    }
  }
  return out;
}

function makeTokenText(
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
  t.fontName = { family: family || "Inter", style: style };
  t.fontSize = size;
  t.characters = chars;
  t.fills = tokenPaint(token, varMap, fallback);
  if (name) t.name = name;
  return t;
}

function cap(str: string) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
}

// ---------- font helpers ----------
function toFigmaStyle(weight: string) {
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
function normalizeFontStyle(style: string) {
  return String(style || "Regular")
    .replace(/SemiBold/gi, "Semi Bold")
    .replace(/ExtraLight/gi, "Extra Light")
    .replace(/ExtraBold/gi, "Extra Bold");
}

// Web families may carry a " Variable" suffix; Figma usually registers the
// plain family name. Try the original name, then common aliases.
function figmaFontCandidates(family: string) {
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

async function loadFigmaFont(family: string, style: string) {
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

// ---------- layout helpers ----------
function makeFrame(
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

function makeText(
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
function makeWrappedText(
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

function makeSectionFrame(name: string, title: string, description: string) {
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

// ---------- shape / component helpers ----------
function makeGlyph(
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
var LUCIDE_ICONS: Record<string, string> = {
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
  ellipsis:
    "M 13 12 A 1 1 0 1 1 11 12 A 1 1 0 1 1 13 12 " +
    "M 20 12 A 1 1 0 1 1 18 12 A 1 1 0 1 1 20 12 " +
    "M 6 12 A 1 1 0 1 1 4 12 A 1 1 0 1 1 6 12",
};

/** Scale Lucide path coordinates from the 24px grid to the requested icon size. */
function scaleIconPath(data: string, factor: number): string {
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
function svgColor(hex: string): string {
  var c = parseColor(hex);
  var r = Math.round(c.r * 255);
  var g = Math.round(c.g * 255);
  var b = Math.round(c.b * 255);
  if (c.a >= 1) return "rgb(" + r + "," + g + "," + b + ")";
  return (
    "rgba(" + r + "," + g + "," + b + "," + Math.round(c.a * 100) / 100 + ")"
  );
}

function makeIcon(name: string, hex: string, size?: number): FrameNode {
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

function makeBox(
  name: string,
  width: number,
  height: number,
  paints: Paint[],
  radius?: number,
  strokes?: Paint[],
): RectangleNode {
  var r = figma.createRectangle();
  r.name = name;
  r.resize(Math.max(width, 0.01), Math.max(height, 0.01));
  r.cornerRadius = radius || 0;
  r.fills = paints;
  if (strokes && strokes.length) {
    r.strokes = strokes;
    r.strokeWeight = 1;
    r.strokeAlign = "INSIDE";
  } else {
    r.strokes = [];
  }
  return r;
}

function makeCircle(
  name: string,
  size: number,
  paints: Paint[],
  strokes?: Paint[],
): EllipseNode {
  var e = figma.createEllipse();
  e.name = name;
  e.resize(size, size);
  e.fills = paints;
  if (strokes && strokes.length) {
    e.strokes = strokes;
    e.strokeWeight = 1;
    e.strokeAlign = "INSIDE";
  } else {
    e.strokes = [];
  }
  return e;
}

function makeComponent(
  name: string,
  mode: "HORIZONTAL" | "VERTICAL" | "NONE",
  gap?: number,
  padX?: number,
  padY?: number,
): ComponentNode {
  var c = figma.createComponent();
  c.name = name;
  c.layoutMode = mode;
  if (mode !== "NONE") {
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "AUTO";
    c.primaryAxisAlignItems = "MIN";
    c.counterAxisAlignItems = "CENTER";
    c.itemSpacing = gap || 0;
  }
  c.paddingLeft = c.paddingRight = padX || 0;
  c.paddingTop = c.paddingBottom = padY || 0;
  c.fills = [];
  c.strokes = [];
  return c;
}

function layoutComponentSet(
  set: ComponentSetNode,
  columns?: number,
  pad?: number,
  gapX?: number,
  gapY?: number,
) {
  var p = pad == null ? 32 : pad;
  var gx = gapX == null ? 20 : gapX;
  var gy = gapY == null ? 20 : gapY;
  var cols = columns || set.children.length || 1;
  var x = p;
  var y = p;
  var rowH = 0;
  var maxRight = 0;
  for (var i = 0; i < set.children.length; i++) {
    var child = set.children[i] as FrameNode;
    if (i > 0 && i % cols === 0) {
      x = p;
      y += rowH + gy;
      rowH = 0;
    }
    child.x = x;
    child.y = y;
    x += child.width + gx;
    if (child.height > rowH) rowH = child.height;
    if (x - gx > maxRight) maxRight = x - gx;
  }
  set.resize(Math.max(maxRight + p, p * 2), y + rowH + p);
}

function makeComponentSet(
  name: string,
  variants: Array<{ name: string; build: () => ComponentNode }>,
  columns?: number,
): ComponentSetNode {
  var comps: ComponentNode[] = [];
  for (var i = 0; i < variants.length; i++) {
    var comp = variants[i].build();
    comp.name = variants[i].name;
    comps.push(comp);
  }
  var set = figma.combineAsVariants(comps, figma.currentPage);
  set.name = name;
  set.fills = [];
  set.strokes = [{ type: "SOLID", color: { r: 0.6, g: 0.4, b: 1 } }];
  set.strokeWeight = 2;
  set.dashPattern = [8, 4];
  set.strokeAlign = "INSIDE";
  layoutComponentSet(set, columns);
  return set;
}

/**
 * Expose a field's label and helper text as editable component properties:
 * text properties plus "Show label" / "Show helper" visibility toggles.
 */
function bindFieldProperties(
  set: ComponentSetNode,
  labelDefault: string,
  helperDefault: string,
) {
  var labelKey = set.addComponentProperty("Label", "TEXT", labelDefault);
  var showLabelKey = set.addComponentProperty("Show label", "BOOLEAN", true);
  var helperKey = set.addComponentProperty(
    "Helper text",
    "TEXT",
    helperDefault,
  );
  var showHelperKey = set.addComponentProperty("Show helper", "BOOLEAN", true);

  function bind(
    variant: ComponentNode,
    layerName: string,
    charactersKey: string,
    visibleKey: string,
  ) {
    var matches = variant.findAll(function (node) {
      return node.name === layerName;
    });
    for (var i = 0; i < matches.length; i++) {
      matches[i].componentPropertyReferences = {
        characters: charactersKey,
        visible: visibleKey,
      };
    }
  }

  for (var i = 0; i < set.children.length; i++) {
    var variant = set.children[i] as ComponentNode;
    bind(variant, "Label", labelKey, showLabelKey);
    bind(variant, "Helper", helperKey, showHelperKey);
  }
}

function makeShadows(config: any, factor: number): DropShadowEffect[] {
  if (!config) return [];
  var color = parseColor(config.color || "#000000");
  color.a = typeof config.opacity === "number" ? config.opacity : 0.1;
  var base = {
    x: typeof config.x === "number" ? config.x : 0,
    y: typeof config.y === "number" ? config.y : 4,
    blur: typeof config.blur === "number" ? config.blur : 6,
    spread: typeof config.spread === "number" ? config.spread : -1,
  };
  return [
    {
      type: "DROP_SHADOW",
      color: color,
      offset: {
        x: Math.round(base.x * factor),
        y: Math.round(base.y * factor),
      },
      radius: Math.max(Math.round(base.blur * factor), 0),
      spread: Math.round(base.spread * factor),
      visible: true,
      blendMode: "NORMAL",
    },
  ];
}

/** Source-of-light hex per token, used as fallback paint base. */
var currentLightHex: Record<string, string> = {};

// ---------- native documentation snapshots ----------
// The web exporter sends computed layout, not images. Each page is a flat,
// depth-first list of editable primitives that is replayed with Figma nodes.
type SnapshotFontMap = { [key: string]: FontName };

function snapshotColor(value: any): RGBA | null {
  if (!value || !value.length || value.length < 3) return null;
  var a = value.length > 3 ? Number(value[3]) : 1;
  if (!(a > 0.001)) return null;
  return {
    r: Number(value[0]) || 0,
    g: Number(value[1]) || 0,
    b: Number(value[2]) || 0,
    a: a,
  };
}

function snapshotPaint(color: any): SolidPaint {
  var rgba = snapshotColor(color) || { r: 0, g: 0, b: 0, a: 1 };
  return {
    type: "SOLID",
    color: { r: rgba.r, g: rgba.g, b: rgba.b },
    opacity: rgba.a,
  };
}

function snapshotEffects(list: any): Effect[] {
  var effects: Effect[] = [];
  if (!Array.isArray(list)) return effects;
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    if (!Array.isArray(item)) continue;
    var color = snapshotColor(item[4]);
    if (!color) continue;
    effects.push({
      type: "DROP_SHADOW",
      color: { r: color.r, g: color.g, b: color.b, a: color.a },
      offset: { x: Number(item[0]) || 0, y: Number(item[1]) || 0 },
      radius: Math.max(Number(item[2]) || 0, 0),
      spread: Number(item[3]) || 0,
      visible: true,
      blendMode: "NORMAL",
    });
  }
  return effects;
}

async function loadSnapshotFont(
  family: string,
  style: string,
): Promise<FontName> {
  var families = [family, "Inter"];
  var styles = [
    normalizeFontStyle(style),
    "Regular",
    "Medium",
    "Semi Bold",
    "Bold",
    "Italic",
  ];
  for (var fi = 0; fi < families.length; fi++) {
    for (var si = 0; si < styles.length; si++) {
      try {
        await figma.loadFontAsync({ family: families[fi], style: styles[si] });
        return { family: families[fi], style: styles[si] };
      } catch (e) {
        /* try the next candidate */
      }
    }
  }
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  return { family: "Inter", style: "Regular" };
}

async function loadSnapshotFonts(pages: any[]): Promise<SnapshotFontMap> {
  var map: SnapshotFontMap = {};
  var seen: { [key: string]: boolean } = {};
  for (var pi = 0; pi < pages.length; pi++) {
    var fonts = Array.isArray(pages[pi].fonts) ? pages[pi].fonts : [];
    for (var fi = 0; fi < fonts.length; fi++) {
      var family = String(fonts[fi][0] || "Inter");
      var style = String(fonts[fi][1] || "Regular");
      var key = family + "\u0000" + style;
      if (seen[key]) continue;
      seen[key] = true;
      map[key] = await loadSnapshotFont(family, style);
    }
  }
  return map;
}

function boxWidthOr(node: any, index: number) {
  var value = Number(node[index]);
  return Number.isFinite(value) && value > 0 ? value : 1;
}

function snapshotTextName(text: string) {
  var clean = String(text || "")
    .replace(/\s+/g, " ")
    .trim();
  return clean.length > 28 ? clean.slice(0, 27) + "…" : clean || "Text";
}

async function buildSnapshotPage(
  page: any,
  fonts: SnapshotFontMap,
): Promise<ComponentNode> {
  var width = Math.max(1, Math.round(Number(page.width) || 1440));
  var height = Math.max(1, Math.round(Number(page.height) || 1));
  var component = figma.createComponent();
  component.name = "Docs / " + String(page.title || page.id || "Page");
  component.resize(width, height);
  component.fills = [snapshotPaint(page.background || [1, 1, 1, 1])];
  component.clipsContent = false;

  var fontList: any[] = Array.isArray(page.fonts) ? page.fonts : [];
  var svgList: any[] = Array.isArray(page.svgs) ? page.svgs : [];
  var imageList: any[] = Array.isArray(page.images) ? page.images : [];
  var nodes: any[] = Array.isArray(page.nodes) ? page.nodes : [];

  // Rounded clipping is replayed with frames that have `clipsContent`, so
  // children need coordinates relative to their clipping frame.
  var stack: any[] = [{ node: component, ox: 0, oy: 0 }];

  for (var i = 0; i < nodes.length; i++) {
    var node = nodes[i];
    if (!node || !node.length) continue;
    var kind = node[0];

    if (kind === "e") {
      if (stack.length > 1) stack.pop();
      continue;
    }

    var frame = stack[stack.length - 1];
    var parent = frame.node;
    var offsetX = frame.ox;
    var offsetY = frame.oy;

    if (kind === "k") {
      var clipFrame = figma.createFrame();
      clipFrame.name = "Clip";
      clipFrame.resize(
        Math.max(1, Number(node[3]) || 1),
        Math.max(1, Number(node[4]) || 1),
      );
      clipFrame.fills = [];
      clipFrame.strokes = [];
      clipFrame.cornerRadius = Math.max(0, Number(node[5]) || 0);
      clipFrame.clipsContent = true;
      parent.appendChild(clipFrame);
      clipFrame.x = (Number(node[1]) || 0) - offsetX;
      clipFrame.y = (Number(node[2]) || 0) - offsetY;
      stack.push({
        node: clipFrame,
        ox: Number(node[1]) || 0,
        oy: Number(node[2]) || 0,
      });
      continue;
    }

    if (kind === "r") {
      var rect = figma.createRectangle();
      rect.name = "Box";
      rect.resize(
        Math.max(0.1, Number(node[3]) || 0.1),
        Math.max(0.1, Number(node[4]) || 0.1),
      );
      var fill = snapshotColor(node[5]);
      rect.fills = fill ? [snapshotPaint(node[5])] : [];
      var stroke = snapshotColor(node[6]);
      var strokeWidth = Number(node[7]) || 0;
      if (stroke && strokeWidth > 0) {
        rect.strokes = [snapshotPaint(node[6])];
        rect.strokeWeight = strokeWidth;
        rect.strokeAlign = "INSIDE";
      }
      var radiusLimit =
        Math.min(Number(node[3]) || 0.1, Number(node[4]) || 0.1) / 2;
      if (Number(node[8]) > 0)
        rect.topLeftRadius = Math.min(Number(node[8]), radiusLimit);
      if (Number(node[9]) > 0)
        rect.topRightRadius = Math.min(Number(node[9]), radiusLimit);
      if (Number(node[10]) > 0)
        rect.bottomRightRadius = Math.min(Number(node[10]), radiusLimit);
      if (Number(node[11]) > 0)
        rect.bottomLeftRadius = Math.min(Number(node[11]), radiusLimit);
      if (node[13]) rect.effects = snapshotEffects(node[13]);
      parent.appendChild(rect);
      rect.x = (Number(node[1]) || 0) - offsetX;
      rect.y = (Number(node[2]) || 0) - offsetY;
      rect.opacity = Math.min(1, Math.max(0, Number(node[12]) || 1));
      if (Number(node[14])) rect.rotation = Number(node[14]);
    } else if (kind === "t") {
      var fontMeta = fontList[Number(node[5])] || ["Inter", "Regular"];
      var fontKey =
        String(fontMeta[0] || "Inter") +
        "\u0000" +
        String(fontMeta[1] || "Regular");
      var textNode = figma.createText();
      textNode.fontName = fonts[fontKey] || {
        family: "Inter",
        style: "Regular",
      };
      textNode.name = snapshotTextName(String(node[13] || ""));
      textNode.fontSize = Math.max(1, Number(node[6]) || 14);
      textNode.fills = [snapshotPaint(node[7])];
      textNode.lineHeight = {
        unit: "PIXELS",
        value: Math.max(1, Number(node[8]) || Number(node[6]) || 14),
      };
      textNode.letterSpacing = { unit: "PIXELS", value: Number(node[9]) || 0 };
      textNode.textAlignHorizontal =
        node[10] === "center"
          ? "CENTER"
          : node[10] === "right"
            ? "RIGHT"
            : "LEFT";
      if (node[12] === "underline") textNode.textDecoration = "UNDERLINE";

      // Single-line runs keep their natural width so a font-metric difference
      // cannot re-wrap headings or labels.
      var lineHeight = Math.max(1, Number(node[8]) || Number(node[6]) || 14);
      var singleLine = Number(node[4]) <= lineHeight * 1.6;
      textNode.textAutoResize = singleLine ? "WIDTH_AND_HEIGHT" : "NONE";
      textNode.characters = String(node[13] || "");
      parent.appendChild(textNode);
      textNode.y = (Number(node[2]) || 0) - offsetY;
      if (singleLine) {
        var boxWidth = Number(node[3]) || textNode.width;
        var offset =
          node[10] === "center"
            ? (boxWidth - textNode.width) / 2
            : node[10] === "right"
              ? boxWidth - textNode.width
              : 0;
        textNode.x = (Number(node[1]) || 0) - offsetX + offset;
      } else {
        textNode.resize(
          Math.max(1, boxWidthOr(node, 3) + 2),
          Math.max(1, Number(node[4]) || 1),
        );
        textNode.x =
          (Number(node[1]) || 0) - offsetX - (node[10] === "center" ? 1 : 0);
      }
      textNode.opacity = Math.min(1, Math.max(0, Number(node[11]) || 1));
      if (Number(node[14])) textNode.rotation = Number(node[14]);
    } else if (kind === "s") {
      var markup = svgList[Number(node[5])];
      if (!markup) continue;
      try {
        var svgNode = figma.createNodeFromSvg(String(markup));
        parent.appendChild(svgNode);
        svgNode.resize(
          Math.max(0.1, Number(node[3]) || 0.1),
          Math.max(0.1, Number(node[4]) || 0.1),
        );
        svgNode.x = (Number(node[1]) || 0) - offsetX;
        svgNode.y = (Number(node[2]) || 0) - offsetY;
        svgNode.opacity = Math.min(1, Math.max(0, Number(node[6]) || 1));
        if (Number(node[7])) svgNode.rotation = Number(node[7]);
      } catch (e) {
        /* unsupported SVG: skip */
      }
    } else if (kind === "i") {
      var source = imageList[Number(node[5])];
      if (!source) continue;
      try {
        var raw = String(source);
        var comma = raw.indexOf(",");
        var image = figma.createImage(
          figma.base64Decode(comma >= 0 ? raw.slice(comma + 1) : raw),
        );
        var imageRect = figma.createRectangle();
        imageRect.name = "Image";
        imageRect.resize(
          Math.max(0.1, Number(node[3]) || 0.1),
          Math.max(0.1, Number(node[4]) || 0.1),
        );
        imageRect.fills = [
          { type: "IMAGE", scaleMode: "FILL", imageHash: image.hash },
        ];
        parent.appendChild(imageRect);
        imageRect.x = (Number(node[1]) || 0) - offsetX;
        imageRect.y = (Number(node[2]) || 0) - offsetY;
        imageRect.opacity = Math.min(1, Math.max(0, Number(node[6]) || 1));
        if (Number(node[7])) imageRect.rotation = Number(node[7]);
      } catch (e) {
        /* skip unreadable image */
      }
    }
  }

  return component;
}

// ---------- main ----------
async function importTokens(t: any) {
  var tokens = t.tokens || {};
  var tokenNames = Object.keys(tokens);
  if (!tokenNames.length) {
    throw new Error("No tokens found in the manifest.");
  }

  var typography = t.typography || { sans: null, serif: null, mono: null };
  var radiusRem = typeof t.radius === "number" ? t.radius : 0.625;
  var radiusPx = Math.max(0, radiusRem * 16);
  var shadow = t.shadow || null;
  var docs: any[] = t.docs && Array.isArray(t.docs.pages) ? t.docs.pages : [];
  // The web export now sends tokens only. Any legacy docs snapshot is ignored:
  // the Button page is generated from the native component set below.
  var hasDocs = false;

  // -- Fonts: labels/meta use Inter + Source Code Pro; previews use the design families.
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  await figma.loadFontAsync({ family: "Inter", style: "Medium" });
  await figma.loadFontAsync({ family: "Inter", style: "Bold" });
  try {
    await figma.loadFontAsync({ family: "Source Code Pro", style: "Regular" });
  } catch (e) {}
  try {
    await figma.loadFontAsync({ family: "Source Code Pro", style: "Medium" });
  } catch (e) {}

  var sansFont = await loadFigmaFont(typography.sans || "Inter", "Regular");
  var sansFamily = sansFont ? sansFont.family : "Inter";
  var sansLoaded = await loadFigmaFont(typography.sans || "Inter", "SemiBold");
  var sansSemiboldFamily = sansLoaded ? sansLoaded.family : sansFamily;
  var sansSemiboldStyle = sansLoaded ? sansLoaded.style : "Regular";
  var sansMediumFont = await loadFigmaFont(
    typography.sans || "Inter",
    "Medium",
  );
  var sansMediumFamily = sansMediumFont ? sansMediumFont.family : sansFamily;
  var sansMediumStyle = sansMediumFont ? sansMediumFont.style : "Regular";
  var serifFont = typography.serif
    ? await loadFigmaFont(typography.serif, "Regular")
    : null;
  var monoFont = typography.mono
    ? await loadFigmaFont(typography.mono, "Regular")
    : null;

  var projectName =
    (t.name || "Iroha Design System").trim() || "Iroha Design System";
  var projectDescription = (t.description || "").trim();

  // ── Root frame: stack every section so nothing overlaps on the canvas ──
  var root = makeFrame(projectName + " · Documentation", "VERTICAL", 48);
  root.paddingLeft =
    root.paddingRight =
    root.paddingTop =
    root.paddingBottom =
      48;
  root.fills = solid("#F8FAFC");
  root.cornerRadius = 32;
  root.x = 0;
  root.y = 0;
  figma.currentPage.appendChild(root);

  // ── Variables: one collection, single mode (Light) ──
  var varMap: Record<string, Variable> = {};
  var collection = figma.variables.createVariableCollection("Design Tokens");
  var lightModeId = collection.modes[0].modeId;
  collection.renameMode(lightModeId, "Light");

  for (var name of tokenNames) {
    var entry = tokens[name];
    var v = figma.variables.createVariable(name, collection, "COLOR");
    v.setValueForMode(lightModeId, parseColor(entry.light));
    varMap[name] = v;
    currentLightHex[name] = entry.light;
  }

  // ── Paint styles: one per token, bound to its variable ──
  for (var name2 of tokenNames) {
    try {
      var ps = figma.createPaintStyle();
      ps.name = name2;
      var base = hexToRgb(currentLightHex[name2]);
      ps.paints = [
        figma.variables.setBoundVariableForPaint(
          { type: "SOLID", color: base },
          "color",
          varMap[name2],
        ),
      ] as Paint[];
    } catch (e) {
      /* keep going without this style */
    }
  }

  // ── Cover: project introduction ──
  {
    var cover = makeFrame("Cover", "VERTICAL", 20, 48);
    cover.resize(1024, 1);
    cover.primaryAxisSizingMode = "AUTO";
    cover.counterAxisSizingMode = "FIXED";
    cover.counterAxisAlignItems = "MIN";
    cover.fills = tokenPaint("card", varMap);
    cover.strokes = tokenPaint("border", varMap);
    cover.strokeWeight = 1;
    cover.strokeAlign = "INSIDE";
    cover.cornerRadius = Math.max(radiusPx * 2.6, 12);

    var eyebrow = makeTokenText(
      "DESIGN SYSTEM",
      10,
      "Medium",
      "muted-foreground",
      varMap,
      "Eyebrow",
    );
    eyebrow.letterSpacing = { unit: "PIXELS", value: 1.6 };
    cover.appendChild(eyebrow);

    cover.appendChild(
      makeWrappedText(
        projectName,
        40,
        sansSemiboldStyle,
        "foreground",
        varMap,
        928,
        "Title",
        sansSemiboldFamily,
      ),
    );
    if (projectDescription) {
      cover.appendChild(
        makeWrappedText(
          projectDescription,
          14,
          "Regular",
          "muted-foreground",
          varMap,
          720,
          "Description",
          sansFamily,
        ),
      );
    }

    // Full palette strip — one chip per color token.
    var paletteStrip = makeFrame("Palette", "HORIZONTAL", 4);
    paletteStrip.fills = [];
    for (var pName of tokenNames) {
      var chip = figma.createRectangle();
      chip.name = pName;
      chip.resize(24, 24);
      chip.cornerRadius = 6;
      chip.fills = tokenPaint(pName, varMap);
      chip.strokes = tokenPaint("border", varMap);
      chip.strokeWeight = 1;
      chip.strokeAlign = "INSIDE";
      paletteStrip.appendChild(chip);
    }
    cover.appendChild(paletteStrip);

    var statRow = makeFrame("Summary", "HORIZONTAL", 12);
    statRow.fills = [];

    function coverStat(label: string, value: string) {
      var card = makeFrame("Stat · " + label, "VERTICAL", 4, 16, 14);
      card.resize(223, 1);
      card.primaryAxisSizingMode = "AUTO";
      card.counterAxisSizingMode = "FIXED";
      card.counterAxisAlignItems = "MIN";
      card.cornerRadius = rad(1.8);
      card.fills = tokenPaint("muted", varMap);
      card.appendChild(
        makeTokenText(label, 10, "Medium", "muted-foreground", varMap, "Label"),
      );
      card.appendChild(
        makeTokenText(
          value,
          16,
          sansSemiboldStyle,
          "foreground",
          varMap,
          "Value",
          sansSemiboldFamily,
        ),
      );
      return card;
    }

    var families: string[] = [];
    if (typography.sans) families.push("Sans");
    if (typography.serif) families.push("Serif");
    if (typography.mono) families.push("Mono");
    statRow.appendChild(coverStat("COLORS", tokenNames.length + " tokens"));
    statRow.appendChild(
      coverStat("TYPOGRAPHY", families.length ? families.join(" · ") : "Inter"),
    );
    statRow.appendChild(
      coverStat("RADIUS", String(Number(radiusPx.toFixed(2))) + " px"),
    );
    statRow.appendChild(
      coverStat("ELEVATION", shadow ? "4 shadow tiers" : "No shadow"),
    );
    cover.appendChild(statRow);

    root.appendChild(cover);
  }

  // ── Section: Colors ──
  var frameColors = makeSectionFrame(
    "Colors",
    "Colors",
    "Shadcn color tokens · bound to the Design Tokens variables",
  );
  var colorGrid = makeFrame("Tokens", "VERTICAL", 12);
  var PER_ROW = 3;
  for (var i = 0; i < tokenNames.length; i += PER_ROW) {
    var row = makeFrame("Row", "HORIZONTAL", 12);
    for (var j = i; j < Math.min(i + PER_ROW, tokenNames.length); j++) {
      var name3 = tokenNames[j];
      var entry3 = tokens[name3];
      var card = makeFrame("Token · " + name3, "VERTICAL", 8);
      card.resize(180, 116);
      card.primaryAxisSizingMode = "FIXED";
      card.counterAxisSizingMode = "FIXED";

      var box = figma.createRectangle();
      box.name = "Color";
      box.resize(180, 56);
      box.cornerRadius = 10;
      box.fills = tokenPaint(name3, varMap);
      card.appendChild(box);

      var labels = makeFrame("Labels", "VERTICAL", 2);
      labels.fills = [];
      labels.appendChild(
        makeText(name3, 11, "Medium", "#1A1A1A", "Name", "Source Code Pro"),
      );
      labels.appendChild(
        makeText(
          entry3.light.toUpperCase(),
          9,
          "Regular",
          "#7A7A7A",
          "Values",
          "Source Code Pro",
        ),
      );
      card.appendChild(labels);
      row.appendChild(card);
    }
    colorGrid.appendChild(row);
  }
  frameColors.appendChild(colorGrid);
  root.appendChild(frameColors);

  // ── Typography: text styles + preview section ──
  var typeStyleMap: Record<string, string> = {};
  var frameTypo: FrameNode | null = null;
  {
    var styles = [
      {
        key: "heading",
        label: "Heading",
        family: sansSemiboldFamily,
        style: sansSemiboldStyle,
        size: 24,
        lh: 32,
      },
      {
        key: "body",
        label: "Body",
        family: sansFamily,
        style: "Regular",
        size: 14,
        lh: 20,
      },
    ];
    if (serifFont) {
      styles.push({
        key: "serif",
        label: "Serif",
        family: serifFont.family,
        style: serifFont.style,
        size: 16,
        lh: 24,
      });
    }
    if (monoFont) {
      styles.push({
        key: "mono",
        label: "Mono",
        family: monoFont.family,
        style: monoFont.style,
        size: 13,
        lh: 20,
      });
    }

    frameTypo = makeSectionFrame(
      "Typography",
      "Typography",
      "Text styles generated from the design's font families",
    );
    var typoList = makeFrame("Styles", "VERTICAL", 24);

    for (var st of styles) {
      var ts = figma.createTextStyle();
      ts.name = st.label;
      ts.fontName = { family: st.family, style: st.style };
      ts.fontSize = st.size;
      ts.lineHeight = { unit: "PIXELS", value: st.lh };
      typeStyleMap[st.key] = ts.id;

      var tRow = makeFrame("Type · " + st.label, "VERTICAL", 6);
      tRow.fills = [];
      var preview = figma.createText();
      preview.name = "Preview";
      preview.fontName = { family: st.family, style: st.style };
      preview.fontSize = st.size;
      preview.characters = "The quick brown fox jumps over the lazy dog";
      preview.fills = solid("#1A1A1A");
      try {
        await preview.setTextStyleIdAsync(ts.id);
      } catch (e) {
        /* manual font stays */
      }
      tRow.appendChild(preview);
      tRow.appendChild(
        makeText(
          st.label +
            "  ·  " +
            st.family +
            " " +
            st.style +
            "  ·  " +
            st.size +
            "/" +
            st.lh,
          11,
          "Regular",
          "#7A7A7A",
          "Meta",
          "Source Code Pro",
        ),
      );
      typoList.appendChild(tRow);
    }
    frameTypo.appendChild(typoList);
    root.appendChild(frameTypo);
  }

  // ── Corner: radius variable + preview tiers ──
  var frameCorner = makeSectionFrame(
    "Corner",
    "Corner",
    "Base radius of the design — rounded utilities derive from this value",
  );
  try {
    var rVar = figma.variables.createVariable("radius", collection, "FLOAT");
    rVar.setValueForMode(lightModeId, radiusPx);
  } catch (e) {
    /* continue without the variable */
  }

  var cornerRow = makeFrame("Corners", "HORIZONTAL", 24);
  cornerRow.counterAxisAlignItems = "MIN";
  var CORNER_TIERS = [
    { name: "sm", factor: 0.5 },
    { name: "md", factor: 1 },
    { name: "lg", factor: 1.5 },
    { name: "xl", factor: 2 },
  ];
  for (var tier of CORNER_TIERS) {
    var r = Math.round(radiusPx * tier.factor);
    var crGroup = makeFrame("Corner · " + tier.name, "VERTICAL", 10);
    crGroup.fills = [];
    var crBox = figma.createRectangle();
    crBox.name = "Preview";
    crBox.resize(80, 80);
    crBox.fills = tokenPaint("primary", varMap);
    crBox.cornerRadius = r;
    crGroup.appendChild(crBox);
    var crLabel = makeFrame("Label", "VERTICAL", 2);
    crLabel.fills = [];
    crLabel.appendChild(makeText(tier.name, 12, "Medium", "#1A1A1A", "Name"));
    crLabel.appendChild(
      makeText(r + "px", 11, "Regular", "#7A7A7A", "Value", "Source Code Pro"),
    );
    crGroup.appendChild(crLabel);
    cornerRow.appendChild(crGroup);
  }
  frameCorner.appendChild(cornerRow);
  root.appendChild(frameCorner);

  // ── Shadow: effect styles for the Tailwind tiers + previews ──
  if (shadow) {
    var SHADOW_TIERS = [
      { name: "sm", factor: 0.5 },
      { name: "md", factor: 1 },
      { name: "lg", factor: 1.5 },
      { name: "xl", factor: 2 },
    ];

    for (var tier2 of SHADOW_TIERS) {
      try {
        var es = figma.createEffectStyle();
        es.name = "Shadow/" + tier2.name;
        es.effects = makeShadows(shadow, tier2.factor);
      } catch (e) {
        /* continue */
      }
    }

    var frameShadow = makeSectionFrame(
      "Shadow",
      "Shadow",
      "Elevation tiers derived from the design's shadow config",
    );
    var shadowRow = makeFrame("Shadows", "HORIZONTAL", 32);
    for (var tier3 of SHADOW_TIERS) {
      var shGroup = makeFrame("Shadow · " + tier3.name, "VERTICAL", 12);
      var shBox = figma.createRectangle();
      shBox.name = "Preview";
      shBox.resize(80, 80);
      shBox.cornerRadius = 12;
      shBox.fills = solid("#FFFFFF");
      shBox.effects = makeShadows(shadow, tier3.factor);
      shGroup.appendChild(shBox);
      var shLabel = makeFrame("Label", "VERTICAL", 2);
      shLabel.fills = [];
      shLabel.appendChild(
        makeText(tier3.name, 12, "Medium", "#1A1A1A", "Name"),
      );
      shLabel.appendChild(
        makeText(
          "x" + tier3.factor,
          11,
          "Regular",
          "#7A7A7A",
          "Value",
          "Source Code Pro",
        ),
      );
      shGroup.appendChild(shLabel);
      shadowRow.appendChild(shGroup);
    }
    frameShadow.appendChild(shadowRow);
    root.appendChild(frameShadow);
  }

  // ── Tailwind primitives: color palette + spacing scale ──
  var twColorCollection =
    figma.variables.createVariableCollection("Tailwind Colors");
  var twColorModeId = twColorCollection.modes[0].modeId;
  twColorCollection.renameMode(twColorModeId, "Light");
  var twColorVars: Record<string, Variable> = {};
  for (var twFamily of TAILWIND_COLORS) {
    for (
      var twShadeIndex = 0;
      twShadeIndex < TAILWIND_SHADES.length;
      twShadeIndex++
    ) {
      var twShadeName = twFamily.name + "/" + TAILWIND_SHADES[twShadeIndex];
      var twVariableName = tailwindVariableName(
        twFamily.name + "-" + TAILWIND_SHADES[twShadeIndex],
      );
      var twShadeVar = figma.variables.createVariable(
        twVariableName,
        twColorCollection,
        "COLOR",
      );
      twShadeVar.setValueForMode(
        twColorModeId,
        parseColor(twFamily.shades[twShadeIndex]),
      );
      var twShadeStyle = figma.createPaintStyle();
      twShadeStyle.name = "Tailwind/" + twShadeName;
      twShadeStyle.paints = [
        figma.variables.setBoundVariableForPaint(
          { type: "SOLID", color: hexToRgb(twFamily.shades[twShadeIndex]) },
          "color",
          twShadeVar,
        ),
      ] as Paint[];
      twColorVars[twShadeName] = twShadeVar;
    }
  }
  var twWhiteVar = figma.variables.createVariable(
    "white",
    twColorCollection,
    "COLOR",
  );
  twWhiteVar.setValueForMode(twColorModeId, parseColor("#FFFFFF"));
  var twWhiteStyle = figma.createPaintStyle();
  twWhiteStyle.name = "Tailwind/white";
  twWhiteStyle.paints = [
    figma.variables.setBoundVariableForPaint(
      { type: "SOLID", color: hexToRgb("#FFFFFF") },
      "color",
      twWhiteVar,
    ),
  ] as Paint[];
  var twBlackVar = figma.variables.createVariable(
    "black",
    twColorCollection,
    "COLOR",
  );
  twBlackVar.setValueForMode(twColorModeId, parseColor("#000000"));
  var twBlackStyle = figma.createPaintStyle();
  twBlackStyle.name = "Tailwind/black";
  twBlackStyle.paints = [
    figma.variables.setBoundVariableForPaint(
      { type: "SOLID", color: hexToRgb("#000000") },
      "color",
      twBlackVar,
    ),
  ] as Paint[];

  var frameTailwind = makeSectionFrame(
    "Tailwind Colors",
    "Tailwind Colors",
    "Tailwind v4 primitive palette · " +
      TAILWIND_COLORS.length +
      " families × " +
      TAILWIND_SHADES.length +
      " shades · bound to the Tailwind Colors variables",
  );
  var twFamilies = makeFrame("Palette", "VERTICAL", 16);
  twFamilies.fills = [];

  function addTailwindSwatch(
    rowNode: FrameNode,
    name: string,
    hex: string,
    variable: Variable,
  ) {
    var swatch = makeFrame(name, "VERTICAL", 4);
    swatch.fills = [];
    swatch.resize(60, 1);
    swatch.primaryAxisSizingMode = "AUTO";
    swatch.counterAxisSizingMode = "FIXED";
    swatch.counterAxisAlignItems = "MIN";

    var chip = figma.createRectangle();
    chip.name = name + " · " + hex.toUpperCase();
    chip.resize(60, 40);
    chip.cornerRadius = 6;
    chip.fills = [
      figma.variables.setBoundVariableForPaint(
        { type: "SOLID", color: hexToRgb(hex) },
        "color",
        variable,
      ),
    ] as Paint[];
    chip.strokes = tokenPaint("border", varMap);
    chip.strokeWeight = 1;
    chip.strokeAlign = "INSIDE";
    swatch.appendChild(chip);

    var labels = makeFrame("Label", "VERTICAL", 0);
    labels.fills = [];
    labels.appendChild(
      makeText(
        name.split("/")[1] || name,
        9,
        "Medium",
        "#1A1A1A",
        "Shade",
        "Source Code Pro",
      ),
    );
    labels.appendChild(
      makeText(
        hex.toUpperCase(),
        8,
        "Regular",
        "#7A7A7A",
        "Hex",
        "Source Code Pro",
      ),
    );
    swatch.appendChild(labels);
    rowNode.appendChild(swatch);
  }

  for (var twFam of TAILWIND_COLORS) {
    var twFamilyBlock = makeFrame(twFam.name, "VERTICAL", 6);
    twFamilyBlock.fills = [];
    twFamilyBlock.appendChild(
      makeText(
        twFam.name,
        12,
        "Medium",
        "#1A1A1A",
        "Family",
        "Source Code Pro",
      ),
    );
    var twShadeRow = makeFrame("Shades", "HORIZONTAL", 6);
    twShadeRow.fills = [];
    for (var twSi = 0; twSi < TAILWIND_SHADES.length; twSi++) {
      var twKey = twFam.name + "/" + TAILWIND_SHADES[twSi];
      addTailwindSwatch(
        twShadeRow,
        twKey,
        twFam.shades[twSi],
        twColorVars[twKey],
      );
    }
    twFamilyBlock.appendChild(twShadeRow);
    twFamilies.appendChild(twFamilyBlock);
  }

  var twBaseBlock = makeFrame("base", "VERTICAL", 6);
  twBaseBlock.fills = [];
  twBaseBlock.appendChild(
    makeText("base", 12, "Medium", "#1A1A1A", "Family", "Source Code Pro"),
  );
  var twBaseRow = makeFrame("Shades", "HORIZONTAL", 6);
  twBaseRow.fills = [];
  addTailwindSwatch(twBaseRow, "white", "#FFFFFF", twWhiteVar);
  addTailwindSwatch(twBaseRow, "black", "#000000", twBlackVar);
  twBaseBlock.appendChild(twBaseRow);
  twFamilies.appendChild(twBaseBlock);

  frameTailwind.appendChild(twFamilies);
  root.appendChild(frameTailwind);

  // ── Tailwind spacing scale ──
  var twSpacingCollection =
    figma.variables.createVariableCollection("Tailwind Spacing");
  var twSpacingModeId = twSpacingCollection.modes[0].modeId;
  twSpacingCollection.renameMode(twSpacingModeId, "Light");
  var twSpacingVars: Record<string, Variable> = {};
  for (var twSpace of TAILWIND_SPACING) {
    var twVariableName = tailwindVariableName("spacing-" + twSpace.name);
    var twSpaceVar = figma.variables.createVariable(
      twVariableName,
      twSpacingCollection,
      "FLOAT",
    );
    twSpaceVar.setValueForMode(twSpacingModeId, twSpace.px);
    try {
      twSpaceVar.scopes = ["WIDTH_HEIGHT", "GAP"];
    } catch (e) {
      /* keep default scopes */
    }
    twSpacingVars[twSpace.name] = twSpaceVar;
  }

  var frameSpacing = makeSectionFrame(
    "Tailwind Spacing",
    "Spacing",
    "Tailwind spacing scale · 4px base · bound to the Tailwind Spacing variables",
  );
  var twSpaceList = makeFrame("Scale", "VERTICAL", 8);
  twSpaceList.fills = [];
  for (var twStep of TAILWIND_SPACING) {
    var twStepRow = makeFrame("spacing/" + twStep.name, "HORIZONTAL", 12);
    twStepRow.fills = [];
    twStepRow.counterAxisAlignItems = "CENTER";

    var twStepKey = makeText(
      twStep.name,
      10,
      "Medium",
      "#1A1A1A",
      "Name",
      "Source Code Pro",
    );
    twStepKey.textAutoResize = "HEIGHT";
    twStepKey.resize(56, 14);
    twStepRow.appendChild(twStepKey);

    var twStepBar = makeBox(
      "Bar",
      Math.max(twStep.px, 1),
      12,
      tokenPaint("primary", varMap),
      3,
    );
    try {
      twStepBar.setBoundVariable("width", twSpacingVars[twStep.name]);
    } catch (e) {
      /* keep fixed preview */
    }
    twStepRow.appendChild(twStepBar);

    var twStepValue = makeText(
      twStep.px + " px",
      10,
      "Regular",
      "#7A7A7A",
      "Value",
      "Source Code Pro",
    );
    twStepValue.textAutoResize = "HEIGHT";
    twStepValue.resize(64, 14);
    twStepRow.appendChild(twStepValue);

    twSpaceList.appendChild(twStepRow);
  }
  frameSpacing.appendChild(twSpaceList);
  root.appendChild(frameSpacing);

  // ── Button component set (variants × sizes, bound to variables) ──
  // Mirrors web/src/components/ui/button.tsx: every size is 14px text,
  // h-8 / h-9 / h-10, px-3 / px-3 / px-4, rounded-4xl.
  var BUTTON_SIZES = [
    { name: "Sm", px: 12, height: 32, font: 14, gap: 4 },
    { name: "Default", px: 12, height: 36, font: 14, gap: 6 },
    { name: "Lg", px: 16, height: 40, font: 14, gap: 6 },
  ];
  var BUTTON_VARIANTS = [
    {
      name: "Default",
      bg: "primary",
      fg: "primary-foreground",
      border: null,
      fadeBg: 1,
    },
    {
      name: "Secondary",
      bg: "secondary",
      fg: "secondary-foreground",
      border: "border",
      fadeBg: 1,
    },
    {
      name: "Outline",
      bg: "background",
      fg: "foreground",
      border: "border",
      fadeBg: 1,
    },
    { name: "Ghost", bg: null, fg: "foreground", border: null, fadeBg: 1 },
    {
      name: "Destructive",
      bg: "destructive",
      fg: "destructive",
      border: null,
      fadeBg: 0.1,
    },
    { name: "Link", bg: null, fg: "primary", border: null, fadeBg: 1 },
  ];

  var btnComps: ComponentNode[] = [];
  var btnCompMap: Record<string, ComponentNode> = {};
  var bodyStyleId = typeStyleMap["body"] || null;

  for (var variant of BUTTON_VARIANTS) {
    for (var size of BUTTON_SIZES) {
      var comp = figma.createComponent();
      comp.name = "Variant=" + variant.name + ", Size=" + size.name;
      comp.layoutMode = "HORIZONTAL";
      comp.primaryAxisSizingMode = "AUTO";
      comp.counterAxisSizingMode = "AUTO";
      comp.primaryAxisAlignItems = "CENTER";
      comp.counterAxisAlignItems = "CENTER";
      comp.itemSpacing = size.gap;
      comp.paddingLeft = comp.paddingRight = size.px;
      comp.paddingTop = comp.paddingBottom = 0;
      comp.minHeight = size.height;
      comp.cornerRadius = 32;
      var bgPaints = variant.bg ? tokenPaint(variant.bg, varMap) : [];
      comp.fills =
        variant.fadeBg < 1 ? fade(bgPaints, variant.fadeBg) : bgPaints;
      comp.strokes = variant.border ? tokenPaint(variant.border, varMap) : [];
      comp.strokeWeight = variant.border ? 1 : 0;
      comp.strokeAlign = "INSIDE";

      var labelProp = comp.addComponentProperty("Label", "TEXT", "Button");
      var txt = figma.createText();
      txt.name = "Label";
      txt.fontName = { family: sansMediumFamily, style: sansMediumStyle };
      txt.fontSize = size.font;
      txt.lineHeight = { unit: "PIXELS", value: 20 };
      txt.characters = "Button";
      txt.fills = tokenPaint(variant.fg, varMap);
      comp.appendChild(txt);
      txt.componentPropertyReferences = { characters: labelProp };

      btnComps.push(comp);
      btnCompMap[variant.name + "|" + size.name] = comp;
    }
  }

  if (btnComps.length) {
    var btnSet = figma.combineAsVariants(btnComps, figma.currentPage);
    btnSet.name = "Button";
    btnSet.fills = [];
    btnSet.strokes = [{ type: "SOLID", color: { r: 0.6, g: 0.4, b: 1 } }];
    btnSet.strokeWeight = 2;
    btnSet.dashPattern = [8, 4];
    btnSet.strokeAlign = "INSIDE";

    // Layout: one row per variant, sizes left → right.
    var sizeOrder: Record<string, number> = { Sm: 0, Default: 1, Lg: 2 };
    var byVariant: Record<string, FrameNode[]> = {};
    for (var ci = 0; ci < btnSet.children.length; ci++) {
      var ch = btnSet.children[ci] as FrameNode;
      ch.primaryAxisSizingMode = "AUTO";
      ch.counterAxisSizingMode = "AUTO";
      var vk = (ch.name.match(/Variant=([^,]+)/) || [])[1] || "Other";
      if (!byVariant[vk]) byVariant[vk] = [];
      byVariant[vk].push(ch);
    }
    var padH = 32,
      padV = 32,
      colGap = 16,
      rowGap = 20;
    var curY = padV,
      maxRowWidth = 0;
    for (var variant2 of BUTTON_VARIANTS) {
      var rowNodes = (byVariant[variant2.name] || []).sort(function (a, b) {
        var sa = (a.name.match(/Size=(\w+)/) || [])[1] || "Default";
        var sb = (b.name.match(/Size=(\w+)/) || [])[1] || "Default";
        return (sizeOrder[sa] || 1) - (sizeOrder[sb] || 1);
      });
      var curX = padH,
        maxH = 0;
      for (var node of rowNodes) {
        node.x = curX;
        node.y = curY;
        curX += node.width + colGap;
        if (node.height > maxH) maxH = node.height;
      }
      var rowWidth = curX - colGap + padH;
      if (rowWidth > maxRowWidth) maxRowWidth = rowWidth;
      curY += maxH + rowGap;
    }
    btnSet.resize(maxRowWidth, curY - rowGap + padV);

    var frameBtn = makeSectionFrame(
      "Button",
      "Button",
      "Default shadcn variants bound to the design tokens",
    );
    frameBtn.appendChild(btnSet);
    root.appendChild(frameBtn);
  }

  // ── Badge component set ──
  var BADGE_VARIANTS = [
    { name: "Default", bg: "primary", fg: "primary-foreground", border: null },
    {
      name: "Secondary",
      bg: "secondary",
      fg: "secondary-foreground",
      border: null,
    },
    {
      name: "Destructive",
      bg: "destructive",
      fg: "destructive-foreground",
      border: null,
    },
    { name: "Outline", bg: null, fg: "foreground", border: "border" },
  ];
  var badgeComps: ComponentNode[] = [];
  for (var bv of BADGE_VARIANTS) {
    var bComp = figma.createComponent();
    bComp.name = "Variant=" + bv.name;
    bComp.layoutMode = "HORIZONTAL";
    bComp.primaryAxisSizingMode = "AUTO";
    bComp.counterAxisSizingMode = "AUTO";
    bComp.primaryAxisAlignItems = "CENTER";
    bComp.counterAxisAlignItems = "CENTER";
    bComp.paddingLeft = bComp.paddingRight = 10;
    bComp.paddingTop = bComp.paddingBottom = 3;
    bComp.cornerRadius = 999;
    bComp.fills = bv.bg ? tokenPaint(bv.bg, varMap) : [];
    bComp.strokes = bv.border ? tokenPaint(bv.border, varMap) : [];
    bComp.strokeWeight = bv.border ? 1 : 0;
    bComp.strokeAlign = "INSIDE";

    var bLabelProp = bComp.addComponentProperty("Label", "TEXT", "Badge");
    var bTxt = figma.createText();
    bTxt.name = "Label";
    bTxt.fontName = { family: sansSemiboldFamily, style: sansSemiboldStyle };
    bTxt.fontSize = 12;
    bTxt.characters = "Badge";
    bTxt.fills = tokenPaint(bv.fg, varMap);
    bComp.appendChild(bTxt);
    bTxt.componentPropertyReferences = { characters: bLabelProp };
    badgeComps.push(bComp);
  }

  if (badgeComps.length) {
    var badgeSet = figma.combineAsVariants(badgeComps, figma.currentPage);
    badgeSet.name = "Badge";
    badgeSet.fills = [];
    badgeSet.strokes = [{ type: "SOLID", color: { r: 0.6, g: 0.4, b: 1 } }];
    badgeSet.strokeWeight = 2;
    badgeSet.dashPattern = [8, 4];
    badgeSet.strokeAlign = "INSIDE";

    var bPad = 32,
      bGap = 16,
      bX = bPad,
      bMaxH = 0;
    for (var ci2 = 0; ci2 < badgeSet.children.length; ci2++) {
      var ch2 = badgeSet.children[ci2] as FrameNode;
      ch2.primaryAxisSizingMode = "AUTO";
      ch2.counterAxisSizingMode = "AUTO";
      ch2.x = bX;
      ch2.y = bPad;
      bX += ch2.width + bGap;
      if (ch2.height > bMaxH) bMaxH = ch2.height;
    }
    badgeSet.resize(bX - bGap + bPad, bMaxH + bPad * 2);

    var frameBadge = makeSectionFrame(
      "Badge",
      "Badge",
      "Default shadcn variants bound to the design tokens",
    );
    frameBadge.appendChild(badgeSet);
    root.appendChild(frameBadge);
  }

  // ── Extra shadcn/ui components ──
  var uiMediumFamily = sansFamily === "Inter" ? "Inter" : sansSemiboldFamily;
  var uiMediumStyle = sansFamily === "Inter" ? "Medium" : sansSemiboldStyle;

  function rad(factor: number) {
    return Math.max(0, Math.round(radiusPx * factor));
  }

  function addSetBlock(
    parent: FrameNode,
    title: string,
    set: ComponentSetNode,
  ) {
    var block = makeFrame("Block · " + title, "VERTICAL", 10);
    block.fills = [];
    block.appendChild(makeText(title, 14, "Medium", "#334155", "Label"));
    block.appendChild(set);
    parent.appendChild(block);
  }

  function miniButton(
    label: string,
    variant: "default" | "outline" | "destructive",
  ) {
    var b = makeFrame("Button", "HORIZONTAL", 0);
    b.paddingLeft = b.paddingRight = 12;
    b.paddingTop = b.paddingBottom = 6;
    b.cornerRadius = rad(0.8);
    b.primaryAxisAlignItems = "CENTER";
    b.counterAxisAlignItems = "CENTER";
    if (variant === "default") {
      b.fills = tokenPaint("primary", varMap);
    } else if (variant === "destructive") {
      b.fills = tokenPaint("destructive", varMap);
    } else {
      b.fills = [];
      b.strokes = tokenPaint("border", varMap);
      b.strokeWeight = 1;
      b.strokeAlign = "INSIDE";
    }
    var fg =
      variant === "default"
        ? "primary-foreground"
        : variant === "destructive"
          ? "destructive-foreground"
          : "foreground";
    b.appendChild(
      makeTokenText(
        label,
        12,
        uiMediumStyle,
        fg,
        varMap,
        "Label",
        uiMediumFamily,
      ),
    );
    return b;
  }

  function avatarCircle(px: number, initials: string, fontSize: number) {
    var f = makeFrame("Avatar", "HORIZONTAL", 0);
    f.resize(px, px);
    f.primaryAxisSizingMode = "FIXED";
    f.counterAxisSizingMode = "FIXED";
    f.primaryAxisAlignItems = "CENTER";
    f.counterAxisAlignItems = "CENTER";
    f.cornerRadius = px / 2;
    f.fills = tokenPaint("muted", varMap);
    f.strokes = tokenPaint("border", varMap);
    f.strokeWeight = 1;
    f.strokeAlign = "INSIDE";
    f.appendChild(
      makeTokenText(
        initials,
        fontSize,
        uiMediumStyle,
        "muted-foreground",
        varMap,
        "Fallback",
        uiMediumFamily,
      ),
    );
    return f;
  }

  // Forms
  function buildInputComponent(state: string): ComponentNode {
    var c = makeComponent("Input", "VERTICAL", 6);
    c.resize(240, 1);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";

    var label = makeTokenText(
      "Email",
      13,
      uiMediumStyle,
      state === "Disabled" ? "muted-foreground" : "foreground",
      varMap,
      "Label",
      uiMediumFamily,
    );
    label.textAutoResize = "HEIGHT";
    label.resize(240, 18);
    c.appendChild(label);

    var field = makeFrame("Field", "HORIZONTAL", 0, 12);
    field.resize(240, 36);
    field.primaryAxisSizingMode = "FIXED";
    field.counterAxisSizingMode = "FIXED";
    field.primaryAxisAlignItems = "MIN";
    field.counterAxisAlignItems = "CENTER";
    field.cornerRadius = rad(2.2);
    field.fills = fade(tokenPaint("input", varMap, "#E5E5E5"), 0.5);
    if (state === "Focus") {
      field.strokes = tokenPaint("ring", varMap, "#A3A3A3");
      field.strokeWeight = 2;
      field.strokeAlign = "INSIDE";
    } else if (state === "Invalid") {
      field.strokes = tokenPaint("destructive", varMap, "#DC2626");
      field.strokeWeight = 1;
      field.strokeAlign = "INSIDE";
    } else if (state === "Disabled") {
      field.opacity = 0.5;
    }
    var inputToken =
      state === "Default" || state === "Disabled"
        ? "muted-foreground"
        : "foreground";
    var inputText =
      state === "Default" || state === "Disabled"
        ? "Placeholder"
        : "Input value";
    field.appendChild(
      makeTokenText(
        inputText,
        14,
        "Regular",
        inputToken,
        varMap,
        "Value",
        sansFamily,
      ),
    );
    c.appendChild(field);

    var helper = makeTokenText(
      "We'll never share your email.",
      12,
      "Regular",
      state === "Invalid" ? "destructive" : "muted-foreground",
      varMap,
      "Helper",
      sansFamily,
    );
    helper.textAutoResize = "HEIGHT";
    helper.resize(240, 16);
    c.appendChild(helper);
    return c;
  }

  function buildTextareaComponent(state: string): ComponentNode {
    var c = makeComponent("Textarea", "VERTICAL", 6);
    c.resize(260, 1);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";

    var label = makeTokenText(
      "Message",
      13,
      uiMediumStyle,
      state === "Disabled" ? "muted-foreground" : "foreground",
      varMap,
      "Label",
      uiMediumFamily,
    );
    label.textAutoResize = "HEIGHT";
    label.resize(260, 18);
    c.appendChild(label);

    var field = makeFrame("Field", "VERTICAL", 0, 12);
    field.resize(260, 96);
    field.primaryAxisSizingMode = "FIXED";
    field.counterAxisSizingMode = "FIXED";
    field.primaryAxisAlignItems = "MIN";
    field.counterAxisAlignItems = "MIN";
    field.cornerRadius = rad(1.8);
    field.fills = fade(tokenPaint("input", varMap, "#E5E5E5"), 0.5);
    if (state === "Focus") {
      field.strokes = tokenPaint("ring", varMap, "#A3A3A3");
      field.strokeWeight = 2;
      field.strokeAlign = "INSIDE";
    } else if (state === "Invalid") {
      field.strokes = tokenPaint("destructive", varMap, "#DC2626");
      field.strokeWeight = 1;
      field.strokeAlign = "INSIDE";
    } else if (state === "Disabled") {
      field.opacity = 0.5;
    }
    var taToken =
      state === "Default" || state === "Disabled"
        ? "muted-foreground"
        : "foreground";
    var taText =
      state === "Default" || state === "Disabled"
        ? "Write something..."
        : "Textarea value";
    var ta = makeTokenText(
      taText,
      14,
      "Regular",
      taToken,
      varMap,
      "Value",
      sansFamily,
    );
    ta.textAutoResize = "HEIGHT";
    ta.resize(236, 24);
    field.appendChild(ta);
    c.appendChild(field);

    var helper = makeTokenText(
      "You can write up to 500 characters.",
      12,
      "Regular",
      state === "Invalid" ? "destructive" : "muted-foreground",
      varMap,
      "Helper",
      sansFamily,
    );
    helper.textAutoResize = "HEIGHT";
    helper.resize(260, 16);
    c.appendChild(helper);
    return c;
  }

  function buildLabelComponent(state: string): ComponentNode {
    var c = makeComponent("Label", "HORIZONTAL", 0);
    c.fills = [];
    c.appendChild(
      makeTokenText(
        "Label",
        14,
        uiMediumStyle,
        state === "Disabled" ? "muted-foreground" : "foreground",
        varMap,
        "Label",
        uiMediumFamily,
      ),
    );
    if (state === "Disabled") c.opacity = 0.5;
    return c;
  }

  function buildCheckboxComponent(state: string): ComponentNode {
    var c = makeComponent("Checkbox", "HORIZONTAL", 0);
    c.resize(16, 16);
    c.primaryAxisSizingMode = "FIXED";
    c.counterAxisSizingMode = "FIXED";
    c.primaryAxisAlignItems = "CENTER";
    c.counterAxisAlignItems = "CENTER";
    c.cornerRadius = 5;
    var checked = state === "Checked" || state === "Indeterminate";
    c.fills = checked
      ? tokenPaint("primary", varMap)
      : fade(tokenPaint("input", varMap, "#E5E5E5"), 0.9);
    if (state === "Checked") {
      c.appendChild(
        makeIcon("check", tokenHex("primary-foreground", "#FFFFFF"), 14),
      );
    } else if (state === "Indeterminate") {
      c.appendChild(
        makeIcon("minus", tokenHex("primary-foreground", "#FFFFFF"), 14),
      );
    }
    if (state === "Disabled") c.opacity = 0.5;
    return c;
  }

  function buildRadioComponent(state: string): ComponentNode {
    var c = makeComponent("Radio Group", "HORIZONTAL", 10);
    c.fills = [];
    c.counterAxisAlignItems = "CENTER";
    var selected = state === "Selected";
    var control = makeFrame("Control", "NONE");
    control.resize(16, 16);
    control.clipsContent = false;
    var circle = makeCircle(
      "Circle",
      16,
      selected
        ? tokenPaint("primary", varMap)
        : fade(tokenPaint("input", varMap, "#E5E5E5"), 0.9),
    );
    circle.x = 0;
    circle.y = 0;
    control.appendChild(circle);
    if (selected) {
      var dot = makeCircle(
        "Indicator",
        8,
        solid(tokenHex("primary-foreground", "#FFFFFF")),
      );
      dot.x = 4;
      dot.y = 4;
      control.appendChild(dot);
    }
    c.appendChild(control);
    c.appendChild(
      makeTokenText(
        "Option",
        14,
        "Regular",
        "foreground",
        varMap,
        "Label",
        sansFamily,
      ),
    );
    if (state === "Disabled") c.opacity = 0.5;
    return c;
  }

  function buildSwitchComponent(state: string): ComponentNode {
    var on = state === "On";
    var c = makeComponent("Switch", "HORIZONTAL", 0, 2, 0);
    c.resize(44, 20);
    c.primaryAxisSizingMode = "FIXED";
    c.counterAxisSizingMode = "FIXED";
    c.primaryAxisAlignItems = on ? "MAX" : "MIN";
    c.counterAxisAlignItems = "CENTER";
    c.cornerRadius = 999;
    c.fills = on
      ? tokenPaint("primary", varMap)
      : fade(tokenPaint("input", varMap, "#E5E5E5"), 0.9);
    if (state === "Disabled") c.opacity = 0.5;
    c.appendChild(
      makeBox("Thumb", 24, 16, solid(tokenHex("background", "#FFFFFF")), 999),
    );
    return c;
  }

  function buildSelectComponent(state: string): ComponentNode {
    var c = makeComponent("Select", "VERTICAL", 6);
    c.resize(220, 1);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";

    var label = makeTokenText(
      "Country",
      13,
      uiMediumStyle,
      state === "Disabled" ? "muted-foreground" : "foreground",
      varMap,
      "Label",
      uiMediumFamily,
    );
    label.textAutoResize = "HEIGHT";
    label.resize(220, 18);
    c.appendChild(label);

    var field = makeFrame("Field", "HORIZONTAL", 8, 12);
    field.resize(220, 36);
    field.primaryAxisSizingMode = "FIXED";
    field.counterAxisSizingMode = "FIXED";
    field.primaryAxisAlignItems = "MIN";
    field.counterAxisAlignItems = "CENTER";
    field.cornerRadius = rad(2.2);
    field.fills = fade(tokenPaint("input", varMap, "#E5E5E5"), 0.5);
    if (state === "Focus") {
      field.strokes = tokenPaint("ring", varMap, "#A3A3A3");
      field.strokeWeight = 2;
      field.strokeAlign = "INSIDE";
    } else if (state === "Invalid") {
      field.strokes = tokenPaint("destructive", varMap, "#DC2626");
      field.strokeWeight = 1;
      field.strokeAlign = "INSIDE";
    } else if (state === "Disabled") {
      field.opacity = 0.5;
    }
    var value = makeTokenText(
      "Select an option",
      14,
      "Regular",
      "muted-foreground",
      varMap,
      "Value",
      sansFamily,
    );
    value.layoutGrow = 1;
    field.appendChild(value);
    field.appendChild(
      makeIcon("chevron-down", tokenHex("muted-foreground", "#737373"), 16),
    );
    c.appendChild(field);

    var helper = makeTokenText(
      "Select the country for shipping.",
      12,
      "Regular",
      state === "Invalid" ? "destructive" : "muted-foreground",
      varMap,
      "Helper",
      sansFamily,
    );
    helper.textAutoResize = "HEIGHT";
    helper.resize(220, 16);
    c.appendChild(helper);
    return c;
  }

  // Display
  function buildCardComponent(size: string): ComponentNode {
    var small = size === "Sm";
    var pad = small ? 16 : 24;
    var c = makeComponent("Card", "VERTICAL", 12, pad, pad);
    c.resize(320, 200);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";
    c.cornerRadius = rad(2.6);
    c.fills = tokenPaint("card", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.effects = makeShadows(shadow, 0.8);

    var header = makeFrame("Header", "VERTICAL", 4);
    header.fills = [];
    header.appendChild(
      makeTokenText(
        "Card Title",
        small ? 14 : 16,
        uiMediumStyle,
        "card-foreground",
        varMap,
        "Title",
        uiMediumFamily,
      ),
    );
    header.appendChild(
      makeTokenText(
        "Card description goes here.",
        13,
        "Regular",
        "muted-foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    c.appendChild(header);

    var content = makeFrame("Content", "VERTICAL", 0);
    content.fills = [];
    content.appendChild(
      makeTokenText(
        "Card content with supporting text.",
        13,
        "Regular",
        "card-foreground",
        varMap,
        "Body",
        sansFamily,
      ),
    );
    c.appendChild(content);

    var footer = makeFrame("Footer", "HORIZONTAL", 8);
    footer.resize(320 - pad * 2, 1);
    footer.primaryAxisSizingMode = "FIXED";
    footer.counterAxisSizingMode = "AUTO";
    footer.fills = [];
    footer.primaryAxisAlignItems = "MAX";
    footer.counterAxisAlignItems = "CENTER";
    footer.appendChild(miniButton("Cancel", "outline"));
    footer.appendChild(miniButton("Continue", "default"));
    c.appendChild(footer);
    return c;
  }

  function buildAlertComponent(variant: string): ComponentNode {
    var destructive = variant === "Destructive";
    var c = makeComponent("Alert", "VERTICAL", 4, 16, 14);
    c.resize(320, 80);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";
    c.cornerRadius = rad(1.8);
    c.fills = tokenPaint("card", varMap);
    c.strokes = tokenPaint(destructive ? "destructive" : "border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.appendChild(
      makeTokenText(
        "Alert Title",
        14,
        uiMediumStyle,
        destructive ? "destructive" : "card-foreground",
        varMap,
        "Title",
        uiMediumFamily,
      ),
    );
    c.appendChild(
      makeTokenText(
        "This is an alert description.",
        13,
        "Regular",
        destructive ? "destructive" : "muted-foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    return c;
  }

  function buildAvatarComponent(
    sizeName: string,
    px: number,
    fontSize: number,
  ): ComponentNode {
    var c = makeComponent("Avatar", "HORIZONTAL", 0);
    c.resize(px, px);
    c.primaryAxisSizingMode = "FIXED";
    c.counterAxisSizingMode = "FIXED";
    c.primaryAxisAlignItems = "CENTER";
    c.counterAxisAlignItems = "CENTER";
    c.cornerRadius = px / 2;
    c.fills = tokenPaint("muted", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.appendChild(
      makeTokenText(
        "IR",
        fontSize,
        uiMediumStyle,
        "muted-foreground",
        varMap,
        "Fallback",
        uiMediumFamily,
      ),
    );
    return c;
  }

  function buildTableComponent(striped: boolean): ComponentNode {
    function cell(
      text: string,
      width: number,
      header: boolean,
      colorToken: string,
    ) {
      var cellFrame = makeFrame("Cell", "HORIZONTAL", 0);
      cellFrame.resize(width, 24);
      cellFrame.primaryAxisSizingMode = "FIXED";
      cellFrame.counterAxisSizingMode = "FIXED";
      cellFrame.primaryAxisAlignItems = "MIN";
      cellFrame.counterAxisAlignItems = "CENTER";
      cellFrame.appendChild(
        makeTokenText(
          text,
          13,
          header ? uiMediumStyle : "Regular",
          colorToken,
          varMap,
          "Text",
          header ? uiMediumFamily : sansFamily,
        ),
      );
      return cellFrame;
    }

    function tableRow(cells: string[], header: boolean, bg: Paint[] | null) {
      var row = makeFrame("Row", "HORIZONTAL", 0);
      row.paddingLeft = row.paddingRight = 16;
      row.paddingTop = row.paddingBottom = 12;
      row.resize(480, 44);
      row.primaryAxisSizingMode = "FIXED";
      row.counterAxisSizingMode = "AUTO";
      row.counterAxisAlignItems = "CENTER";
      if (bg && bg.length) row.fills = bg;
      row.strokes = tokenPaint("border", varMap);
      row.strokeWeight = 1;
      row.strokeAlign = "INSIDE";
      row.strokeTopWeight = 0;
      row.strokeLeftWeight = 0;
      row.strokeRightWeight = 0;
      row.strokeBottomWeight = 1;
      row.appendChild(
        cell(cells[0], 180, header, header ? "card-foreground" : "foreground"),
      );
      row.appendChild(
        cell(
          cells[1],
          140,
          header,
          header ? "card-foreground" : "muted-foreground",
        ),
      );
      row.appendChild(
        cell(
          cells[2],
          128,
          header,
          header ? "card-foreground" : "muted-foreground",
        ),
      );
      return row;
    }

    var c = makeComponent("Table", "VERTICAL", 0);
    c.resize(480, 200);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";
    c.cornerRadius = rad(1.2);
    c.fills = tokenPaint("card", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.clipsContent = true;

    c.appendChild(
      tableRow(["Name", "Status", "Role"], true, tokenPaint("muted", varMap)),
    );
    var rows = [
      ["Alice Johnson", "Active", "Admin"],
      ["Bob Smith", "Pending", "Editor"],
      ["Carol Lee", "Active", "Viewer"],
    ];
    for (var ri = 0; ri < rows.length; ri++) {
      var rowBg =
        striped && ri % 2 === 1 ? fade(tokenPaint("muted", varMap), 0.5) : null;
      c.appendChild(tableRow(rows[ri], false, rowBg));
    }
    return c;
  }

  function buildProgressComponent(value: number): ComponentNode {
    var c = makeComponent("Progress", "HORIZONTAL", 0);
    c.resize(240, 12);
    c.primaryAxisSizingMode = "FIXED";
    c.counterAxisSizingMode = "FIXED";
    c.cornerRadius = 999;
    c.clipsContent = true;
    c.fills = tokenPaint("muted", varMap);
    var width = Math.max(1, Math.round((240 * value) / 100));
    c.appendChild(
      makeBox("Indicator", width, 12, tokenPaint("primary", varMap), 999),
    );
    return c;
  }

  function buildSkeletonComponent(type: string): ComponentNode {
    var c = makeComponent("Skeleton", "HORIZONTAL", 0);
    c.fills = tokenPaint("muted", varMap);
    if (type === "Text") {
      c.resize(240, 12);
      c.cornerRadius = rad(1.8);
    } else if (type === "Circle") {
      c.resize(40, 40);
      c.cornerRadius = 20;
    } else {
      c.resize(280, 160);
      c.cornerRadius = rad(2.6);
    }
    c.primaryAxisSizingMode = "FIXED";
    c.counterAxisSizingMode = "FIXED";
    return c;
  }

  function buildSeparatorComponent(orientation: string): ComponentNode {
    var c = makeComponent("Separator", "HORIZONTAL", 0);
    c.fills = tokenPaint("border", varMap);
    if (orientation === "Vertical") {
      c.resize(1, 80);
    } else {
      c.resize(240, 1);
    }
    c.primaryAxisSizingMode = "FIXED";
    c.counterAxisSizingMode = "FIXED";
    return c;
  }

  // Navigation
  function buildBreadcrumbComponent(collapsed: boolean): ComponentNode {
    var c = makeComponent("Breadcrumb", "HORIZONTAL", 8);
    c.fills = [];
    c.counterAxisAlignItems = "CENTER";
    c.appendChild(
      makeTokenText(
        "Home",
        13,
        "Regular",
        "muted-foreground",
        varMap,
        "Link",
        sansFamily,
      ),
    );
    c.appendChild(
      makeIcon("chevron-right", tokenHex("muted-foreground", "#737373"), 14),
    );
    if (collapsed) {
      c.appendChild(
        makeIcon("ellipsis", tokenHex("muted-foreground", "#737373"), 16),
      );
    } else {
      c.appendChild(
        makeTokenText(
          "Library",
          13,
          "Regular",
          "muted-foreground",
          varMap,
          "Link",
          sansFamily,
        ),
      );
    }
    c.appendChild(
      makeIcon("chevron-right", tokenHex("muted-foreground", "#737373"), 14),
    );
    c.appendChild(
      makeTokenText(
        "Data",
        13,
        uiMediumStyle,
        "foreground",
        varMap,
        "Page",
        uiMediumFamily,
      ),
    );
    return c;
  }

  function buildPaginationComponent(compact: boolean): ComponentNode {
    function pageButton(
      label: string,
      active: boolean,
      icon?: string,
      iconAfter?: boolean,
    ) {
      var b = makeFrame("Page", "HORIZONTAL", icon ? 6 : 0);
      b.paddingLeft = b.paddingRight = 10;
      b.paddingTop = b.paddingBottom = 6;
      b.primaryAxisAlignItems = "CENTER";
      b.counterAxisAlignItems = "CENTER";
      b.cornerRadius = rad(0.8);
      if (active) {
        b.strokes = tokenPaint("border", varMap);
        b.strokeWeight = 1;
        b.strokeAlign = "INSIDE";
      }
      var iconColor = tokenHex(
        active ? "foreground" : "muted-foreground",
        "#737373",
      );
      if (icon && !iconAfter) b.appendChild(makeIcon(icon, iconColor, 16));
      if (label)
        b.appendChild(
          makeTokenText(
            label,
            13,
            active ? uiMediumStyle : "Regular",
            active ? "foreground" : "muted-foreground",
            varMap,
            "Label",
            active ? uiMediumFamily : sansFamily,
          ),
        );
      if (icon && iconAfter) b.appendChild(makeIcon(icon, iconColor, 16));
      return b;
    }

    var c = makeComponent("Pagination", "HORIZONTAL", 4);
    c.fills = [];
    c.counterAxisAlignItems = "CENTER";
    c.appendChild(pageButton("Previous", false, "chevron-left"));
    c.appendChild(pageButton("1", false));
    c.appendChild(pageButton("2", true));
    c.appendChild(pageButton("3", false));
    if (!compact) c.appendChild(pageButton("", false, "ellipsis"));
    c.appendChild(pageButton("Next", false, "chevron-right", true));
    return c;
  }

  function buildTabsComponent(variant: string): ComponentNode {
    var line = variant === "Line";
    var c = makeComponent("Tabs", "VERTICAL", 12);
    c.fills = [];
    c.counterAxisAlignItems = "MIN";

    var list = makeFrame("Tabs List", "HORIZONTAL", line ? 4 : 0);
    list.paddingLeft = list.paddingRight = line ? 0 : 4;
    list.paddingTop = list.paddingBottom = line ? 0 : 4;
    list.cornerRadius = line ? 0 : 999;
    list.fills = line ? [] : tokenPaint("muted", varMap);
    var labels = ["Account", "Password", "Settings"];
    for (var ti = 0; ti < labels.length; ti++) {
      var trigger = makeFrame("Trigger", "HORIZONTAL", 0);
      trigger.paddingLeft = trigger.paddingRight = 14;
      trigger.paddingTop = trigger.paddingBottom = 6;
      trigger.cornerRadius = 999;
      if (!line && ti === 0) {
        trigger.fills = tokenPaint("background", varMap);
        trigger.strokes = tokenPaint("border", varMap);
        trigger.strokeWeight = 1;
        trigger.strokeAlign = "INSIDE";
      } else if (line && ti === 0) {
        trigger.strokes = tokenPaint("foreground", varMap);
        trigger.strokeWeight = 1;
        trigger.strokeAlign = "INSIDE";
        trigger.strokeTopWeight = 0;
        trigger.strokeLeftWeight = 0;
        trigger.strokeRightWeight = 0;
        trigger.strokeBottomWeight = 2;
      }
      trigger.appendChild(
        makeTokenText(
          labels[ti],
          13,
          ti === 0 ? uiMediumStyle : "Regular",
          ti === 0 ? "foreground" : "muted-foreground",
          varMap,
          "Label",
          ti === 0 ? uiMediumFamily : sansFamily,
        ),
      );
      list.appendChild(trigger);
    }
    c.appendChild(list);

    var content = makeFrame("Tabs Content", "VERTICAL", 0);
    content.fills = [];
    content.paddingTop = 4;
    content.appendChild(
      makeTokenText(
        "Tab content goes here.",
        13,
        "Regular",
        "foreground",
        varMap,
        "Body",
        sansFamily,
      ),
    );
    c.appendChild(content);
    return c;
  }

  function buildAccordionComponent(open: boolean): ComponentNode {
    var c = makeComponent("Accordion", "VERTICAL", 0);
    c.resize(320, open ? 140 : 52);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";
    c.cornerRadius = rad(1.8);
    c.fills = tokenPaint("card", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.clipsContent = true;

    var trigger = makeFrame("Trigger", "HORIZONTAL", 8);
    trigger.paddingLeft = trigger.paddingRight = 16;
    trigger.paddingTop = trigger.paddingBottom = 14;
    trigger.resize(320, 48);
    trigger.primaryAxisSizingMode = "FIXED";
    trigger.counterAxisSizingMode = "AUTO";
    trigger.counterAxisAlignItems = "CENTER";
    var title = makeTokenText(
      "Is it accessible?",
      14,
      uiMediumStyle,
      "foreground",
      varMap,
      "Title",
      uiMediumFamily,
    );
    title.layoutGrow = 1;
    trigger.appendChild(title);
    trigger.appendChild(
      makeIcon(
        open ? "chevron-up" : "chevron-down",
        tokenHex("muted-foreground", "#737373"),
        16,
      ),
    );
    c.appendChild(trigger);

    if (open) {
      var divider = makeBox("Divider", 320, 1, tokenPaint("border", varMap));
      divider.layoutAlign = "STRETCH";
      c.appendChild(divider);
      var content = makeFrame("Content", "VERTICAL", 0);
      content.paddingLeft = content.paddingRight = 16;
      content.paddingTop = 12;
      content.paddingBottom = 16;
      content.resize(320, 1);
      content.primaryAxisSizingMode = "AUTO";
      content.counterAxisSizingMode = "FIXED";
      var body = makeTokenText(
        "Yes. It adheres to the WAI-ARIA design pattern.",
        13,
        "Regular",
        "muted-foreground",
        varMap,
        "Body",
        sansFamily,
      );
      body.textAutoResize = "HEIGHT";
      body.resize(288, 20);
      content.appendChild(body);
      c.appendChild(content);
    }
    return c;
  }

  // Overlays
  function buildDialogComponent(variant: string): ComponentNode {
    var destructive = variant === "Destructive";
    var c = makeComponent("Dialog", "VERTICAL", 16, 24, 24);
    c.resize(400, 200);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";
    c.cornerRadius = rad(2.6);
    c.fills = tokenPaint("popover", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.effects = makeShadows(shadow, 1.4);

    var topRow = makeFrame("Top", "HORIZONTAL", 0);
    topRow.resize(352, 24);
    topRow.primaryAxisSizingMode = "FIXED";
    topRow.counterAxisSizingMode = "AUTO";
    topRow.counterAxisAlignItems = "CENTER";
    var title = makeTokenText(
      "Dialog Title",
      18,
      uiMediumStyle,
      destructive ? "destructive" : "popover-foreground",
      varMap,
      "Title",
      uiMediumFamily,
    );
    title.layoutGrow = 1;
    topRow.appendChild(title);
    topRow.appendChild(
      makeIcon("x", tokenHex("muted-foreground", "#737373"), 16),
    );
    c.appendChild(topRow);
    c.appendChild(
      makeTokenText(
        "This is a dialog description.",
        13,
        "Regular",
        "muted-foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    c.appendChild(
      makeTokenText(
        "Dialog content with supporting text.",
        13,
        "Regular",
        "popover-foreground",
        varMap,
        "Body",
        sansFamily,
      ),
    );

    var footer = makeFrame("Footer", "HORIZONTAL", 8);
    footer.resize(352, 1);
    footer.primaryAxisSizingMode = "FIXED";
    footer.counterAxisSizingMode = "AUTO";
    footer.fills = [];
    footer.primaryAxisAlignItems = "MAX";
    footer.counterAxisAlignItems = "CENTER";
    footer.appendChild(miniButton("Cancel", "outline"));
    footer.appendChild(
      miniButton("Continue", destructive ? "destructive" : "default"),
    );
    c.appendChild(footer);
    return c;
  }

  function buildDropdownComponent(open: boolean): ComponentNode {
    function menuItem(label: string, destructive: boolean) {
      var row = makeFrame("Item", "HORIZONTAL", 0);
      row.paddingLeft = row.paddingRight = 10;
      row.paddingTop = row.paddingBottom = 8;
      row.resize(208, 1);
      row.primaryAxisSizingMode = "FIXED";
      row.counterAxisSizingMode = "AUTO";
      row.cornerRadius = rad(1.4);
      row.appendChild(
        makeTokenText(
          label,
          13,
          uiMediumStyle,
          destructive ? "destructive" : "popover-foreground",
          varMap,
          "Label",
          uiMediumFamily,
        ),
      );
      return row;
    }

    var c = makeComponent("Dropdown Menu", "VERTICAL", 8);
    c.fills = [];
    c.counterAxisAlignItems = "MIN";
    c.appendChild(miniButton("Options", "outline"));
    if (open) {
      var menu = makeFrame("Menu", "VERTICAL", 2);
      menu.paddingLeft = menu.paddingRight = 6;
      menu.paddingTop = menu.paddingBottom = 6;
      menu.resize(220, 1);
      menu.primaryAxisSizingMode = "AUTO";
      menu.counterAxisSizingMode = "FIXED";
      menu.counterAxisAlignItems = "MIN";
      menu.cornerRadius = rad(2.2);
      menu.fills = tokenPaint("popover", varMap);
      menu.strokes = tokenPaint("border", varMap);
      menu.strokeWeight = 1;
      menu.strokeAlign = "INSIDE";
      menu.effects = makeShadows(shadow, 1);
      menu.appendChild(
        makeTokenText(
          "My Account",
          11,
          "Regular",
          "muted-foreground",
          varMap,
          "Group Label",
          sansFamily,
        ),
      );
      menu.appendChild(menuItem("Profile", false));
      menu.appendChild(menuItem("Settings", false));
      var divider = makeBox("Divider", 196, 1, tokenPaint("border", varMap));
      divider.layoutAlign = "STRETCH";
      menu.appendChild(divider);
      menu.appendChild(menuItem("Delete", true));
      c.appendChild(menu);
    }
    return c;
  }

  function buildTooltipComponent(withShortcut: boolean): ComponentNode {
    var c = makeComponent("Tooltip", "VERTICAL", 4);
    c.fills = [];
    c.counterAxisAlignItems = "CENTER";
    var bubble = makeFrame("Bubble", "HORIZONTAL", 8);
    bubble.paddingLeft = bubble.paddingRight = 12;
    bubble.paddingTop = bubble.paddingBottom = 6;
    bubble.cornerRadius = rad(1.4);
    bubble.fills = tokenPaint("foreground", varMap);
    bubble.counterAxisAlignItems = "CENTER";
    bubble.appendChild(
      makeTokenText(
        "Tooltip",
        12,
        uiMediumStyle,
        "background",
        varMap,
        "Label",
        uiMediumFamily,
      ),
    );
    if (withShortcut) {
      var kbd = makeFrame("Kbd", "HORIZONTAL", 0);
      kbd.paddingLeft = kbd.paddingRight = 5;
      kbd.paddingTop = kbd.paddingBottom = 1;
      kbd.cornerRadius = rad(0.6);
      kbd.fills = fade(tokenPaint("background", varMap), 0.15);
      kbd.appendChild(
        makeTokenText(
          "Cmd K",
          10,
          "Regular",
          "background",
          varMap,
          "Shortcut",
          sansFamily,
        ),
      );
      bubble.appendChild(kbd);
    }
    c.appendChild(bubble);
    c.appendChild(
      makeGlyph(
        "Arrow",
        "M 0 0 L 10 0 L 5 5 Z",
        tokenHex("foreground", "#000000"),
        10,
      ),
    );
    return c;
  }

  function buildPopoverComponent(withForm: boolean): ComponentNode {
    var c = makeComponent("Popover", "VERTICAL", 12, 16, 16);
    c.resize(288, 140);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";
    c.cornerRadius = rad(2.2);
    c.fills = tokenPaint("popover", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.effects = makeShadows(shadow, 1);
    c.appendChild(
      makeTokenText(
        "Dimensions",
        14,
        uiMediumStyle,
        "popover-foreground",
        varMap,
        "Title",
        uiMediumFamily,
      ),
    );
    c.appendChild(
      makeTokenText(
        "Set the dimensions for the layer.",
        12,
        "Regular",
        "muted-foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    if (withForm) {
      var row = makeFrame("Row", "HORIZONTAL", 8);
      row.fills = [];
      row.counterAxisAlignItems = "CENTER";
      var input = makeFrame("Input", "HORIZONTAL", 0, 10);
      input.resize(180, 32);
      input.primaryAxisSizingMode = "FIXED";
      input.counterAxisSizingMode = "FIXED";
      input.paddingTop = input.paddingBottom = 0;
      input.counterAxisAlignItems = "CENTER";
      input.cornerRadius = rad(2.2);
      input.fills = fade(tokenPaint("input", varMap), 0.5);
      input.appendChild(
        makeTokenText(
          "100%",
          12,
          "Regular",
          "foreground",
          varMap,
          "Value",
          sansFamily,
        ),
      );
      row.appendChild(input);
      row.appendChild(miniButton("Set", "default"));
      c.appendChild(row);
    }
    return c;
  }

  function buildHoverCardComponent(compact: boolean): ComponentNode {
    var c = makeComponent("Hover Card", "VERTICAL", 10, 16, 16);
    c.resize(288, 140);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";
    c.cornerRadius = rad(2.2);
    c.fills = tokenPaint("popover", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.effects = makeShadows(shadow, 1);

    var header = makeFrame("Header", "HORIZONTAL", 10);
    header.fills = [];
    header.counterAxisAlignItems = "CENTER";
    header.appendChild(avatarCircle(40, "IR", 14));
    var names = makeFrame("Names", "VERTICAL", 2);
    names.fills = [];
    names.appendChild(
      makeTokenText(
        "Iroha Studio",
        14,
        uiMediumStyle,
        "popover-foreground",
        varMap,
        "Name",
        uiMediumFamily,
      ),
    );
    names.appendChild(
      makeTokenText(
        "@iroha",
        12,
        "Regular",
        "muted-foreground",
        varMap,
        "Handle",
        sansFamily,
      ),
    );
    header.appendChild(names);
    c.appendChild(header);
    if (!compact) {
      c.appendChild(
        makeTokenText(
          "Design tokens, components, and themes for modern product teams.",
          12,
          "Regular",
          "muted-foreground",
          varMap,
          "Description",
          sansFamily,
        ),
      );
    }
    return c;
  }

  function buildSheetComponent(side: string): ComponentNode {
    var c = makeComponent("Sheet", "VERTICAL", 16, 24, 24);
    c.resize(320, 400);
    c.primaryAxisSizingMode = "FIXED";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";
    c.fills = tokenPaint("popover", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.strokeTopWeight = 0;
    c.strokeBottomWeight = 0;
    c.strokeLeftWeight = side === "Right" ? 1 : 0;
    c.strokeRightWeight = side === "Left" ? 1 : 0;
    c.clipsContent = true;

    var topRow = makeFrame("Top", "HORIZONTAL", 0);
    topRow.resize(272, 24);
    topRow.primaryAxisSizingMode = "FIXED";
    topRow.counterAxisSizingMode = "AUTO";
    topRow.counterAxisAlignItems = "CENTER";
    var title = makeTokenText(
      "Sheet Title",
      16,
      uiMediumStyle,
      "popover-foreground",
      varMap,
      "Title",
      uiMediumFamily,
    );
    title.layoutGrow = 1;
    topRow.appendChild(title);
    topRow.appendChild(
      makeIcon("x", tokenHex("muted-foreground", "#737373"), 16),
    );
    c.appendChild(topRow);
    c.appendChild(
      makeTokenText(
        "This is a sheet description.",
        13,
        "Regular",
        "muted-foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    var divider = makeBox("Divider", 272, 1, tokenPaint("border", varMap));
    divider.layoutAlign = "STRETCH";
    c.appendChild(divider);
    c.appendChild(
      makeTokenText(
        "Sheet content with supporting text and actions.",
        13,
        "Regular",
        "popover-foreground",
        varMap,
        "Body",
        sansFamily,
      ),
    );
    c.appendChild(miniButton("Continue", "default"));
    return c;
  }

  // Interactive
  function buildToggleComponent(variant: string, state: string): ComponentNode {
    var outline = variant === "Outline";
    var on = state === "On";
    var c = makeComponent("Toggle", "HORIZONTAL", 6, 14, 0);
    c.resize(90, 36);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.primaryAxisAlignItems = "CENTER";
    c.counterAxisAlignItems = "CENTER";
    c.cornerRadius = rad(3.0);
    if (on) {
      c.fills = tokenPaint("muted", varMap);
    } else {
      c.fills = [];
    }
    if (outline) {
      c.strokes = tokenPaint("input", varMap);
      c.strokeWeight = 1;
      c.strokeAlign = "INSIDE";
    }
    c.appendChild(
      makeTokenText(
        "Toggle",
        13,
        uiMediumStyle,
        on ? "foreground" : "muted-foreground",
        varMap,
        "Label",
        uiMediumFamily,
      ),
    );
    return c;
  }

  function buildSliderComponent(value: number): ComponentNode {
    var c = makeComponent("Slider", "NONE");
    c.resize(240, 24);
    c.fills = [];
    var track = makeBox(
      "Track",
      240,
      8,
      fade(tokenPaint("input", varMap, "#E5E5E5"), 0.9),
      999,
    );
    track.x = 0;
    track.y = 8;
    c.appendChild(track);
    var rangeW = Math.round((240 * value) / 100);
    if (rangeW > 0) {
      var range = makeBox(
        "Range",
        rangeW,
        8,
        tokenPaint("primary", varMap),
        999,
      );
      range.x = 0;
      range.y = 8;
      c.appendChild(range);
    }
    var thumb = makeBox(
      "Thumb",
      24,
      16,
      solid(tokenHex("background", "#FFFFFF")),
      999,
      tokenPaint("border", varMap),
    );
    thumb.x = Math.max(
      0,
      Math.min(216, Math.round(((240 - 24) * value) / 100)),
    );
    thumb.y = 4;
    c.appendChild(thumb);
    return c;
  }

  function buildScrollAreaComponent(vertical: boolean): ComponentNode {
    var c = makeComponent("Scroll Area", "NONE");
    c.resize(240, 120);
    c.fills = tokenPaint("card", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.cornerRadius = rad(1.4);
    c.clipsContent = true;
    for (var li = 0; li < 5; li++) {
      var line = makeBox("Line", 180, 8, tokenPaint("muted", varMap), 4);
      line.x = 12;
      line.y = 12 + li * 20;
      c.appendChild(line);
    }
    if (vertical) {
      var vbar = makeBox(
        "Scrollbar",
        8,
        100,
        fade(tokenPaint("muted", varMap), 0.8),
        4,
      );
      vbar.x = 224;
      vbar.y = 10;
      c.appendChild(vbar);
      var vthumb = makeBox("Thumb", 8, 44, tokenPaint("border", varMap), 4);
      vthumb.x = 224;
      vthumb.y = 10;
      c.appendChild(vthumb);
    } else {
      var hbar = makeBox(
        "Scrollbar",
        220,
        8,
        fade(tokenPaint("muted", varMap), 0.8),
        4,
      );
      hbar.x = 10;
      hbar.y = 104;
      c.appendChild(hbar);
      var hthumb = makeBox("Thumb", 96, 8, tokenPaint("border", varMap), 4);
      hthumb.x = 10;
      hthumb.y = 104;
      c.appendChild(hthumb);
    }
    return c;
  }

  function buildCalendarComponent(selectedDay: number | null): ComponentNode {
    var c = makeComponent("Calendar", "VERTICAL", 12, 16, 16);
    c.resize(280, 300);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "CENTER";
    c.cornerRadius = rad(2.2);
    c.fills = tokenPaint("card", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.effects = makeShadows(shadow, 0.8);

    var header = makeFrame("Header", "HORIZONTAL", 8);
    header.resize(248, 24);
    header.primaryAxisSizingMode = "FIXED";
    header.counterAxisSizingMode = "AUTO";
    header.counterAxisAlignItems = "CENTER";
    header.appendChild(
      makeIcon("chevron-left", tokenHex("muted-foreground", "#737373"), 16),
    );
    var month = makeTokenText(
      "November 2026",
      14,
      uiMediumStyle,
      "foreground",
      varMap,
      "Month",
      uiMediumFamily,
    );
    month.layoutGrow = 1;
    month.textAlignHorizontal = "CENTER";
    header.appendChild(month);
    header.appendChild(
      makeIcon("chevron-right", tokenHex("muted-foreground", "#737373"), 16),
    );
    c.appendChild(header);

    var weekdays = makeFrame("Weekdays", "HORIZONTAL", 0);
    weekdays.fills = [];
    var dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    for (var wi = 0; wi < dayNames.length; wi++) {
      var wd = makeFrame("Weekday", "HORIZONTAL", 0);
      wd.resize(32, 20);
      wd.primaryAxisSizingMode = "FIXED";
      wd.counterAxisSizingMode = "FIXED";
      wd.primaryAxisAlignItems = "CENTER";
      wd.counterAxisAlignItems = "CENTER";
      wd.appendChild(
        makeTokenText(
          dayNames[wi],
          10,
          "Regular",
          "muted-foreground",
          varMap,
          "Label",
          sansFamily,
        ),
      );
      weekdays.appendChild(wd);
    }
    c.appendChild(weekdays);

    var day = 1;
    for (var dr = 0; dr < 5; dr++) {
      var week = makeFrame("Week", "HORIZONTAL", 0);
      week.fills = [];
      for (var dc = 0; dc < 7; dc++) {
        var cellDay = makeFrame("Day", "HORIZONTAL", 0);
        cellDay.resize(32, 32);
        cellDay.primaryAxisSizingMode = "FIXED";
        cellDay.counterAxisSizingMode = "FIXED";
        cellDay.primaryAxisAlignItems = "CENTER";
        cellDay.counterAxisAlignItems = "CENTER";
        cellDay.cornerRadius = 16;
        if (day <= 30) {
          var selected = selectedDay !== null && day === selectedDay;
          if (selected) cellDay.fills = tokenPaint("primary", varMap);
          cellDay.appendChild(
            makeTokenText(
              String(day),
              12,
              selected ? uiMediumStyle : "Regular",
              selected ? "primary-foreground" : "foreground",
              varMap,
              "Date",
              selected ? uiMediumFamily : sansFamily,
            ),
          );
          day++;
        }
        week.appendChild(cellDay);
      }
      c.appendChild(week);
    }
    return c;
  }

  // ── Section: Form controls ──
  var secForms = makeSectionFrame(
    "Components · Forms",
    "Form Controls",
    "Inputs, labels, selection controls, and select menus",
  );
  var formWrap = makeFrame("Components", "VERTICAL", 32);
  formWrap.fills = [];
  var inputSet = makeComponentSet(
    "Input",
    [
      {
        name: "State=Default",
        build: function () {
          return buildInputComponent("Default");
        },
      },
      {
        name: "State=Focus",
        build: function () {
          return buildInputComponent("Focus");
        },
      },
      {
        name: "State=Invalid",
        build: function () {
          return buildInputComponent("Invalid");
        },
      },
      {
        name: "State=Disabled",
        build: function () {
          return buildInputComponent("Disabled");
        },
      },
    ],
    2,
  );
  bindFieldProperties(inputSet, "Email", "We'll never share your email.");
  addSetBlock(formWrap, "Input", inputSet);
  var textareaSet = makeComponentSet(
    "Textarea",
    [
      {
        name: "State=Default",
        build: function () {
          return buildTextareaComponent("Default");
        },
      },
      {
        name: "State=Focus",
        build: function () {
          return buildTextareaComponent("Focus");
        },
      },
      {
        name: "State=Invalid",
        build: function () {
          return buildTextareaComponent("Invalid");
        },
      },
      {
        name: "State=Disabled",
        build: function () {
          return buildTextareaComponent("Disabled");
        },
      },
    ],
    2,
  );
  bindFieldProperties(
    textareaSet,
    "Message",
    "You can write up to 500 characters.",
  );
  addSetBlock(formWrap, "Textarea", textareaSet);
  addSetBlock(
    formWrap,
    "Label",
    makeComponentSet(
      "Label",
      [
        {
          name: "State=Default",
          build: function () {
            return buildLabelComponent("Default");
          },
        },
        {
          name: "State=Disabled",
          build: function () {
            return buildLabelComponent("Disabled");
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    formWrap,
    "Checkbox",
    makeComponentSet(
      "Checkbox",
      [
        {
          name: "State=Unchecked",
          build: function () {
            return buildCheckboxComponent("Unchecked");
          },
        },
        {
          name: "State=Checked",
          build: function () {
            return buildCheckboxComponent("Checked");
          },
        },
        {
          name: "State=Indeterminate",
          build: function () {
            return buildCheckboxComponent("Indeterminate");
          },
        },
        {
          name: "State=Disabled",
          build: function () {
            return buildCheckboxComponent("Disabled");
          },
        },
      ],
      4,
    ),
  );
  addSetBlock(
    formWrap,
    "Radio Group",
    makeComponentSet(
      "Radio Group",
      [
        {
          name: "State=Unselected",
          build: function () {
            return buildRadioComponent("Unselected");
          },
        },
        {
          name: "State=Selected",
          build: function () {
            return buildRadioComponent("Selected");
          },
        },
        {
          name: "State=Disabled",
          build: function () {
            return buildRadioComponent("Disabled");
          },
        },
      ],
      3,
    ),
  );
  addSetBlock(
    formWrap,
    "Switch",
    makeComponentSet(
      "Switch",
      [
        {
          name: "State=Off",
          build: function () {
            return buildSwitchComponent("Off");
          },
        },
        {
          name: "State=On",
          build: function () {
            return buildSwitchComponent("On");
          },
        },
        {
          name: "State=Disabled",
          build: function () {
            return buildSwitchComponent("Disabled");
          },
        },
      ],
      3,
    ),
  );
  var selectSet = makeComponentSet(
    "Select",
    [
      {
        name: "State=Default",
        build: function () {
          return buildSelectComponent("Default");
        },
      },
      {
        name: "State=Focus",
        build: function () {
          return buildSelectComponent("Focus");
        },
      },
      {
        name: "State=Invalid",
        build: function () {
          return buildSelectComponent("Invalid");
        },
      },
      {
        name: "State=Disabled",
        build: function () {
          return buildSelectComponent("Disabled");
        },
      },
    ],
    2,
  );
  bindFieldProperties(selectSet, "Country", "Select the country for shipping.");
  addSetBlock(formWrap, "Select", selectSet);
  secForms.appendChild(formWrap);
  root.appendChild(secForms);

  // ── Section: Data display ──
  var secDisplay = makeSectionFrame(
    "Components · Display",
    "Data Display",
    "Cards, alerts, avatars, tables, progress, and placeholders",
  );
  var displayWrap = makeFrame("Components", "VERTICAL", 32);
  displayWrap.fills = [];
  addSetBlock(
    displayWrap,
    "Card",
    makeComponentSet(
      "Card",
      [
        {
          name: "Size=Default",
          build: function () {
            return buildCardComponent("Default");
          },
        },
        {
          name: "Size=Sm",
          build: function () {
            return buildCardComponent("Sm");
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    displayWrap,
    "Alert",
    makeComponentSet(
      "Alert",
      [
        {
          name: "Variant=Default",
          build: function () {
            return buildAlertComponent("Default");
          },
        },
        {
          name: "Variant=Destructive",
          build: function () {
            return buildAlertComponent("Destructive");
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    displayWrap,
    "Avatar",
    makeComponentSet(
      "Avatar",
      [
        {
          name: "Size=Sm",
          build: function () {
            return buildAvatarComponent("Sm", 24, 10);
          },
        },
        {
          name: "Size=Default",
          build: function () {
            return buildAvatarComponent("Default", 32, 12);
          },
        },
        {
          name: "Size=Lg",
          build: function () {
            return buildAvatarComponent("Lg", 40, 14);
          },
        },
      ],
      3,
    ),
  );
  addSetBlock(
    displayWrap,
    "Table",
    makeComponentSet(
      "Table",
      [
        {
          name: "Variant=Default",
          build: function () {
            return buildTableComponent(false);
          },
        },
        {
          name: "Variant=Striped",
          build: function () {
            return buildTableComponent(true);
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    displayWrap,
    "Progress",
    makeComponentSet(
      "Progress",
      [
        {
          name: "Value=0",
          build: function () {
            return buildProgressComponent(0);
          },
        },
        {
          name: "Value=25",
          build: function () {
            return buildProgressComponent(25);
          },
        },
        {
          name: "Value=50",
          build: function () {
            return buildProgressComponent(50);
          },
        },
        {
          name: "Value=75",
          build: function () {
            return buildProgressComponent(75);
          },
        },
        {
          name: "Value=100",
          build: function () {
            return buildProgressComponent(100);
          },
        },
      ],
      3,
    ),
  );
  addSetBlock(
    displayWrap,
    "Skeleton",
    makeComponentSet(
      "Skeleton",
      [
        {
          name: "Type=Text",
          build: function () {
            return buildSkeletonComponent("Text");
          },
        },
        {
          name: "Type=Circle",
          build: function () {
            return buildSkeletonComponent("Circle");
          },
        },
        {
          name: "Type=Card",
          build: function () {
            return buildSkeletonComponent("Card");
          },
        },
      ],
      3,
    ),
  );
  addSetBlock(
    displayWrap,
    "Separator",
    makeComponentSet(
      "Separator",
      [
        {
          name: "Orientation=Horizontal",
          build: function () {
            return buildSeparatorComponent("Horizontal");
          },
        },
        {
          name: "Orientation=Vertical",
          build: function () {
            return buildSeparatorComponent("Vertical");
          },
        },
      ],
      2,
    ),
  );
  secDisplay.appendChild(displayWrap);
  root.appendChild(secDisplay);

  // ── Section: Navigation ──
  var secNav = makeSectionFrame(
    "Components · Navigation",
    "Navigation & Disclosure",
    "Breadcrumbs, pagination, tabs, and accordions",
  );
  var navWrap = makeFrame("Components", "VERTICAL", 32);
  navWrap.fills = [];
  addSetBlock(
    navWrap,
    "Breadcrumb",
    makeComponentSet(
      "Breadcrumb",
      [
        {
          name: "State=Default",
          build: function () {
            return buildBreadcrumbComponent(false);
          },
        },
        {
          name: "State=Collapsed",
          build: function () {
            return buildBreadcrumbComponent(true);
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    navWrap,
    "Pagination",
    makeComponentSet(
      "Pagination",
      [
        {
          name: "State=Default",
          build: function () {
            return buildPaginationComponent(false);
          },
        },
        {
          name: "State=Compact",
          build: function () {
            return buildPaginationComponent(true);
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    navWrap,
    "Tabs",
    makeComponentSet(
      "Tabs",
      [
        {
          name: "Variant=Default",
          build: function () {
            return buildTabsComponent("Default");
          },
        },
        {
          name: "Variant=Line",
          build: function () {
            return buildTabsComponent("Line");
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    navWrap,
    "Accordion",
    makeComponentSet(
      "Accordion",
      [
        {
          name: "State=Closed",
          build: function () {
            return buildAccordionComponent(false);
          },
        },
        {
          name: "State=Open",
          build: function () {
            return buildAccordionComponent(true);
          },
        },
      ],
      2,
    ),
  );
  secNav.appendChild(navWrap);
  root.appendChild(secNav);

  // ── Section: Overlays ──
  var secOverlay = makeSectionFrame(
    "Components · Overlays",
    "Overlays",
    "Dialogs, sheets, menus, popovers, hover cards, and tooltips",
  );
  var overlayWrap = makeFrame("Components", "VERTICAL", 32);
  overlayWrap.fills = [];
  addSetBlock(
    overlayWrap,
    "Dialog",
    makeComponentSet(
      "Dialog",
      [
        {
          name: "Variant=Default",
          build: function () {
            return buildDialogComponent("Default");
          },
        },
        {
          name: "Variant=Destructive",
          build: function () {
            return buildDialogComponent("Destructive");
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    overlayWrap,
    "Sheet",
    makeComponentSet(
      "Sheet",
      [
        {
          name: "Side=Right",
          build: function () {
            return buildSheetComponent("Right");
          },
        },
        {
          name: "Side=Left",
          build: function () {
            return buildSheetComponent("Left");
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    overlayWrap,
    "Dropdown Menu",
    makeComponentSet(
      "Dropdown Menu",
      [
        {
          name: "State=Closed",
          build: function () {
            return buildDropdownComponent(false);
          },
        },
        {
          name: "State=Open",
          build: function () {
            return buildDropdownComponent(true);
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    overlayWrap,
    "Popover",
    makeComponentSet(
      "Popover",
      [
        {
          name: "Variant=Default",
          build: function () {
            return buildPopoverComponent(false);
          },
        },
        {
          name: "Variant=Form",
          build: function () {
            return buildPopoverComponent(true);
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    overlayWrap,
    "Hover Card",
    makeComponentSet(
      "Hover Card",
      [
        {
          name: "State=Default",
          build: function () {
            return buildHoverCardComponent(false);
          },
        },
        {
          name: "State=Compact",
          build: function () {
            return buildHoverCardComponent(true);
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    overlayWrap,
    "Tooltip",
    makeComponentSet(
      "Tooltip",
      [
        {
          name: "Variant=Default",
          build: function () {
            return buildTooltipComponent(false);
          },
        },
        {
          name: "Variant=Shortcut",
          build: function () {
            return buildTooltipComponent(true);
          },
        },
      ],
      2,
    ),
  );
  secOverlay.appendChild(overlayWrap);
  root.appendChild(secOverlay);

  // ── Section: Interactive ──
  var secInteractive = makeSectionFrame(
    "Components · Interactive",
    "Interactive Controls",
    "Toggles, sliders, scroll areas, and calendars",
  );
  var interactiveWrap = makeFrame("Components", "VERTICAL", 32);
  interactiveWrap.fills = [];
  addSetBlock(
    interactiveWrap,
    "Toggle",
    makeComponentSet(
      "Toggle",
      [
        {
          name: "Variant=Default, State=Off",
          build: function () {
            return buildToggleComponent("Default", "Off");
          },
        },
        {
          name: "Variant=Default, State=On",
          build: function () {
            return buildToggleComponent("Default", "On");
          },
        },
        {
          name: "Variant=Outline, State=Off",
          build: function () {
            return buildToggleComponent("Outline", "Off");
          },
        },
        {
          name: "Variant=Outline, State=On",
          build: function () {
            return buildToggleComponent("Outline", "On");
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    interactiveWrap,
    "Slider",
    makeComponentSet(
      "Slider",
      [
        {
          name: "Value=0",
          build: function () {
            return buildSliderComponent(0);
          },
        },
        {
          name: "Value=50",
          build: function () {
            return buildSliderComponent(50);
          },
        },
        {
          name: "Value=100",
          build: function () {
            return buildSliderComponent(100);
          },
        },
      ],
      3,
    ),
  );
  addSetBlock(
    interactiveWrap,
    "Scroll Area",
    makeComponentSet(
      "Scroll Area",
      [
        {
          name: "Orientation=Vertical",
          build: function () {
            return buildScrollAreaComponent(true);
          },
        },
        {
          name: "Orientation=Horizontal",
          build: function () {
            return buildScrollAreaComponent(false);
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    interactiveWrap,
    "Calendar",
    makeComponentSet(
      "Calendar",
      [
        {
          name: "State=Default",
          build: function () {
            return buildCalendarComponent(18);
          },
        },
        {
          name: "State=Unselected",
          build: function () {
            return buildCalendarComponent(null);
          },
        },
      ],
      2,
    ),
  );
  secInteractive.appendChild(interactiveWrap);
  root.appendChild(secInteractive);

  // ══════════════════════════════════════════════════════════════════════════
  // Applications — the generated tokens applied to real product surfaces.
  // ══════════════════════════════════════════════════════════════════════════
  var APP_WIDTH = 1120;

  function appSurface(name: string, width: number): FrameNode {
    var f = makeFrame(name, "VERTICAL", 0);
    f.resize(width, 1);
    f.primaryAxisSizingMode = "AUTO";
    f.counterAxisSizingMode = "FIXED";
    f.counterAxisAlignItems = "MIN";
    f.fills = tokenPaint("background", varMap);
    f.strokes = tokenPaint("border", varMap);
    f.strokeWeight = 1;
    f.strokeAlign = "INSIDE";
    f.cornerRadius = Math.max(radiusPx * 2.6, 12);
    f.clipsContent = true;
    f.effects = makeShadows(shadow, 2);
    return f;
  }

  function brandMark(size: number, fontSize: number): FrameNode {
    var f = makeFrame("Mark", "HORIZONTAL", 0);
    f.resize(size, size);
    f.primaryAxisSizingMode = "FIXED";
    f.counterAxisSizingMode = "FIXED";
    f.primaryAxisAlignItems = "CENTER";
    f.counterAxisAlignItems = "CENTER";
    f.cornerRadius = rad(1.4);
    f.fills = tokenPaint("primary", varMap);
    f.appendChild(
      makeTokenText(
        "A",
        fontSize,
        sansSemiboldStyle,
        "primary-foreground",
        varMap,
        "Letter",
        sansSemiboldFamily,
      ),
    );
    return f;
  }

  function pill(label: string, bg: string, fg: string): FrameNode {
    var p = makeFrame("Badge", "HORIZONTAL", 0, 12, 5);
    p.cornerRadius = 999;
    p.fills = tokenPaint(bg, varMap);
    p.appendChild(
      makeTokenText(
        label,
        11,
        uiMediumStyle,
        fg,
        varMap,
        "Label",
        uiMediumFamily,
      ),
    );
    return p;
  }

  function wideButton(label: string, filled: boolean): FrameNode {
    var b = makeFrame("Button", "HORIZONTAL", 0, 12, 9);
    b.primaryAxisAlignItems = "CENTER";
    b.counterAxisAlignItems = "CENTER";
    b.cornerRadius = rad(1.4);
    if (filled) {
      b.fills = tokenPaint("primary", varMap);
    } else {
      b.fills = [];
      b.strokes = tokenPaint("border", varMap);
      b.strokeWeight = 1;
      b.strokeAlign = "INSIDE";
    }
    b.appendChild(
      makeTokenText(
        label,
        12,
        uiMediumStyle,
        filled ? "primary-foreground" : "foreground",
        varMap,
        "Label",
        uiMediumFamily,
      ),
    );
    b.layoutAlign = "STRETCH";
    return b;
  }

  function appCard(name: string, width: number, vertical: boolean): FrameNode {
    var c = makeFrame(name, vertical ? "VERTICAL" : "HORIZONTAL", 10, 16, 16);
    if (width > 0) {
      c.resize(width, 1);
      c.primaryAxisSizingMode = "AUTO";
      c.counterAxisSizingMode = "FIXED";
    }
    c.counterAxisAlignItems = "MIN";
    c.cornerRadius = rad(2.6);
    c.fills = tokenPaint("card", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.effects = makeShadows(shadow, 0.8);
    return c;
  }

  function buildLandingScreen(width: number): FrameNode {
    var screen = appSurface("Landing Page", width);

    // Nav
    var nav = makeFrame("Nav", "HORIZONTAL", 12, 28, 14);
    nav.resize(width, 1);
    nav.primaryAxisSizingMode = "FIXED";
    nav.counterAxisSizingMode = "AUTO";
    nav.counterAxisAlignItems = "CENTER";
    nav.fills = tokenPaint("background", varMap);
    nav.strokes = tokenPaint("border", varMap);
    nav.strokeWeight = 1;
    nav.strokeAlign = "INSIDE";
    nav.strokeTopWeight = 0;
    nav.strokeLeftWeight = 0;
    nav.strokeRightWeight = 0;
    nav.strokeBottomWeight = 1;

    var brand = makeFrame("Brand", "HORIZONTAL", 8);
    brand.fills = [];
    brand.counterAxisAlignItems = "CENTER";
    brand.appendChild(brandMark(28, 12));
    brand.appendChild(
      makeTokenText(
        "Acme",
        14,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Name",
        sansSemiboldFamily,
      ),
    );
    nav.appendChild(brand);

    var spacerA = makeFrame("Spacer", "HORIZONTAL", 0);
    spacerA.fills = [];
    spacerA.layoutGrow = 1;
    nav.appendChild(spacerA);

    var links = makeFrame("Links", "HORIZONTAL", 20);
    links.fills = [];
    links.counterAxisAlignItems = "CENTER";
    var navLabels = ["Features", "Pricing", "FAQ"];
    for (var nl = 0; nl < navLabels.length; nl++) {
      links.appendChild(
        makeTokenText(
          navLabels[nl],
          13,
          "Regular",
          "muted-foreground",
          varMap,
          "Link",
          sansFamily,
        ),
      );
    }
    nav.appendChild(links);

    var spacerB = makeFrame("Spacer", "HORIZONTAL", 0);
    spacerB.fills = [];
    spacerB.layoutGrow = 1;
    nav.appendChild(spacerB);

    var navActions = makeFrame("Actions", "HORIZONTAL", 8);
    navActions.fills = [];
    navActions.counterAxisAlignItems = "CENTER";
    navActions.appendChild(miniButton("Sign in", "outline"));
    navActions.appendChild(miniButton("Get started", "default"));
    nav.appendChild(navActions);
    screen.appendChild(nav);

    // Hero
    var hero = makeFrame("Hero", "VERTICAL", 14, 28, 56);
    hero.resize(width, 1);
    hero.primaryAxisSizingMode = "FIXED";
    hero.counterAxisSizingMode = "AUTO";
    hero.counterAxisAlignItems = "CENTER";
    hero.fills = [];
    hero.appendChild(
      pill("Introducing Acme 2.0", "secondary", "secondary-foreground"),
    );

    var headline = makeWrappedText(
      "Ship your product at the speed of thought",
      40,
      sansSemiboldStyle,
      "foreground",
      varMap,
      720,
      "Headline",
      sansSemiboldFamily,
    );
    headline.textAlignHorizontal = "CENTER";
    hero.appendChild(headline);

    var subhead = makeWrappedText(
      "Acme gives your team the building blocks to design, prototype and launch — all in one place, beautifully consistent on every screen.",
      14,
      "Regular",
      "muted-foreground",
      varMap,
      560,
      "Subhead",
      sansFamily,
    );
    subhead.textAlignHorizontal = "CENTER";
    hero.appendChild(subhead);

    var emailRow = makeFrame("Email capture", "HORIZONTAL", 8);
    emailRow.fills = [];
    emailRow.counterAxisAlignItems = "CENTER";
    var inputFrame = makeFrame("Input", "HORIZONTAL", 0, 14, 0);
    inputFrame.resize(320, 40);
    inputFrame.primaryAxisSizingMode = "FIXED";
    inputFrame.counterAxisSizingMode = "FIXED";
    inputFrame.primaryAxisAlignItems = "MIN";
    inputFrame.counterAxisAlignItems = "CENTER";
    inputFrame.cornerRadius = rad(1.8);
    inputFrame.fills = fade(tokenPaint("input", varMap, "#E5E5E5"), 0.5);
    inputFrame.appendChild(
      makeTokenText(
        "you@company.com",
        12,
        "Regular",
        "muted-foreground",
        varMap,
        "Placeholder",
        sansFamily,
      ),
    );
    emailRow.appendChild(inputFrame);
    emailRow.appendChild(miniButton("Get started", "default"));
    hero.appendChild(emailRow);

    hero.appendChild(
      makeTokenText(
        "Free 14-day trial · No credit card required",
        11,
        "Regular",
        "muted-foreground",
        varMap,
        "Caption",
        sansFamily,
      ),
    );
    screen.appendChild(hero);

    // Features
    var features = makeFrame("Features", "VERTICAL", 18, 28, 40);
    features.resize(width, 1);
    features.primaryAxisSizingMode = "FIXED";
    features.counterAxisSizingMode = "AUTO";
    features.counterAxisAlignItems = "CENTER";
    features.fills = [];
    var featuresHeading = makeTokenText(
      "Everything you need",
      26,
      sansSemiboldStyle,
      "foreground",
      varMap,
      "Title",
      sansSemiboldFamily,
    );
    featuresHeading.textAlignHorizontal = "CENTER";
    features.appendChild(featuresHeading);
    var featuresSub = makeTokenText(
      "One toolkit, endless possibilities.",
      13,
      "Regular",
      "muted-foreground",
      varMap,
      "Subtitle",
      sansFamily,
    );
    featuresSub.textAlignHorizontal = "CENTER";
    features.appendChild(featuresSub);

    var featureRow = makeFrame("Cards", "HORIZONTAL", 16);
    featureRow.fills = [];
    var featureCardW = Math.round((width - 56 - 32) / 3);
    var featureData = [
      {
        title: "Blazing fast",
        body: "Optimized defaults that keep every interaction under a frame budget.",
      },
      {
        title: "Composable blocks",
        body: "Hundreds of blocks that snap together without fighting your styles.",
      },
      {
        title: "Accessible by default",
        body: "WAI-ARIA compliant primitives with keyboard support out of the box.",
      },
    ];
    for (var fi = 0; fi < featureData.length; fi++) {
      var fc = appCard(
        "Feature · " + featureData[fi].title,
        featureCardW,
        true,
      );
      fc.counterAxisAlignItems = "CENTER";
      var iconWrap = makeFrame("Icon", "HORIZONTAL", 0);
      iconWrap.resize(40, 40);
      iconWrap.primaryAxisSizingMode = "FIXED";
      iconWrap.counterAxisSizingMode = "FIXED";
      iconWrap.primaryAxisAlignItems = "CENTER";
      iconWrap.counterAxisAlignItems = "CENTER";
      iconWrap.cornerRadius = 999;
      iconWrap.fills = tokenPaint("muted", varMap);
      iconWrap.appendChild(
        makeIcon("check", tokenHex("primary", "#000000"), 18),
      );
      fc.appendChild(iconWrap);
      var fcTitle = makeTokenText(
        featureData[fi].title,
        15,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Title",
        sansSemiboldFamily,
      );
      fcTitle.textAlignHorizontal = "CENTER";
      fc.appendChild(fcTitle);
      var fcBody = makeWrappedText(
        featureData[fi].body,
        12,
        "Regular",
        "muted-foreground",
        varMap,
        featureCardW - 48,
        "Body",
        sansFamily,
      );
      fcBody.textAlignHorizontal = "CENTER";
      fc.appendChild(fcBody);
      featureRow.appendChild(fc);
    }
    features.appendChild(featureRow);
    screen.appendChild(features);

    // Pricing
    var pricing = makeFrame("Pricing", "VERTICAL", 18, 28, 48);
    pricing.resize(width, 1);
    pricing.primaryAxisSizingMode = "FIXED";
    pricing.counterAxisSizingMode = "AUTO";
    pricing.counterAxisAlignItems = "CENTER";
    pricing.fills = [];
    var pricingHeading = makeTokenText(
      "Pricing",
      26,
      sansSemiboldStyle,
      "foreground",
      varMap,
      "Title",
      sansSemiboldFamily,
    );
    pricingHeading.textAlignHorizontal = "CENTER";
    pricing.appendChild(pricingHeading);
    var pricingSub = makeTokenText(
      "Start free, upgrade when you grow.",
      13,
      "Regular",
      "muted-foreground",
      varMap,
      "Subtitle",
      sansFamily,
    );
    pricingSub.textAlignHorizontal = "CENTER";
    pricing.appendChild(pricingSub);

    var pricingRow = makeFrame("Cards", "HORIZONTAL", 16);
    pricingRow.fills = [];
    var priceData = [
      {
        name: "Free",
        price: "$0",
        period: "",
        body: "For side projects and trying things out.",
        features: ["3 projects", "Community support", "Basic analytics"],
        cta: "Start for free",
        highlight: false,
      },
      {
        name: "Pro",
        price: "$20",
        period: "/month",
        body: "For professional builders and small teams.",
        features: [
          "Unlimited projects",
          "Priority support",
          "Advanced analytics",
          "Custom domains",
        ],
        cta: "Get started",
        highlight: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "",
        body: "For organizations with advanced needs.",
        features: [
          "SSO & SAML",
          "Dedicated support",
          "SLA guarantee",
          "Audit logs",
        ],
        cta: "Contact sales",
        highlight: false,
      },
    ];
    var priceCardW = Math.round((width - 56 - 32) / 3);
    for (var pi = 0; pi < priceData.length; pi++) {
      var pd = priceData[pi];
      var pc = appCard("Plan · " + pd.name, priceCardW, true);
      if (pd.highlight) {
        pc.strokes = tokenPaint("ring", varMap);
        pc.strokeWeight = 2;
      }
      pc.appendChild(
        makeTokenText(
          pd.name,
          15,
          sansSemiboldStyle,
          "foreground",
          varMap,
          "Name",
          sansSemiboldFamily,
        ),
      );
      var pdBody = makeWrappedText(
        pd.body,
        12,
        "Regular",
        "muted-foreground",
        varMap,
        priceCardW - 32,
        "Description",
        sansFamily,
      );
      pc.appendChild(pdBody);

      var priceLine = makeFrame("Price", "HORIZONTAL", 4);
      priceLine.fills = [];
      priceLine.counterAxisAlignItems = "MAX";
      priceLine.appendChild(
        makeTokenText(
          pd.price,
          26,
          sansSemiboldStyle,
          "foreground",
          varMap,
          "Value",
          sansSemiboldFamily,
        ),
      );
      if (pd.period) {
        priceLine.appendChild(
          makeTokenText(
            pd.period,
            12,
            "Regular",
            "muted-foreground",
            varMap,
            "Period",
            sansFamily,
          ),
        );
      }
      pc.appendChild(priceLine);

      for (var pf = 0; pf < pd.features.length; pf++) {
        var fRow = makeFrame("Feature", "HORIZONTAL", 8);
        fRow.fills = [];
        fRow.counterAxisAlignItems = "CENTER";
        fRow.appendChild(makeIcon("check", tokenHex("primary", "#000000"), 14));
        fRow.appendChild(
          makeTokenText(
            pd.features[pf],
            12,
            "Regular",
            "foreground",
            varMap,
            "Text",
            sansFamily,
          ),
        );
        pc.appendChild(fRow);
      }
      pc.appendChild(wideButton(pd.cta, pd.highlight));
      pricingRow.appendChild(pc);
    }
    pricing.appendChild(pricingRow);
    screen.appendChild(pricing);

    // Footer
    var footer = makeFrame("Footer", "VERTICAL", 12, 28, 24);
    footer.resize(width, 1);
    footer.primaryAxisSizingMode = "FIXED";
    footer.counterAxisSizingMode = "AUTO";
    footer.fills = [];
    footer.strokes = tokenPaint("border", varMap);
    footer.strokeWeight = 1;
    footer.strokeAlign = "INSIDE";
    footer.strokeTopWeight = 1;
    footer.strokeLeftWeight = 0;
    footer.strokeRightWeight = 0;
    footer.strokeBottomWeight = 0;

    var footerRow = makeFrame("Row", "HORIZONTAL", 12);
    footerRow.fills = [];
    footerRow.counterAxisAlignItems = "CENTER";
    var footerBrand = makeFrame("Brand", "HORIZONTAL", 8);
    footerBrand.fills = [];
    footerBrand.counterAxisAlignItems = "CENTER";
    footerBrand.appendChild(brandMark(28, 12));
    footerBrand.appendChild(
      makeTokenText(
        "Acme",
        14,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Name",
        sansSemiboldFamily,
      ),
    );
    footerRow.appendChild(footerBrand);
    var footerSpacer = makeFrame("Spacer", "HORIZONTAL", 0);
    footerSpacer.fills = [];
    footerSpacer.layoutGrow = 1;
    footerRow.appendChild(footerSpacer);
    var footerLinks = makeFrame("Links", "HORIZONTAL", 18);
    footerLinks.fills = [];
    footerLinks.counterAxisAlignItems = "CENTER";
    for (var fl = 0; fl < navLabels.length; fl++) {
      footerLinks.appendChild(
        makeTokenText(
          navLabels[fl],
          12,
          "Regular",
          "muted-foreground",
          varMap,
          "Link",
          sansFamily,
        ),
      );
    }
    footerRow.appendChild(footerLinks);
    footer.appendChild(footerRow);

    var footerRule = makeBox(
      "Divider",
      width - 56,
      1,
      tokenPaint("border", varMap),
    );
    footerRule.layoutAlign = "STRETCH";
    footer.appendChild(footerRule);
    var copyright = makeTokenText(
      "© 2026 Acme Inc. All rights reserved.",
      11,
      "Regular",
      "muted-foreground",
      varMap,
      "Copyright",
      sansFamily,
    );
    copyright.textAlignHorizontal = "CENTER";
    copyright.layoutAlign = "STRETCH";
    footer.appendChild(copyright);
    screen.appendChild(footer);

    return screen;
  }

  function sidebarItem(label: string, active: boolean): FrameNode {
    var item = makeFrame("Item · " + label, "HORIZONTAL", 8, 10, 8);
    item.layoutAlign = "STRETCH";
    item.counterAxisAlignItems = "CENTER";
    item.cornerRadius = rad(1.4);
    item.fills = active ? tokenPaint("sidebar-accent", varMap) : [];
    var dot = makeBox(
      "Icon",
      14,
      14,
      active
        ? tokenPaint("primary", varMap)
        : fade(tokenPaint("muted-foreground", varMap), 0.4),
      4,
    );
    item.appendChild(dot);
    var labelText = makeTokenText(
      label,
      12,
      active ? uiMediumStyle : "Regular",
      active ? "sidebar-accent-foreground" : "sidebar-foreground",
      varMap,
      "Label",
      active ? uiMediumFamily : sansFamily,
    );
    labelText.layoutGrow = 1;
    item.appendChild(labelText);
    return item;
  }

  function buildDashboardScreen(width: number): FrameNode {
    var screen = appSurface("Dashboard", width);
    var body = makeFrame("Body", "HORIZONTAL", 0);
    body.resize(width, 1);
    body.primaryAxisSizingMode = "FIXED";
    body.counterAxisSizingMode = "AUTO";
    body.counterAxisAlignItems = "MIN";
    body.fills = [];
    screen.appendChild(body);

    // Sidebar
    var sidebar = makeFrame("Sidebar", "VERTICAL", 18, 14, 18);
    sidebar.resize(236, 1);
    sidebar.primaryAxisSizingMode = "AUTO";
    sidebar.counterAxisSizingMode = "FIXED";
    sidebar.counterAxisAlignItems = "MIN";
    sidebar.layoutAlign = "STRETCH";
    sidebar.fills = tokenPaint("sidebar", varMap);
    sidebar.strokes = tokenPaint("sidebar-border", varMap);
    sidebar.strokeWeight = 1;
    sidebar.strokeAlign = "INSIDE";
    sidebar.strokeTopWeight = 0;
    sidebar.strokeBottomWeight = 0;
    sidebar.strokeLeftWeight = 0;
    sidebar.strokeRightWeight = 1;

    var sideBrand = makeFrame("Brand", "HORIZONTAL", 10);
    sideBrand.layoutAlign = "STRETCH";
    sideBrand.fills = [];
    sideBrand.counterAxisAlignItems = "CENTER";
    sideBrand.appendChild(brandMark(32, 13));
    var sideNames = makeFrame("Names", "VERTICAL", 1);
    sideNames.fills = [];
    sideNames.appendChild(
      makeTokenText(
        "Acme Inc",
        13,
        sansSemiboldStyle,
        "sidebar-foreground",
        varMap,
        "Name",
        sansSemiboldFamily,
      ),
    );
    sideNames.appendChild(
      makeTokenText(
        "Enterprise plan",
        10,
        "Regular",
        "muted-foreground",
        varMap,
        "Plan",
        sansFamily,
      ),
    );
    sideBrand.appendChild(sideNames);
    sidebar.appendChild(sideBrand);

    function sidebarGroup(title: string, items: string[], activeName: string) {
      var group = makeFrame("Group · " + title, "VERTICAL", 4);
      group.layoutAlign = "STRETCH";
      group.fills = [];
      var groupLabel = makeTokenText(
        title,
        10,
        uiMediumStyle,
        "muted-foreground",
        varMap,
        "Group Label",
        uiMediumFamily,
      );
      groupLabel.letterSpacing = { unit: "PIXELS", value: 0.6 };
      group.appendChild(groupLabel);
      for (var si = 0; si < items.length; si++) {
        group.appendChild(sidebarItem(items[si], items[si] === activeName));
      }
      return group;
    }

    sidebar.appendChild(
      sidebarGroup(
        "PLATFORM",
        ["Dashboard", "Analytics", "Customers", "Settings"],
        "Dashboard",
      ),
    );
    sidebar.appendChild(
      sidebarGroup("SUPPORT", ["Help center", "Feedback"], ""),
    );
    var sideSpacer = makeFrame("Spacer", "VERTICAL", 0);
    sideSpacer.fills = [];
    sideSpacer.layoutGrow = 1;
    sideSpacer.layoutAlign = "STRETCH";
    sidebar.appendChild(sideSpacer);
    var sideUser = makeFrame("User", "HORIZONTAL", 10);
    sideUser.layoutAlign = "STRETCH";
    sideUser.fills = [];
    sideUser.counterAxisAlignItems = "CENTER";
    sideUser.appendChild(avatarCircle(32, "AM", 12));
    var userName = makeFrame("Names", "VERTICAL", 1);
    userName.fills = [];
    userName.appendChild(
      makeTokenText(
        "Aimyon",
        12,
        uiMediumStyle,
        "sidebar-foreground",
        varMap,
        "Name",
        uiMediumFamily,
      ),
    );
    userName.appendChild(
      makeTokenText(
        "aimyon@acme.com",
        10,
        "Regular",
        "muted-foreground",
        varMap,
        "Email",
        sansFamily,
      ),
    );
    sideUser.appendChild(userName);
    sidebar.appendChild(sideUser);
    body.appendChild(sidebar);

    // Main
    var main = makeFrame("Main", "VERTICAL", 0);
    main.layoutGrow = 1;
    main.primaryAxisSizingMode = "AUTO";
    main.counterAxisSizingMode = "AUTO";
    main.counterAxisAlignItems = "MIN";
    main.fills = [];
    body.appendChild(main);

    var header = makeFrame("Header", "HORIZONTAL", 10, 20, 14);
    header.layoutAlign = "STRETCH";
    header.counterAxisAlignItems = "CENTER";
    header.fills = tokenPaint("background", varMap);
    header.strokes = tokenPaint("border", varMap);
    header.strokeWeight = 1;
    header.strokeAlign = "INSIDE";
    header.strokeTopWeight = 0;
    header.strokeLeftWeight = 0;
    header.strokeRightWeight = 0;
    header.strokeBottomWeight = 1;
    var headerTitles = makeFrame("Titles", "VERTICAL", 1);
    headerTitles.fills = [];
    headerTitles.appendChild(
      makeTokenText(
        "Dashboard",
        16,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Title",
        sansSemiboldFamily,
      ),
    );
    headerTitles.appendChild(
      makeTokenText(
        "Welcome back, here's what's happening today.",
        11,
        "Regular",
        "muted-foreground",
        varMap,
        "Subtitle",
        sansFamily,
      ),
    );
    header.appendChild(headerTitles);
    var headerSpacer = makeFrame("Spacer", "HORIZONTAL", 0);
    headerSpacer.fills = [];
    headerSpacer.layoutGrow = 1;
    header.appendChild(headerSpacer);
    var headerActions = makeFrame("Actions", "HORIZONTAL", 8);
    headerActions.fills = [];
    headerActions.counterAxisAlignItems = "CENTER";
    headerActions.appendChild(miniButton("Download report", "outline"));
    headerActions.appendChild(miniButton("New transaction", "default"));
    header.appendChild(headerActions);
    main.appendChild(header);

    var content = makeFrame("Content", "VERTICAL", 16, 20, 20);
    content.layoutAlign = "STRETCH";
    content.counterAxisAlignItems = "MIN";
    content.fills = tokenPaint("background", varMap);
    main.appendChild(content);

    var statW = Math.round((width - 236 - 40 - 36) / 4);
    var stats = makeFrame("Stats", "HORIZONTAL", 12);
    stats.layoutAlign = "STRETCH";
    stats.fills = [];
    var statData = [
      {
        label: "TOTAL REVENUE",
        value: "$45,231.50",
        delta: "+20.1% from last month",
      },
      {
        label: "SUBSCRIPTIONS",
        value: "+2,350",
        delta: "+180.1% from last month",
      },
      { label: "SALES", value: "+12,234", delta: "+19% from last month" },
      { label: "ACTIVE NOW", value: "573", delta: "+201 since last hour" },
    ];
    for (var si2 = 0; si2 < statData.length; si2++) {
      var sc = appCard("Stat · " + statData[si2].label, statW, true);
      sc.itemSpacing = 4;
      sc.appendChild(
        makeTokenText(
          statData[si2].label,
          10,
          uiMediumStyle,
          "muted-foreground",
          varMap,
          "Label",
          uiMediumFamily,
        ),
      );
      sc.appendChild(
        makeTokenText(
          statData[si2].value,
          20,
          sansSemiboldStyle,
          "foreground",
          varMap,
          "Value",
          sansSemiboldFamily,
        ),
      );
      sc.appendChild(
        makeTokenText(
          statData[si2].delta,
          10,
          "Regular",
          "muted-foreground",
          varMap,
          "Delta",
          sansFamily,
        ),
      );
      stats.appendChild(sc);
    }
    content.appendChild(stats);

    var chartRow = makeFrame("Charts", "HORIZONTAL", 12);
    chartRow.layoutAlign = "STRETCH";
    chartRow.counterAxisAlignItems = "MIN";
    chartRow.fills = [];
    var innerW = width - 236 - 40;
    var revenueW = Math.round((innerW - 12) * 0.62);
    var activityW = innerW - 12 - revenueW;

    var revenue = appCard("Revenue", revenueW, true);
    revenue.appendChild(
      makeTokenText(
        "Revenue",
        13,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Title",
        sansSemiboldFamily,
      ),
    );
    revenue.appendChild(
      makeTokenText(
        "Monthly revenue for the last year",
        10,
        "Regular",
        "muted-foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    var chartArea = makeFrame("Chart", "HORIZONTAL", 5);
    chartArea.layoutAlign = "STRETCH";
    chartArea.counterAxisAlignItems = "MAX";
    chartArea.fills = [];
    var barHeights = [36, 58, 44, 72, 52, 88, 66, 104, 78, 96, 62, 90];
    var barW = Math.round((revenueW - 32 - 11 * 5) / 12);
    for (var bi = 0; bi < barHeights.length; bi++) {
      var bar = makeBox(
        "Bar",
        barW,
        barHeights[bi],
        fade(tokenPaint("primary", varMap), 0.75),
        4,
      );
      chartArea.appendChild(bar);
    }
    revenue.appendChild(chartArea);
    var monthRow = makeFrame("Months", "HORIZONTAL", 0);
    monthRow.layoutAlign = "STRETCH";
    monthRow.fills = [];
    monthRow.primaryAxisAlignItems = "SPACE_BETWEEN";
    var months = ["Jan", "Apr", "Jul", "Oct", "Dec"];
    for (var mi = 0; mi < months.length; mi++) {
      monthRow.appendChild(
        makeTokenText(
          months[mi],
          9,
          "Regular",
          "muted-foreground",
          varMap,
          "Month",
          sansFamily,
        ),
      );
    }
    revenue.appendChild(monthRow);
    chartRow.appendChild(revenue);

    var activity = appCard("Recent Activity", activityW, true);
    activity.appendChild(
      makeTokenText(
        "Recent Activity",
        13,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Title",
        sansSemiboldFamily,
      ),
    );
    activity.appendChild(
      makeTokenText(
        "Your team's latest transactions",
        10,
        "Regular",
        "muted-foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    var acts = [
      {
        initials: "AJ",
        name: "Alice Johnson",
        action: "Completed a payment",
        time: "2 minutes ago",
      },
      {
        initials: "BS",
        name: "Bob Smith",
        action: "Requested a refund",
        time: "1 hour ago",
      },
      {
        initials: "CL",
        name: "Carol Lee",
        action: "Upgraded to Pro",
        time: "Yesterday",
      },
    ];
    for (var ai = 0; ai < acts.length; ai++) {
      var act = makeFrame("Activity", "HORIZONTAL", 10);
      act.layoutAlign = "STRETCH";
      act.fills = [];
      act.counterAxisAlignItems = "MIN";
      act.appendChild(avatarCircle(28, acts[ai].initials, 10));
      var actText = makeFrame("Text", "VERTICAL", 1);
      actText.fills = [];
      actText.appendChild(
        makeTokenText(
          acts[ai].name,
          11,
          uiMediumStyle,
          "foreground",
          varMap,
          "Name",
          uiMediumFamily,
        ),
      );
      actText.appendChild(
        makeTokenText(
          acts[ai].action,
          10,
          "Regular",
          "muted-foreground",
          varMap,
          "Action",
          sansFamily,
        ),
      );
      actText.appendChild(
        makeTokenText(
          acts[ai].time,
          9,
          "Regular",
          "muted-foreground",
          varMap,
          "Time",
          sansFamily,
        ),
      );
      act.appendChild(actText);
      activity.appendChild(act);
    }
    chartRow.appendChild(activity);
    content.appendChild(chartRow);

    // Transactions table
    var txCard = appCard("Latest Transactions", 0, true);
    txCard.layoutAlign = "STRETCH";
    txCard.appendChild(
      makeTokenText(
        "Latest Transactions",
        13,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Title",
        sansSemiboldFamily,
      ),
    );
    txCard.appendChild(
      makeTokenText(
        "Manage your latest payments and refunds",
        10,
        "Regular",
        "muted-foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    var table = makeFrame("Table", "VERTICAL", 0);
    table.layoutAlign = "STRETCH";
    table.fills = [];
    table.cornerRadius = rad(1.2);
    table.clipsContent = true;
    table.strokes = tokenPaint("border", varMap);
    table.strokeWeight = 1;
    table.strokeAlign = "INSIDE";

    var txInner = innerW - 32;
    var colCustomer = Math.round(txInner * 0.4);
    var colStatus = Math.round(txInner * 0.18);
    var colMethod = Math.round(txInner * 0.18);
    var colAmount = txInner - colCustomer - colStatus - colMethod;

    function tableCell(
      text: string,
      cellW: number,
      header: boolean,
      alignRight: boolean,
    ) {
      var cell = makeFrame("Cell", "HORIZONTAL", 0);
      cell.resize(cellW, 1);
      cell.primaryAxisSizingMode = "FIXED";
      cell.counterAxisSizingMode = "AUTO";
      cell.counterAxisAlignItems = "CENTER";
      cell.primaryAxisAlignItems = alignRight ? "MAX" : "MIN";
      cell.fills = [];
      cell.appendChild(
        makeTokenText(
          text,
          11,
          header ? uiMediumStyle : "Regular",
          header ? "muted-foreground" : "foreground",
          varMap,
          "Text",
          header ? uiMediumFamily : sansFamily,
        ),
      );
      return cell;
    }

    function tableRow(cells: string[], header: boolean, bg: Paint[] | null) {
      var row = makeFrame("Row", "HORIZONTAL", 0, 10, 8);
      row.layoutAlign = "STRETCH";
      row.counterAxisAlignItems = "CENTER";
      if (bg && bg.length) row.fills = bg;
      row.strokes = tokenPaint("border", varMap);
      row.strokeWeight = 1;
      row.strokeAlign = "INSIDE";
      row.strokeTopWeight = 0;
      row.strokeLeftWeight = 0;
      row.strokeRightWeight = 0;
      row.strokeBottomWeight = header ? 0 : 1;
      row.appendChild(tableCell(cells[0], colCustomer, header, false));
      row.appendChild(tableCell(cells[1], colStatus, header, false));
      row.appendChild(tableCell(cells[2], colMethod, header, false));
      row.appendChild(tableCell(cells[3], colAmount, header, true));
      return row;
    }

    table.appendChild(
      tableRow(
        ["Customer", "Status", "Method", "Amount"],
        true,
        tokenPaint("muted", varMap),
      ),
    );
    var txRows = [
      ["Alice Johnson", "Paid", "Card", "$250.00"],
      ["Bob Smith", "Pending", "Transfer", "$120.00"],
      ["Carol Lee", "Refunded", "Card", "$80.00"],
      ["David Kim", "Paid", "Wallet", "$340.00"],
    ];
    for (var ti = 0; ti < txRows.length; ti++) {
      table.appendChild(tableRow(txRows[ti], false, null));
    }
    txCard.appendChild(table);
    content.appendChild(txCard);

    return screen;
  }

  function bubble(text: string, mine: boolean, maxWidth: number): FrameNode {
    var row = makeFrame("Message", "HORIZONTAL", 8);
    row.layoutAlign = "STRETCH";
    row.fills = [];
    row.primaryAxisAlignItems = mine ? "MAX" : "MIN";
    row.counterAxisAlignItems = "MIN";

    if (!mine) row.appendChild(avatarCircle(28, "IR", 10));

    var body = makeFrame("Bubble", "VERTICAL", 6, 14, 11);
    body.counterAxisSizingMode = "FIXED";
    body.counterAxisAlignItems = "MIN";
    body.cornerRadius = rad(1.8);
    body.fills = mine
      ? tokenPaint("primary", varMap)
      : tokenPaint("muted", varMap);
    var textNode = makeWrappedText(
      text,
      12,
      "Regular",
      mine ? "primary-foreground" : "foreground",
      varMap,
      maxWidth,
      "Text",
      sansFamily,
    );
    body.appendChild(textNode);
    row.appendChild(body);
    return row;
  }

  function buildChatScreen(width: number): FrameNode {
    var screen = appSurface("AI Chat", width);
    var body = makeFrame("Body", "HORIZONTAL", 0);
    body.resize(width, 1);
    body.primaryAxisSizingMode = "FIXED";
    body.counterAxisSizingMode = "AUTO";
    body.counterAxisAlignItems = "MIN";
    body.fills = [];
    screen.appendChild(body);

    // Conversations sidebar
    var sidebar = makeFrame("Conversations", "VERTICAL", 14, 14, 18);
    sidebar.resize(252, 1);
    sidebar.primaryAxisSizingMode = "AUTO";
    sidebar.counterAxisSizingMode = "FIXED";
    sidebar.layoutAlign = "STRETCH";
    sidebar.counterAxisAlignItems = "MIN";
    sidebar.fills = tokenPaint("sidebar", varMap);
    sidebar.strokes = tokenPaint("sidebar-border", varMap);
    sidebar.strokeWeight = 1;
    sidebar.strokeAlign = "INSIDE";
    sidebar.strokeTopWeight = 0;
    sidebar.strokeBottomWeight = 0;
    sidebar.strokeLeftWeight = 0;
    sidebar.strokeRightWeight = 1;

    var chatBrand = makeFrame("Brand", "HORIZONTAL", 8);
    chatBrand.layoutAlign = "STRETCH";
    chatBrand.fills = [];
    chatBrand.counterAxisAlignItems = "CENTER";
    chatBrand.appendChild(brandMark(28, 12));
    chatBrand.appendChild(
      makeTokenText(
        "Iroha AI",
        14,
        sansSemiboldStyle,
        "sidebar-foreground",
        varMap,
        "Name",
        sansSemiboldFamily,
      ),
    );
    sidebar.appendChild(chatBrand);
    var newChat = wideButton("New chat", true);
    sidebar.appendChild(newChat);
    var todayLabel = makeTokenText(
      "TODAY",
      10,
      uiMediumStyle,
      "muted-foreground",
      varMap,
      "Section",
      uiMediumFamily,
    );
    todayLabel.letterSpacing = { unit: "PIXELS", value: 0.6 };
    sidebar.appendChild(todayLabel);
    var convos = [
      "Design system audit",
      "Button spacing issue",
      "Ship landing page",
      "Color contrast review",
    ];
    for (var ci = 0; ci < convos.length; ci++) {
      var convo = makeFrame("Conversation", "HORIZONTAL", 8, 10, 8);
      convo.layoutAlign = "STRETCH";
      convo.counterAxisAlignItems = "CENTER";
      convo.cornerRadius = rad(1.4);
      convo.fills = ci === 0 ? tokenPaint("sidebar-accent", varMap) : [];
      convo.appendChild(
        makeBox(
          "Dot",
          8,
          8,
          ci === 0
            ? tokenPaint("primary", varMap)
            : fade(tokenPaint("muted-foreground", varMap), 0.4),
          4,
        ),
      );
      convo.appendChild(
        makeTokenText(
          convos[ci],
          12,
          ci === 0 ? uiMediumStyle : "Regular",
          ci === 0 ? "sidebar-accent-foreground" : "sidebar-foreground",
          varMap,
          "Label",
          ci === 0 ? uiMediumFamily : sansFamily,
        ),
      );
      sidebar.appendChild(convo);
    }
    body.appendChild(sidebar);

    // Chat main
    var main = makeFrame("Main", "VERTICAL", 0);
    main.layoutGrow = 1;
    main.primaryAxisSizingMode = "AUTO";
    main.counterAxisSizingMode = "AUTO";
    main.counterAxisAlignItems = "MIN";
    main.fills = [];
    body.appendChild(main);

    var chatHeader = makeFrame("Header", "HORIZONTAL", 10, 20, 14);
    chatHeader.layoutAlign = "STRETCH";
    chatHeader.counterAxisAlignItems = "CENTER";
    chatHeader.fills = tokenPaint("background", varMap);
    chatHeader.strokes = tokenPaint("border", varMap);
    chatHeader.strokeWeight = 1;
    chatHeader.strokeAlign = "INSIDE";
    chatHeader.strokeTopWeight = 0;
    chatHeader.strokeLeftWeight = 0;
    chatHeader.strokeRightWeight = 0;
    chatHeader.strokeBottomWeight = 1;
    var chatTitles = makeFrame("Titles", "VERTICAL", 1);
    chatTitles.fills = [];
    chatTitles.appendChild(
      makeTokenText(
        "Design system audit",
        16,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Title",
        sansSemiboldFamily,
      ),
    );
    chatTitles.appendChild(
      makeTokenText(
        "Reviewing tokens, components and accessibility",
        11,
        "Regular",
        "muted-foreground",
        varMap,
        "Subtitle",
        sansFamily,
      ),
    );
    chatHeader.appendChild(chatTitles);
    var chatSpacer = makeFrame("Spacer", "HORIZONTAL", 0);
    chatSpacer.fills = [];
    chatSpacer.layoutGrow = 1;
    chatHeader.appendChild(chatSpacer);
    chatHeader.appendChild(
      pill("Claude Sonnet", "secondary", "secondary-foreground"),
    );
    main.appendChild(chatHeader);

    var messages = makeFrame("Messages", "VERTICAL", 16, 24, 24);
    messages.layoutAlign = "STRETCH";
    messages.counterAxisAlignItems = "MIN";
    messages.fills = tokenPaint("background", varMap);
    messages.appendChild(
      bubble("Can you audit my design system for consistency?", true, 380),
    );
    messages.appendChild(
      bubble(
        "I reviewed the color tokens, typography and component states. The system is consistent overall — I found three contrast issues in muted text and one missing focus ring.",
        false,
        520,
      ),
    );

    var codeRow = makeFrame("Code message", "HORIZONTAL", 8);
    codeRow.layoutAlign = "STRETCH";
    codeRow.fills = [];
    codeRow.primaryAxisAlignItems = "MIN";
    codeRow.counterAxisAlignItems = "MIN";
    codeRow.appendChild(avatarCircle(28, "IR", 10));
    var codeBubble = makeFrame("Code", "VERTICAL", 4, 14, 12);
    codeBubble.cornerRadius = rad(1.8);
    codeBubble.fills = tokenPaint("foreground", varMap);
    codeBubble.appendChild(
      makeTokenText(
        "token contrast",
        10,
        uiMediumStyle,
        "background",
        varMap,
        "Label",
        uiMediumFamily,
      ),
    );
    codeBubble.appendChild(
      makeTokenText(
        "--muted-foreground  →  #737373",
        11,
        "Regular",
        "background",
        varMap,
        "Code",
        "Source Code Pro",
      ),
    );
    codeBubble.appendChild(
      makeTokenText(
        "recommended        →  #525252",
        11,
        "Regular",
        "background",
        varMap,
        "Code",
        "Source Code Pro",
      ),
    );
    codeRow.appendChild(codeBubble);
    messages.appendChild(codeRow);
    messages.appendChild(
      bubble(
        "Want me to update the tokens and regenerate the documentation?",
        false,
        520,
      ),
    );
    main.appendChild(messages);

    var composer = makeFrame("Composer", "HORIZONTAL", 8, 24, 16);
    composer.layoutAlign = "STRETCH";
    composer.counterAxisAlignItems = "CENTER";
    composer.fills = tokenPaint("background", varMap);
    composer.strokes = tokenPaint("border", varMap);
    composer.strokeWeight = 1;
    composer.strokeAlign = "INSIDE";
    composer.strokeTopWeight = 1;
    composer.strokeLeftWeight = 0;
    composer.strokeRightWeight = 0;
    composer.strokeBottomWeight = 0;
    var composerInput = makeFrame("Input", "HORIZONTAL", 0, 14, 0);
    composerInput.layoutGrow = 1;
    composerInput.counterAxisSizingMode = "FIXED";
    composerInput.resize(200, 40);
    composerInput.primaryAxisSizingMode = "AUTO";
    composerInput.counterAxisAlignItems = "CENTER";
    composerInput.cornerRadius = rad(1.8);
    composerInput.fills = tokenPaint("muted", varMap);
    composerInput.appendChild(
      makeTokenText(
        "Ask Iroha AI anything…",
        12,
        "Regular",
        "muted-foreground",
        varMap,
        "Placeholder",
        sansFamily,
      ),
    );
    composer.appendChild(composerInput);
    var send = makeFrame("Send", "HORIZONTAL", 0);
    send.resize(40, 40);
    send.primaryAxisSizingMode = "FIXED";
    send.counterAxisSizingMode = "FIXED";
    send.primaryAxisAlignItems = "CENTER";
    send.counterAxisAlignItems = "CENTER";
    send.cornerRadius = rad(1.8);
    send.fills = tokenPaint("primary", varMap);
    send.appendChild(
      makeIcon("chevron-right", tokenHex("primary-foreground", "#FFFFFF"), 18),
    );
    composer.appendChild(send);
    main.appendChild(composer);

    return screen;
  }

  function appBlock(
    title: string,
    description: string,
    screen: FrameNode,
  ): FrameNode {
    var wrap = makeFrame("Application · " + title, "VERTICAL", 12);
    wrap.fills = [];
    var head = makeFrame("Header", "VERTICAL", 2);
    head.fills = [];
    head.appendChild(
      makeTokenText(
        title,
        16,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Title",
        sansSemiboldFamily,
      ),
    );
    head.appendChild(
      makeTokenText(
        description,
        12,
        "Regular",
        "muted-foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    wrap.appendChild(head);
    wrap.appendChild(screen);
    return wrap;
  }

  async function buildDocsGallery(): Promise<FrameNode> {
    root.name = projectName + " · Library";

    var gallery = makeFrame(projectName + " · Documentation", "VERTICAL", 72);
    gallery.fills = solid("#F8FAFC");
    gallery.paddingLeft = gallery.paddingRight = 120;
    gallery.paddingTop = gallery.paddingBottom = 120;
    gallery.cornerRadius = 40;
    figma.currentPage.appendChild(gallery);
    gallery.x = 0;
    gallery.y = 0;

    var eyebrow = makeTokenText(
      "DESIGN SYSTEM",
      11,
      "Medium",
      "muted-foreground",
      varMap,
      "Eyebrow",
    );
    eyebrow.letterSpacing = { unit: "PIXELS", value: 2 };
    gallery.appendChild(eyebrow);
    gallery.appendChild(
      makeWrappedText(
        projectName + " Design System",
        56,
        sansSemiboldStyle,
        "foreground",
        varMap,
        1100,
        "Title",
        sansSemiboldFamily,
      ),
    );
    gallery.appendChild(
      makeWrappedText(
        projectDescription ||
          "Every documentation page, rebuilt as editable Figma layers.",
        18,
        "Regular",
        "muted-foreground",
        varMap,
        900,
        "Description",
        sansFamily,
      ),
    );

    var fonts = await loadSnapshotFonts(docs);
    var groups = [
      { name: "Overview", cols: 3 },
      { name: "Components", cols: 3 },
      { name: "Preview", cols: 2 },
    ];
    for (var gi = 0; gi < groups.length; gi++) {
      var pages: any[] = [];
      for (var di = 0; di < docs.length; di++) {
        if (docs[di].group === groups[gi].name) pages.push(docs[di]);
      }
      if (!pages.length) continue;

      var section = makeFrame("Section · " + groups[gi].name, "VERTICAL", 24);
      section.fills = [];
      var sectionTitle = makeTokenText(
        groups[gi].name.toUpperCase(),
        11,
        "Medium",
        "muted-foreground",
        varMap,
        "Section Title",
      );
      sectionTitle.letterSpacing = { unit: "PIXELS", value: 1.4 };
      section.appendChild(sectionTitle);

      var row: FrameNode | null = null;
      for (var pi = 0; pi < pages.length; pi++) {
        if (pi % groups[gi].cols === 0) {
          row = makeFrame("Row", "HORIZONTAL", 96);
          row.fills = [];
          row.counterAxisAlignItems = "MIN";
          section.appendChild(row);
        }
        var page = pages[pi];
        var cell = makeFrame(
          "Page · " + String(page.title || page.id || "Page"),
          "VERTICAL",
          12,
        );
        cell.fills = [];
        var caption = makeFrame("Caption", "HORIZONTAL", 10);
        caption.fills = [];
        caption.counterAxisAlignItems = "CENTER";
        caption.appendChild(
          makeTokenText(
            String(page.title || page.id || "Page"),
            15,
            sansSemiboldStyle,
            "foreground",
            varMap,
            "Title",
            sansSemiboldFamily,
          ),
        );
        caption.appendChild(
          makeTokenText(
            String(Math.round(Number(page.width) || 1440)) +
              " × " +
              String(Math.round(Number(page.height) || 1)),
            11,
            "Regular",
            "muted-foreground",
            varMap,
            "Size",
            sansFamily,
          ),
        );
        cell.appendChild(caption);
        cell.appendChild(await buildSnapshotPage(page, fonts));
        if (row) row.appendChild(cell);
      }
      gallery.appendChild(section);
    }

    root.x = gallery.x + gallery.width + 160;
    root.y = 0;
    return gallery;
  }

  function irohaLogo(size: number): FrameNode {
    var wrap = makeFrame("Iroha Logo", "NONE");
    wrap.resize(size, size);
    wrap.fills = [];
    wrap.clipsContent = false;
    var s = size * 0.62;
    var offsets = [
      { x: size * 0.02, y: size * 0.02, o: 0.3 },
      { x: size * 0.19, y: size * 0.19, o: 0.6 },
      { x: size * 0.36, y: size * 0.36, o: 1 },
    ];
    for (var li = 0; li < offsets.length; li++) {
      var sq = makeBox(
        "Square " + (li + 1),
        s,
        s,
        fade(tokenPaint("primary", varMap), offsets[li].o),
        size * 0.12,
      );
      sq.x = offsets[li].x;
      sq.y = offsets[li].y;
      wrap.appendChild(sq);
    }
    return wrap;
  }

  // ── Documentation generated from the native component library ──
  // The values pasted into the plugin are tokens only. Documentation reuses
  // the real Figma components created above (Button variants × sizes) instead
  // of drawing approximations with rectangles.

  function findButtonComponent(
    variant: string,
    size: string,
  ): ComponentNode | null {
    var mapped = btnCompMap[variant + "|" + size];
    if (mapped) return mapped;
    for (var bi = 0; bi < btnComps.length; bi++) {
      var comp = btnComps[bi];
      if (
        comp.name.indexOf("Variant=" + variant + ",") === 0 &&
        comp.name.indexOf("Size=" + size) >= 0
      ) {
        return comp;
      }
    }
    return null;
  }

  function setInstanceLabel(instance: InstanceNode, text: string) {
    try {
      var label = instance.findOne(function (n) {
        return n.type === "TEXT";
      }) as TextNode | null;
      if (label) label.characters = text;
    } catch (e) {
      /* keep the default label */
    }
  }

  function buttonMetric(size: string) {
    for (var si = 0; si < BUTTON_SIZES.length; si++) {
      if (BUTTON_SIZES[si].name === size) return BUTTON_SIZES[si];
    }
    return BUTTON_SIZES[1];
  }

  function buttonInstance(
    variant: string,
    size: string,
    label?: string,
  ): InstanceNode | null {
    var comp = findButtonComponent(variant, size);
    if (!comp) return null;
    var instance = comp.createInstance();
    instance.name = "Button · " + variant + " / " + size;
    if (label != null) setInstanceLabel(instance, label);
    return instance;
  }

  function buttonPreview(
    variant: string,
    size: string,
    options?: {
      label?: string;
      leftIcon?: boolean;
      rightIcon?: boolean;
      iconOnly?: boolean;
      hover?: boolean;
      disabled?: boolean;
      icon?: string;
    },
  ): SceneNode {
    var opts = options || {};
    var instance = buttonInstance(
      variant,
      size,
      opts.iconOnly ? "" : opts.label != null ? opts.label : "Button",
    );
    if (!instance) {
      var fallback = makeFrame("Button", "HORIZONTAL", 0, 16, 8);
      fallback.cornerRadius = Math.max(Math.round(radiusPx - 2), 0);
      fallback.fills = tokenPaint("primary", varMap);
      fallback.appendChild(
        makeTokenText("Button", 14, "Regular", "primary-foreground", varMap),
      );
      return fallback;
    }

    if (opts.hover) instance.fills = fade(tokenPaint("primary", varMap), 0.8);
    if (opts.disabled) instance.opacity = 0.5;

    // The web icon-only button is size-9 (36 × 36).
    if (opts.iconOnly) {
      try {
        instance.primaryAxisSizingMode = "FIXED";
        instance.resize(36, Math.max(instance.height, 36));
      } catch (e) {
        /* keep the natural size */
      }
    }

    if (!opts.leftIcon && !opts.rightIcon && !opts.iconOnly) return instance;

    // Instances cannot receive new layers, so the icon sits on top of the
    // instance inside a small wrapper and the instance padding is widened by
    // the icon + the component's own gap, exactly like the web layout.
    var metric = buttonMetric(size);
    var reserve = metric.px + 16 + metric.gap;
    var reserveApplied = false;
    try {
      if (opts.leftIcon) instance.paddingLeft = reserve;
      if (opts.rightIcon) instance.paddingRight = reserve;
      reserveApplied =
        (!opts.leftIcon || Math.abs(instance.paddingLeft - reserve) < 0.5) &&
        (!opts.rightIcon || Math.abs(instance.paddingRight - reserve) < 0.5);
    } catch (e) {
      /* padding override unavailable */
    }
    if (!reserveApplied) {
      // Fallback: reserve the icon's room with spaces in the label, so the
      // icon never sits on top of the text even if instance padding is locked.
      var spacer = "      ";
      var baseLabel = opts.label != null ? opts.label : "Button";
      setInstanceLabel(
        instance,
        opts.leftIcon ? spacer + baseLabel : baseLabel + spacer,
      );
    }

    var wrap = makeFrame("Button with icon", "NONE");
    wrap.resize(instance.width, instance.height);
    wrap.fills = [];
    instance.x = 0;
    instance.y = 0;
    wrap.appendChild(instance);

    var iconName =
      opts.icon || (opts.leftIcon || opts.iconOnly ? "plus" : "arrow-right");
    var iconColor = tokenHex(
      variant === "Default"
        ? "primary-foreground"
        : variant === "Destructive"
          ? "destructive"
          : variant === "Link"
            ? "primary"
            : "foreground",
      "#FFFFFF",
    );
    var icon = makeIcon(iconName, iconColor, 16);
    if (opts.iconOnly) {
      icon.x = (instance.width - 16) / 2;
    } else if (opts.leftIcon) {
      icon.x = metric.px;
    } else {
      icon.x = instance.width - metric.px - 16;
    }
    icon.y = (instance.height - 16) / 2;
    wrap.appendChild(icon);
    return wrap;
  }

  function docTile(label: string, preview: SceneNode, size: number): FrameNode {
    var tile = makeFrame("Tile · " + label, "VERTICAL", 12);
    tile.fills = [];

    var box = makeFrame("Preview · " + label, "HORIZONTAL", 0, 24, 24);
    box.resize(size, size);
    box.primaryAxisSizingMode = "FIXED";
    box.counterAxisSizingMode = "FIXED";
    box.primaryAxisAlignItems = "CENTER";
    box.counterAxisAlignItems = "CENTER";
    box.cornerRadius = 24;
    box.fills = fade(tokenPaint("muted", varMap), 0.3);
    box.strokes = tokenPaint("border", varMap);
    box.strokeWeight = 1;
    box.strokeAlign = "INSIDE";
    box.appendChild(preview);
    tile.appendChild(box);

    tile.appendChild(
      makeTokenText(
        label,
        14,
        "Regular",
        "foreground",
        varMap,
        "Label",
        sansFamily,
      ),
    );
    return tile;
  }

  function docGrid(rows: FrameNode[]): FrameNode {
    var grid = makeFrame("Grid", "VERTICAL", 24);
    grid.fills = [];
    grid.layoutAlign = "STRETCH";
    for (var ri = 0; ri < rows.length; ri++) grid.appendChild(rows[ri]);
    return grid;
  }

  function docRow(tiles: FrameNode[]): FrameNode {
    var row = makeFrame("Row", "HORIZONTAL", 24);
    row.fills = [];
    row.counterAxisAlignItems = "MIN";
    for (var ti = 0; ti < tiles.length; ti++) row.appendChild(tiles[ti]);
    return row;
  }

  function docGroup(title: string, content: FrameNode): FrameNode {
    var group = makeFrame("Group · " + title, "VERTICAL", 16);
    group.fills = [];
    group.layoutAlign = "STRETCH";
    group.appendChild(
      makeTokenText(
        title,
        18,
        sansMediumStyle,
        "foreground",
        varMap,
        "Group Title",
        sansMediumFamily,
      ),
    );
    group.appendChild(content);
    return group;
  }

  function docSection(
    title: string,
    description: string | null,
    content: FrameNode[],
  ): FrameNode {
    var section = makeFrame("Section · " + title, "VERTICAL", 32);
    section.fills = [];
    section.layoutAlign = "STRETCH";
    var head = makeFrame("Header", "VERTICAL", 4);
    head.fills = [];
    head.appendChild(
      makeTokenText(
        title,
        24,
        sansMediumStyle,
        "foreground",
        varMap,
        "Section Title",
        sansMediumFamily,
      ),
    );
    if (description) {
      head.appendChild(
        makeTokenText(
          description,
          14,
          "Regular",
          "foreground",
          varMap,
          "Section Description",
          sansFamily,
        ),
      );
    }
    section.appendChild(head);
    for (var ci = 0; ci < content.length; ci++)
      section.appendChild(content[ci]);
    return section;
  }

  // Card/body text on the website uses Tailwind line heights, which are looser
  // than Figma's default font metrics. Apply them after the page is built so
  // section heights line up with the browser.
  function applyDocLineHeights(root: FrameNode) {
    var lineBySize: Record<string, number> = {
      "12": 16,
      "14": 20,
      "16": 24,
      "18": 28,
      "24": 32,
      "40": 60,
    };
    function walk(node: SceneNode) {
      if (node.type === "INSTANCE") return;
      if (node.type === "TEXT") {
        var size = node.fontSize;
        if (typeof size === "number") {
          var line = lineBySize[String(size)];
          if (line) node.lineHeight = { unit: "PIXELS", value: line };
        }
        return;
      }
      if ("children" in node) {
        var kids = (node as ChildrenMixin).children;
        for (var ki = 0; ki < kids.length; ki++) walk(kids[ki]);
      }
    }
    walk(root);
  }

  function docSeparator(): RectangleNode {
    var line = figma.createRectangle();
    line.name = "Separator";
    line.fills = tokenPaint("border", varMap);
    line.resize(1120, 1);
    line.layoutAlign = "STRETCH";
    return line;
  }

  function docExampleCard(): FrameNode {
    var card = makeFrame("Example", "HORIZONTAL", 0, 48, 48);
    card.layoutAlign = "STRETCH";
    card.primaryAxisAlignItems = "CENTER";
    card.counterAxisAlignItems = "CENTER";
    card.cornerRadius = 32;
    card.fills = tokenPaint("secondary", varMap);
    card.clipsContent = true;

    var phone = makeFrame("Phone", "VERTICAL", 0);
    phone.resize(384, 1);
    phone.primaryAxisSizingMode = "AUTO";
    phone.counterAxisSizingMode = "FIXED";
    phone.paddingLeft = phone.paddingRight = 16;
    phone.paddingTop = phone.paddingBottom = 16;
    phone.cornerRadius = 32;
    phone.fills = tokenPaint("background", varMap);
    phone.effects = makeShadows(shadow, 3);
    card.appendChild(phone);

    var status = makeFrame("Status", "HORIZONTAL", 0);
    status.layoutAlign = "STRETCH";
    status.primaryAxisAlignItems = "SPACE_BETWEEN";
    status.paddingLeft = status.paddingRight = 8;
    status.paddingBottom = 12;
    status.fills = [];
    status.appendChild(
      makeTokenText(
        "9:41",
        12,
        "Regular",
        "foreground",
        varMap,
        "Time",
        sansFamily,
      ),
    );
    status.appendChild(
      makeTokenText(
        "•••",
        12,
        "Regular",
        "foreground",
        varMap,
        "Menu",
        sansFamily,
      ),
    );
    phone.appendChild(status);

    var inner = makeFrame("Content", "VERTICAL", 24, 20);
    inner.layoutAlign = "STRETCH";
    inner.counterAxisAlignItems = "CENTER";
    inner.cornerRadius = 24;
    inner.fills = fade(tokenPaint("muted", varMap), 0.4);
    phone.appendChild(inner);

    var intro = makeFrame("Intro", "VERTICAL", 8);
    intro.layoutAlign = "STRETCH";
    intro.counterAxisAlignItems = "CENTER";
    intro.fills = [];
    intro.appendChild(
      makeTokenText(
        "Title",
        24,
        sansMediumStyle,
        "foreground",
        varMap,
        "Title",
        sansMediumFamily,
      ),
    );
    intro.appendChild(
      makeWrappedText(
        "A short description of what happens next.",
        14,
        "Regular",
        "foreground",
        varMap,
        270,
        "Description",
        sansFamily,
      ),
    );
    inner.appendChild(intro);

    var glyph = makeFrame("Icon", "HORIZONTAL", 0);
    glyph.resize(80, 80);
    glyph.primaryAxisSizingMode = "FIXED";
    glyph.counterAxisSizingMode = "FIXED";
    glyph.primaryAxisAlignItems = "CENTER";
    glyph.counterAxisAlignItems = "CENTER";
    glyph.cornerRadius = 16;
    glyph.fills = tokenPaint("background", varMap);
    glyph.appendChild(
      makeTokenText(
        "✦",
        24,
        "Regular",
        "foreground",
        varMap,
        "Glyph",
        sansFamily,
      ),
    );
    inner.appendChild(glyph);

    var ready = makeFrame("Ready", "VERTICAL", 4);
    ready.layoutAlign = "STRETCH";
    ready.counterAxisAlignItems = "CENTER";
    ready.fills = [];
    ready.appendChild(
      makeTokenText(
        "You're ready to go",
        16,
        sansMediumStyle,
        "foreground",
        varMap,
        "Ready Title",
        sansMediumFamily,
      ),
    );
    ready.appendChild(
      makeTokenText(
        "Tap the button below to continue.",
        12,
        "Regular",
        "muted-foreground",
        varMap,
        "Ready Description",
        sansFamily,
      ),
    );
    inner.appendChild(ready);

    var cta = buttonInstance("Default", "Default", "Get started");
    if (cta) {
      try {
        cta.primaryAxisSizingMode = "FIXED";
        cta.resize(312, cta.height);
      } catch (e) {
        /* keep the natural width */
      }
      inner.appendChild(cta);
    }

    return card;
  }

  function docSpecRow(label: string, values: string[]): FrameNode {
    var row = makeFrame("Spec · " + label, "HORIZONTAL", 24);
    row.layoutAlign = "STRETCH";
    row.counterAxisAlignItems = "MIN";
    row.paddingTop = 16;
    row.paddingBottom = 16;
    row.fills = [];

    var labelCell = makeFrame("Label", "VERTICAL", 0);
    labelCell.resize(240, 1);
    labelCell.primaryAxisSizingMode = "AUTO";
    labelCell.counterAxisSizingMode = "FIXED";
    labelCell.fills = [];
    labelCell.appendChild(
      makeTokenText(
        label,
        14,
        "Regular",
        "foreground",
        varMap,
        "Label",
        sansFamily,
      ),
    );
    row.appendChild(labelCell);

    var valueCell = makeFrame("Values", "VERTICAL", 2);
    valueCell.layoutGrow = 1;
    valueCell.fills = [];
    for (var vi = 0; vi < values.length; vi++) {
      valueCell.appendChild(
        makeTokenText(
          values[vi],
          14,
          "Regular",
          "foreground",
          varMap,
          "Value",
          sansFamily,
        ),
      );
    }
    row.appendChild(valueCell);
    return row;
  }

  function buildButtonDocsPage(): FrameNode {
    var page = makeFrame(
      projectName + " · Button Documentation",
      "VERTICAL",
      60,
    );
    page.resize(1440, 1);
    page.primaryAxisSizingMode = "AUTO";
    page.counterAxisSizingMode = "FIXED";
    page.counterAxisAlignItems = "MIN";
    page.paddingLeft = page.paddingRight = 160;
    page.paddingTop = page.paddingBottom = 128;
    page.fills = tokenPaint("background", varMap);

    // Header · logo + project name, then breadcrumb.
    var head = makeFrame("Page Header", "VERTICAL", 32);
    head.fills = [];
    head.layoutAlign = "STRETCH";
    var brand = makeFrame("Brand", "HORIZONTAL", 16);
    brand.counterAxisAlignItems = "CENTER";
    brand.fills = [];
    brand.appendChild(irohaLogo(64));
    brand.appendChild(
      makeTokenText(
        projectName + " Design System",
        24,
        sansMediumStyle,
        "foreground",
        varMap,
        "Project",
        sansMediumFamily,
      ),
    );
    head.appendChild(brand);
    var crumb = makeFrame("Breadcrumb", "HORIZONTAL", 10);
    crumb.counterAxisAlignItems = "CENTER";
    crumb.fills = [];
    crumb.appendChild(
      makeTokenText(
        projectName,
        14,
        "Regular",
        "muted-foreground",
        varMap,
        "Root",
        sansFamily,
      ),
    );
    crumb.appendChild(
      makeIcon("chevron-right", tokenHex("muted-foreground", "#737373"), 14),
    );
    crumb.appendChild(
      makeTokenText(
        "Components",
        14,
        "Regular",
        "muted-foreground",
        varMap,
        "Section",
        sansFamily,
      ),
    );
    crumb.appendChild(
      makeIcon("chevron-right", tokenHex("muted-foreground", "#737373"), 14),
    );
    crumb.appendChild(
      makeTokenText(
        "Button",
        14,
        "Regular",
        "foreground",
        varMap,
        "Current",
        sansFamily,
      ),
    );
    head.appendChild(crumb);
    page.appendChild(head);

    // Hero · preview + title + link.
    var hero = makeFrame("Hero", "VERTICAL", 24);
    hero.fills = [];
    hero.layoutAlign = "STRETCH";
    hero.counterAxisAlignItems = "CENTER";
    var previewCard = makeFrame("Preview Card", "HORIZONTAL", 0, 24, 24);
    previewCard.resize(192, 192);
    previewCard.primaryAxisSizingMode = "FIXED";
    previewCard.counterAxisSizingMode = "FIXED";
    previewCard.primaryAxisAlignItems = "CENTER";
    previewCard.counterAxisAlignItems = "CENTER";
    previewCard.cornerRadius = 32;
    previewCard.fills = tokenPaint("secondary", varMap);
    previewCard.appendChild(
      buttonPreview("Default", "Default", { label: "Button" }),
    );
    hero.appendChild(previewCard);

    var heroText = makeFrame("Intro", "VERTICAL", 12);
    heroText.layoutAlign = "STRETCH";
    heroText.counterAxisAlignItems = "CENTER";
    heroText.fills = [];
    heroText.appendChild(
      makeTokenText(
        "Buttons",
        40,
        sansMediumStyle,
        "foreground",
        varMap,
        "Title",
        sansMediumFamily,
      ),
    );
    var heroDescription = makeWrappedText(
      "A button is an interactive element that triggers an action.",
      16,
      "Regular",
      "foreground",
      varMap,
      500,
      "Description",
      sansFamily,
    );
    heroDescription.textAlignHorizontal = "CENTER";
    heroText.appendChild(heroDescription);
    heroText.appendChild(
      buttonPreview("Link", "Sm", {
        label: "View component set",
        rightIcon: true,
        icon: "arrow-up-right",
      }),
    );
    hero.appendChild(heroText);
    page.appendChild(hero);

    page.appendChild(docSeparator());

    // Overview.
    var tileSmall = 357.33;
    var tileTiny = 262;
    var sizes = docGrid([
      docRow([
        docTile("Large", buttonPreview("Default", "Lg"), tileSmall),
        docTile("Medium", buttonPreview("Default", "Default"), tileSmall),
        docTile("Small", buttonPreview("Default", "Sm"), tileSmall),
      ]),
    ]);
    var types = docGrid([
      docRow([
        docTile("Primary", buttonPreview("Default", "Default"), tileSmall),
        docTile("Secondary", buttonPreview("Secondary", "Default"), tileSmall),
        docTile("Outline", buttonPreview("Outline", "Default"), tileSmall),
      ]),
      docRow([
        docTile("Ghost", buttonPreview("Ghost", "Default"), tileSmall),
        docTile(
          "Destructive",
          buttonPreview("Destructive", "Default"),
          tileSmall,
        ),
        docTile("Link", buttonPreview("Link", "Default"), tileSmall),
      ]),
    ]);
    var labels = docGrid([
      docRow([
        docTile("Text", buttonPreview("Default", "Default"), tileTiny),
        docTile(
          "Left icon + text",
          buttonPreview("Default", "Default", { leftIcon: true }),
          tileTiny,
        ),
        docTile(
          "Right icon + text",
          buttonPreview("Default", "Default", { rightIcon: true }),
          tileTiny,
        ),
        docTile(
          "Icon",
          buttonPreview("Default", "Default", { iconOnly: true }),
          tileTiny,
        ),
      ]),
    ]);
    var statesHead = makeFrame("States", "VERTICAL", 16);
    statesHead.fills = [];
    statesHead.appendChild(
      makeTokenText(
        "States",
        14,
        sansMediumStyle,
        "foreground",
        varMap,
        "States",
        sansMediumFamily,
      ),
    );
    statesHead.appendChild(
      docGrid([
        docRow([
          docTile("Active", buttonPreview("Default", "Default"), tileSmall),
          docTile(
            "Hover",
            buttonPreview("Default", "Default", { hover: true }),
            tileSmall,
          ),
          docTile(
            "Disabled",
            buttonPreview("Default", "Default", { disabled: true }),
            tileSmall,
          ),
        ]),
      ]),
    );
    var overviewGroups = makeFrame("Groups", "VERTICAL", 48);
    overviewGroups.fills = [];
    overviewGroups.layoutAlign = "STRETCH";
    overviewGroups.appendChild(docGroup("Sizes", sizes));
    overviewGroups.appendChild(docGroup("Types", types));
    overviewGroups.appendChild(docGroup("Label Types", labels));
    overviewGroups.appendChild(docGroup("Interactions", statesHead));
    page.appendChild(docSection("Overview", null, [overviewGroups]));

    page.appendChild(docSeparator());

    // Example · a real Button instance inside the phone mockup.
    page.appendChild(docSection("Example", null, [docExampleCard()]));

    // On surfaces.
    var surfacePrimary = makeFrame("Surface · Primary", "HORIZONTAL", 0);
    surfacePrimary.resize(tileSmall, tileSmall);
    surfacePrimary.primaryAxisSizingMode = "FIXED";
    surfacePrimary.counterAxisSizingMode = "FIXED";
    surfacePrimary.primaryAxisAlignItems = "CENTER";
    surfacePrimary.counterAxisAlignItems = "CENTER";
    surfacePrimary.cornerRadius = 24;
    surfacePrimary.fills = tokenPaint("primary", varMap);
    surfacePrimary.appendChild(buttonPreview("Secondary", "Default"));

    var surfaceSecondary = makeFrame("Surface · Secondary", "HORIZONTAL", 0);
    surfaceSecondary.resize(tileSmall, tileSmall);
    surfaceSecondary.primaryAxisSizingMode = "FIXED";
    surfaceSecondary.counterAxisSizingMode = "FIXED";
    surfaceSecondary.primaryAxisAlignItems = "CENTER";
    surfaceSecondary.counterAxisAlignItems = "CENTER";
    surfaceSecondary.cornerRadius = 24;
    surfaceSecondary.fills = tokenPaint("secondary", varMap);
    surfaceSecondary.appendChild(buttonPreview("Default", "Default"));

    var surfaceMuted = makeFrame("Surface · Muted", "HORIZONTAL", 0);
    surfaceMuted.resize(tileSmall, tileSmall);
    surfaceMuted.primaryAxisSizingMode = "FIXED";
    surfaceMuted.counterAxisSizingMode = "FIXED";
    surfaceMuted.primaryAxisAlignItems = "CENTER";
    surfaceMuted.counterAxisAlignItems = "CENTER";
    surfaceMuted.cornerRadius = 24;
    surfaceMuted.fills = tokenPaint("muted", varMap);
    surfaceMuted.appendChild(buttonPreview("Outline", "Default"));

    var surfaces = makeFrame("Surfaces", "HORIZONTAL", 24);
    surfaces.fills = [];
    surfaces.layoutAlign = "STRETCH";
    surfaces.appendChild(surfacePrimary);
    surfaces.appendChild(surfaceSecondary);
    surfaces.appendChild(surfaceMuted);
    page.appendChild(
      docSection(
        "On surfaces",
        "The same button adapts to the surface it sits on.",
        [surfaces],
      ),
    );

    page.appendChild(docSeparator());

    // Specs.
    var specs = makeFrame("Specs", "VERTICAL", 0);
    specs.layoutAlign = "STRETCH";
    specs.fills = [];
    specs.appendChild(docSeparator());
    var specRows: Array<{ label: string; values: string[] }> = [
      { label: "Sizes", values: ["Large", "Medium", "Small", "Icon"] },
      {
        label: "Variants",
        values: [
          "Primary",
          "Secondary",
          "Outline",
          "Ghost",
          "Destructive",
          "Link",
        ],
      },
      { label: "State", values: ["Rest", "Hover", "Disabled"] },
      {
        label: "Label Type",
        values: ["Text", "Left icon + Text", "Right icon + Text", "Icon"],
      },
      { label: "Text Value", values: ["Button (default text)"] },
      { label: "Icon", values: ["True", "False"] },
    ];
    for (var sri = 0; sri < specRows.length; sri++) {
      specs.appendChild(docSpecRow(specRows[sri].label, specRows[sri].values));
      specs.appendChild(docSeparator());
    }
    page.appendChild(docSection("Specs", null, [specs]));

    applyDocLineHeights(page);
    return page;
  }

  var docsGallery: FrameNode | null = null;
  if (hasDocs) {
    docsGallery = await buildDocsGallery();
  } else {
    // Token-only bundles: generate the Button documentation from the native
    // component library instead of a DOM snapshot.
    var buttonDocs = buildButtonDocsPage();
    figma.currentPage.appendChild(buttonDocs);
    buttonDocs.x = 0;
    buttonDocs.y = 0;
    root.name = projectName + " · Library";
    root.x = buttonDocs.width + 160;
    root.y = 0;
  }

  // ── Canvas: paint the page background with the design's background token ──
  try {
    figma.currentPage.backgrounds = [
      {
        type: "SOLID",
        color: hexToRgb(
          tokens.background ? tokens.background.light : "#FFFFFF",
        ),
      },
    ];
  } catch (e) {
    /* keep default background */
  }

  if (docsGallery) {
    figma.viewport.scrollAndZoomIntoView([docsGallery]);
  } else if (typeof buttonDocs !== "undefined") {
    figma.viewport.scrollAndZoomIntoView([buttonDocs]);
  }
}

figma.showUI(__html__, { width: 420, height: 340 });

// Large bundles arrive from the UI in ordered chunks; reassemble before import.
var chunkBuffer: { total: number; parts: string[]; received: number } | null =
  null;

figma.ui.onmessage = async function (t) {
  try {
    if (t && t.__irohaChunk) {
      var info = t.__irohaChunk;
      if (!chunkBuffer || chunkBuffer.total !== info.total) {
        chunkBuffer = { total: info.total, parts: [], received: 0 };
      }
      chunkBuffer.parts[info.index] = String(info.data || "");
      chunkBuffer.received++;
      if (chunkBuffer.received < chunkBuffer.total) return;
      var raw = chunkBuffer.parts.join("");
      chunkBuffer = null;
      t = JSON.parse(raw);
    }
    await importTokens(t);
    figma.notify("Design system imported ✓");
    figma.closePlugin();
  } catch (e: any) {
    chunkBuffer = null;
    figma.notify("Gagal: " + (e && e.message ? e.message : e), { error: true });
  }
};
