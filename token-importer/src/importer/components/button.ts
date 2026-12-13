// Button component set + its library section.
// Mirrors web/src/components/ui/button.tsx: every size is 14px text,
// h-8 / h-9 / h-10, px-3 / px-3 / px-4, rounded-4xl.

import { setFadedFills, tokenPaint } from "../../lib/color";
import { makeSectionFrame } from "../../lib/nodes";
import type { ImportContext } from "../types";

export var BUTTON_SIZES = [
  { name: "Sm", px: 12, height: 32, font: 14, gap: 4 },
  { name: "Default", px: 12, height: 36, font: 14, gap: 6 },
  { name: "Lg", px: 16, height: 40, font: 14, gap: 6 },
];

export var BUTTON_VARIANTS = [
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
    fg: "destructive-foreground",
    border: null,
    fadeBg: 1,
  },
  { name: "Link", bg: null, fg: "primary", border: null, fadeBg: 1 },
];

export interface ButtonLibrary {
  comps: ComponentNode[];
  map: Record<string, ComponentNode>;
}

export function buildButtonSection(ctx: ImportContext): ButtonLibrary {
  var varMap = ctx.varMap;
  var sansMediumFamily = ctx.sansMediumFamily;
  var sansMediumStyle = ctx.sansMediumStyle;

  var btnComps: ComponentNode[] = [];
  var btnCompMap: Record<string, ComponentNode> = {};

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
      if (variant.fadeBg < 1) {
        setFadedFills(comp, bgPaints, variant.fadeBg);
      } else {
        comp.fills = bgPaints;
      }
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
    ctx.root.appendChild(frameBtn);
  }

  return { comps: btnComps, map: btnCompMap };
}
