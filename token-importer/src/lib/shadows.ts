// Effect styles derived from the design shadow config.

import { parseColor } from "./color";
export function makeShadows(config: any, factor: number): DropShadowEffect[] {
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
