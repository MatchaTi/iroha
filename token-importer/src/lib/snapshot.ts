// Legacy documentation snapshot renderer. New exports are token-only, but old
// bundles that still carry a `docs` snapshot can be replayed here unchanged.

import { normalizeFontStyle } from "./text";
// ---------- native documentation snapshots ----------
// The web exporter sends computed layout, not images. Each page is a flat,
// depth-first list of editable primitives that is replayed with Figma nodes.
export type SnapshotFontMap = { [key: string]: FontName };

export function snapshotColor(value: any): RGBA | null {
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

export function snapshotPaint(color: any): SolidPaint {
  var rgba = snapshotColor(color) || { r: 0, g: 0, b: 0, a: 1 };
  return {
    type: "SOLID",
    color: { r: rgba.r, g: rgba.g, b: rgba.b },
    opacity: rgba.a,
  };
}

export function snapshotEffects(list: any): Effect[] {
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

export async function loadSnapshotFont(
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

export async function loadSnapshotFonts(
  pages: any[],
): Promise<SnapshotFontMap> {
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

export function boxWidthOr(node: any, index: number) {
  var value = Number(node[index]);
  return Number.isFinite(value) && value > 0 ? value : 1;
}

export function snapshotTextName(text: string) {
  var clean = String(text || "")
    .replace(/\s+/g, " ")
    .trim();
  return clean.length > 28 ? clean.slice(0, 27) + "…" : clean || "Text";
}

export async function buildSnapshotPage(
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
