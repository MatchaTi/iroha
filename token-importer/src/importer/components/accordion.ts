// Accordion component set + its library section.
// Mirrors web/src/components/ui/accordion.tsx.

import { setFadedFills, tokenHex, tokenPaint } from "../../lib/color";
import { makeIcon } from "../../lib/icons";
import { makeFrame, makeSectionFrame } from "../../lib/nodes";
import { makeTokenText } from "../../lib/text";
import type { ImportContext } from "../types";

export var ACCORDION_STATES = ["Collapsed", "Expanded"];
export var ACCORDION_CONTENTS = ["Title", "Title + Description"];

export interface AccordionLibrary {
  comps: ComponentNode[];
  map: Record<string, ComponentNode>;
}

export function buildAccordionSection(ctx: ImportContext): AccordionLibrary {
  var varMap = ctx.varMap;
  var sansFamily = ctx.sansFamily;
  var sansMediumFamily = ctx.sansMediumFamily;
  var sansMediumStyle = ctx.sansMediumStyle;

  var comps: ComponentNode[] = [];
  var map: Record<string, ComponentNode> = {};

  for (var si = 0; si < ACCORDION_STATES.length; si++) {
    var state = ACCORDION_STATES[si];
    for (var ci = 0; ci < ACCORDION_CONTENTS.length; ci++) {
      var content = ACCORDION_CONTENTS[ci];
      var withDescription = content === "Title + Description";

      var comp = figma.createComponent();
      comp.name = "State=" + state + ", Content=" + content;
      comp.layoutMode = "VERTICAL";
      // resize() resets auto-layout sizing to FIXED, so size first and then
      // restore the height mode.
      comp.resize(320, 1);
      comp.primaryAxisSizingMode = "AUTO";
      comp.counterAxisSizingMode = "FIXED";
      comp.itemSpacing = 0;
      comp.paddingLeft = comp.paddingRight = 0;
      comp.paddingTop = comp.paddingBottom = 0;
      comp.fills = [];
      comp.clipsContent = true;
      comp.strokes = tokenPaint("border", varMap);
      comp.strokeWeight = 1;
      comp.strokeAlign = "INSIDE";
      comp.strokeTopWeight = 0;
      comp.strokeRightWeight = 0;
      comp.strokeBottomWeight = 1;
      comp.strokeLeftWeight = 0;

      // Open items use the same muted/50 tint as the website.
      if (state === "Expanded") {
        setFadedFills(comp, tokenPaint("muted", varMap), 0.5);
      }

      var trigger = makeFrame("Trigger", "HORIZONTAL", 24);
      trigger.primaryAxisSizingMode = "FIXED";
      trigger.counterAxisSizingMode = "AUTO";
      trigger.layoutAlign = "STRETCH";
      trigger.primaryAxisAlignItems = "MIN";
      trigger.counterAxisAlignItems = "MIN";
      trigger.paddingLeft = trigger.paddingRight = 16;
      trigger.paddingTop = trigger.paddingBottom = 16;
      trigger.fills = [];

      var textCol = makeFrame("Text", "VERTICAL", 2);
      textCol.primaryAxisSizingMode = "AUTO";
      textCol.counterAxisSizingMode = "FIXED";
      textCol.layoutGrow = 1;
      textCol.fills = [];

      var titleText = makeTokenText(
        "Question",
        14,
        sansMediumStyle,
        "foreground",
        varMap,
        "Title",
        sansMediumFamily,
      );
      titleText.textAutoResize = "HEIGHT";
      titleText.layoutAlign = "STRETCH";
      titleText.lineHeight = { unit: "PIXELS", value: 20 };
      textCol.appendChild(titleText);

      if (withDescription) {
        var descriptionText = makeTokenText(
          "Short supporting text.",
          12,
          "Regular",
          "foreground",
          varMap,
          "Description",
          sansFamily,
        );
        descriptionText.textAutoResize = "HEIGHT";
        descriptionText.layoutAlign = "STRETCH";
        descriptionText.lineHeight = { unit: "PIXELS", value: 16 };
        textCol.appendChild(descriptionText);
      }

      trigger.appendChild(textCol);
      trigger.appendChild(
        makeIcon(
          state === "Expanded" ? "chevron-up" : "chevron-down",
          tokenHex("muted-foreground", "#737373"),
          16,
        ),
      );
      comp.appendChild(trigger);

      if (state === "Expanded") {
        var panel = makeFrame("Panel", "VERTICAL", 0);
        panel.primaryAxisSizingMode = "AUTO";
        panel.counterAxisSizingMode = "FIXED";
        panel.layoutAlign = "STRETCH";
        panel.paddingLeft = panel.paddingRight = 16;
        panel.paddingTop = 0;
        panel.paddingBottom = 16;
        panel.fills = [];

        var bodyText = makeTokenText(
          "Answer content.",
          14,
          "Regular",
          "foreground",
          varMap,
          "Content",
          sansFamily,
        );
        bodyText.textAutoResize = "HEIGHT";
        bodyText.layoutAlign = "STRETCH";
        bodyText.lineHeight = { unit: "PIXELS", value: 20 };
        panel.appendChild(bodyText);
        comp.appendChild(panel);
      }

      comps.push(comp);
      map[state + "|" + content] = comp;
    }
  }

  if (comps.length) {
    var set = figma.combineAsVariants(comps, figma.currentPage);
    set.name = "Accordion";
    set.fills = [];
    set.strokes = [{ type: "SOLID", color: { r: 0.6, g: 0.4, b: 1 } }];
    set.strokeWeight = 2;
    set.dashPattern = [8, 4];
    set.strokeAlign = "INSIDE";

    // Layout: one row per state, one column per content type.
    var pad = 32;
    var gap = 24;
    var cellW = 320;
    var maxRowH: number[] = [];
    for (var r = 0; r < ACCORDION_STATES.length; r++) maxRowH.push(0);
    // combineAsVariants can squeeze variants; restore their sizing first.
    for (var ck = 0; ck < comps.length; ck++) {
      comps[ck].primaryAxisSizingMode = "AUTO";
      comps[ck].counterAxisSizingMode = "FIXED";
    }
    for (var k = 0; k < comps.length; k++) {
      var row = Math.floor(k / ACCORDION_CONTENTS.length);
      if (comps[k].height > maxRowH[row]) maxRowH[row] = comps[k].height;
    }
    var cursorY = pad;
    for (var r2 = 0; r2 < ACCORDION_STATES.length; r2++) {
      for (var c2 = 0; c2 < ACCORDION_CONTENTS.length; c2++) {
        var node = comps[r2 * ACCORDION_CONTENTS.length + c2];
        node.x = pad + c2 * (cellW + gap);
        node.y = cursorY;
      }
      cursorY += maxRowH[r2] + gap;
    }
    var setW = pad * 2 + cellW * ACCORDION_CONTENTS.length + gap;
    var setH = cursorY - gap + pad;
    set.resize(setW, setH);

    var frameAccordion = makeSectionFrame(
      "Accordion",
      "Accordion",
      "Expandable sections bound to the design tokens",
    );
    frameAccordion.appendChild(set);
    ctx.root.appendChild(frameAccordion);
  }

  return { comps: comps, map: map };
}
