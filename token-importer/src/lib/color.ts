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

/** Source-of-light hex per token, used as fallback paint base. */
export var currentLightHex: Record<string, string> = {};
