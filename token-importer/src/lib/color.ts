// Color parsing and token-bound paint helpers.
export function hexToRgb(hex: string) {
  var n = parseInt(hex.replace("#", "").slice(0, 6), 16);
  return {
    r: ((n >> 16) & 255) / 255,
    g: ((n >> 8) & 255) / 255,
    b: (n & 255) / 255,
  };
}

/** Parse #RRGGBB / #RRGGBBAA into Figma RGBA (0–1). */
export function parseColor(hex: string) {
  var h = (hex || "#000000").replace("#", "");
  var rgb = hexToRgb("#" + h.slice(0, 6));
  var a = h.length >= 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
  return { r: rgb.r, g: rgb.g, b: rgb.b, a: a };
}

export function readableOn(hex: string) {
  var n = parseInt(hex.replace("#", "").slice(0, 6), 16);
  var lum = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum > 150 ? "#1A1A1A" : "#FFFFFF";
}

export function solid(hex: string): SolidPaint[] {
  return [{ type: "SOLID", color: hexToRgb(hex) }];
}

/** Solid paint bound to a token variable (falls back to raw hex). */
export function tokenPaint(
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

export function tokenHex(token: string, fallback: string) {
  return currentLightHex[token] || fallback;
}

/**
 * Opaque tint of a token over a base token (background by default). Use for
 * translucent fills where Figma drops paint opacity on variable-bound paints
 * (10% tints and scrims render at full strength otherwise).
 */
export function tintPaint(
  token: string,
  opacity: number,
  fallback: string,
  baseToken?: string,
): SolidPaint[] {
  var fg = hexToRgb(tokenHex(token, fallback));
  var bg = hexToRgb(currentLightHex[baseToken || "background"] || "#FFFFFF");
  return [
    {
      type: "SOLID",
      color: {
        r: bg.r + (fg.r - bg.r) * opacity,
        g: bg.g + (fg.g - bg.g) * opacity,
        b: bg.b + (fg.b - bg.b) * opacity,
      },
    },
  ];
}

/** Apply a uniform opacity to paints without losing variable bindings. */
export function fade(paints: Paint[], opacity: number): Paint[] {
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

/**
 * `setBoundVariableForPaint` resets a paint's opacity to the variable's alpha
 * (usually 1), so a translucent token fill must be applied after the binding
 * has been registered. Queue it here and flush once the tree is built.
 */
type FadedFillTarget = {
  node: MinimalFillsMixin;
  opacity: number;
  fallback: Paint[];
};

var fadedFillTargets: FadedFillTarget[] = [];

function opaqueFallback(paints: Paint[], opacity: number): Paint[] {
  var bg = hexToRgb(currentLightHex["background"] || "#FFFFFF");
  var out: Paint[] = [];
  for (var i = 0; i < paints.length; i++) {
    var p = paints[i];
    if (p.type !== "SOLID") {
      out.push(p);
      continue;
    }
    out.push({
      type: "SOLID",
      color: {
        r: bg.r + (p.color.r - bg.r) * opacity,
        g: bg.g + (p.color.g - bg.g) * opacity,
        b: bg.b + (p.color.b - bg.b) * opacity,
      },
    } as SolidPaint);
  }
  return out;
}

function queueFadedTarget(
  node: MinimalFillsMixin,
  paints: Paint[],
  opacity: number,
) {
  fadedFillTargets.push({
    node: node,
    opacity: opacity,
    fallback: opaqueFallback(paints, opacity),
  });
}

/** Assign already-bound paints and remember the opacity to apply later. */
export function queueFadedFills(node: MinimalFillsMixin, opacity: number) {
  var fills = node.fills;
  if (Array.isArray(fills)) queueFadedTarget(node, fills, opacity);
}

/** Assign token paints and apply their opacity after the binding resolves. */
export function setFadedFills(
  node: MinimalFillsMixin,
  paints: Paint[],
  opacity: number,
) {
  node.fills = paints;
  queueFadedTarget(node, paints, opacity);
}

/**
 * Re-apply translucent fills. If Figma drops the opacity because the paint is
 * variable-bound, fall back to an opaque tint so the rendered colour is right.
 */
export async function flushFadedFills() {
  if (!fadedFillTargets.length) return;
  var targets = fadedFillTargets;
  fadedFillTargets = [];
  await new Promise<void>(function (resolve) {
    setTimeout(resolve, 0);
  });
  for (var i = 0; i < targets.length; i++) {
    var t = targets[i];
    var current = t.node.fills;
    if (!Array.isArray(current)) {
      t.node.fills = t.fallback;
      continue;
    }
    t.node.fills = fade(current, t.opacity);
    var applied = t.node.fills;
    var ok = Array.isArray(applied) && applied.length > 0;
    if (ok) {
      for (var j = 0; j < applied.length; j++) {
        var p = applied[j];
        if (p.type !== "SOLID") continue;
        var paintOpacity = p.opacity == null ? 1 : p.opacity;
        if (Math.abs(paintOpacity - t.opacity) > 0.001) {
          ok = false;
          break;
        }
      }
    }
    if (!ok) t.node.fills = t.fallback;
  }
}

/** Source-of-light hex per token, used as fallback paint base. */
export var currentLightHex: Record<string, string> = {};
