// Badge component set + its library section.

import { tokenPaint } from "../../lib/color";
import { makeSectionFrame } from "../../lib/nodes";
import type { ImportContext } from "../types";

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

export function buildBadgeSection(ctx: ImportContext): void {
  var varMap = ctx.varMap;
  var sansSemiboldFamily = ctx.sansSemiboldFamily;
  var sansSemiboldStyle = ctx.sansSemiboldStyle;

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
    ctx.root.appendChild(frameBadge);
  }
}
