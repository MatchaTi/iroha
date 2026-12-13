// Alert component set + its library section.
// Mirrors web/src/components/ui/alert.tsx.

import { setFadedFills, tokenHex, tokenPaint } from "../../lib/color";
import { makeIcon } from "../../lib/icons";
import { makeFrame, makeSectionFrame } from "../../lib/nodes";
import { makeTokenText } from "../../lib/text";
import type { ImportContext } from "../types";

export var ALERT_VARIANTS = ["Default", "Destructive"];
export var ALERT_CONTENTS = ["Title", "Title + Description"];
export var ALERT_ICONS = [false, true];
export var ALERT_ACTIONS = [false, true];

export interface AlertLibrary {
  comps: ComponentNode[];
  map: Record<string, ComponentNode>;
}

export function alertComponentKey(
  variant: string,
  icon: boolean,
  content: string,
  action: boolean,
): string {
  return (
    variant +
    "|" +
    (icon ? "Icon" : "NoIcon") +
    "|" +
    content +
    "|" +
    (action ? "Action" : "NoAction")
  );
}

function setNestedText(root: InstanceNode, name: string, text: string) {
  try {
    var node = root.findOne(function (n) {
      return n.type === "TEXT" && n.name === name;
    }) as TextNode | null;
    if (node) node.characters = text;
  } catch (e) {
    /* keep the component default */
  }
}

export function buildAlertSection(ctx: ImportContext): AlertLibrary {
  var varMap = ctx.varMap;
  var sansFamily = ctx.sansFamily;
  var sansMediumFamily = ctx.sansMediumFamily;
  var sansMediumStyle = ctx.sansMediumStyle;

  var comps: ComponentNode[] = [];
  var map: Record<string, ComponentNode> = {};
  var metas: Array<{ comp: ComponentNode; col: number; row: number }> = [];

  var actionComp = ctx.btnCompMap["Outline|Sm"] || null;

  for (var vi = 0; vi < ALERT_VARIANTS.length; vi++) {
    var variant = ALERT_VARIANTS[vi];
    var destructive = variant === "Destructive";
    for (var ii = 0; ii < ALERT_ICONS.length; ii++) {
      var withIcon = ALERT_ICONS[ii];
      for (var ai = 0; ai < ALERT_ACTIONS.length; ai++) {
        var withAction = ALERT_ACTIONS[ai];
        for (var ci = 0; ci < ALERT_CONTENTS.length; ci++) {
          var content = ALERT_CONTENTS[ci];
          var withDescription = content === "Title + Description";

          var comp = figma.createComponent();
          comp.name =
            "Variant=" +
            variant +
            ", Icon=" +
            (withIcon ? "True" : "False") +
            ", Content=" +
            content +
            ", Action=" +
            (withAction ? "Button" : "None");
          comp.layoutMode = "VERTICAL";
          // resize() resets auto-layout sizing to FIXED, so size first and then
          // restore the height mode.
          comp.resize(320, 1);
          comp.primaryAxisSizingMode = "AUTO";
          comp.counterAxisSizingMode = "FIXED";
          comp.counterAxisAlignItems = "MIN";
          comp.itemSpacing = 0;
          comp.paddingLeft = comp.paddingRight = 16;
          comp.paddingTop = comp.paddingBottom = 12;
          comp.cornerRadius = 16;
          comp.fills = tokenPaint("card", varMap);
          // The website only tints text and icon for destructive alerts; the
          // border stays neutral.
          comp.strokes = tokenPaint("border", varMap);
          comp.strokeWeight = 1;
          comp.strokeAlign = "INSIDE";

          var row = makeFrame("Content", "HORIZONTAL", 10);
          row.primaryAxisSizingMode = "FIXED";
          row.counterAxisSizingMode = "AUTO";
          row.layoutAlign = "STRETCH";
          row.counterAxisAlignItems = "MIN";
          row.fills = [];

          if (withIcon) {
            // A 20px-tall slot keeps the 16px icon centered on the title line.
            // All three glyphs live here; only one is visible, so docs can
            // switch the icon per instance without a variant explosion.
            var iconWrap = makeFrame("Icon", "HORIZONTAL", 0);
            iconWrap.resize(16, 20);
            iconWrap.primaryAxisSizingMode = "FIXED";
            iconWrap.counterAxisSizingMode = "FIXED";
            iconWrap.primaryAxisAlignItems = "CENTER";
            iconWrap.counterAxisAlignItems = "CENTER";
            iconWrap.fills = [];
            var iconHex = tokenHex(
              destructive ? "destructive" : "card-foreground",
              destructive ? "#e7000b" : "#0a0a0a",
            );
            var glyphs = [
              {
                name: "Icon / Info",
                icon: "info",
                visible: !destructive,
              },
              {
                name: "Icon / Circle Alert",
                icon: "circle-alert",
                visible: destructive,
              },
              {
                name: "Icon / Triangle Alert",
                icon: "triangle-alert",
                visible: false,
              },
            ];
            for (var gi = 0; gi < glyphs.length; gi++) {
              var glyph = makeIcon(glyphs[gi].icon, iconHex, 16);
              glyph.name = glyphs[gi].name;
              glyph.visible = glyphs[gi].visible;
              iconWrap.appendChild(glyph);
            }
            row.appendChild(iconWrap);
          }

          var textCol = makeFrame("Text", "VERTICAL", 2);
          textCol.primaryAxisSizingMode = "AUTO";
          textCol.counterAxisSizingMode = "FIXED";
          textCol.layoutGrow = 1;
          textCol.fills = [];

          var title = makeTokenText(
            "Alert Title",
            14,
            sansMediumStyle,
            destructive ? "destructive" : "card-foreground",
            varMap,
            "Title",
            sansMediumFamily,
          );
          title.textAutoResize = "HEIGHT";
          title.layoutAlign = "STRETCH";
          title.lineHeight = { unit: "PIXELS", value: 20 };
          textCol.appendChild(title);

          if (withDescription) {
            var description = makeTokenText(
              "This is an alert description.",
              14,
              "Regular",
              destructive ? "destructive" : "muted-foreground",
              varMap,
              "Description",
              sansFamily,
            );
            description.textAutoResize = "HEIGHT";
            description.layoutAlign = "STRETCH";
            description.lineHeight = { unit: "PIXELS", value: 20 };
            if (destructive) {
              // text-destructive/90
              setFadedFills(
                description,
                tokenPaint("destructive", varMap),
                0.9,
              );
            }
            textCol.appendChild(description);
          }

          row.appendChild(textCol);

          if (withAction && actionComp) {
            var action = actionComp.createInstance();
            action.name = "Alert Action";
            setNestedText(action, "Label", "Update");
            row.appendChild(action);
          }

          comp.appendChild(row);
          comps.push(comp);
          metas.push({
            comp: comp,
            col: vi * ALERT_CONTENTS.length + ci,
            row: (withIcon ? 2 : 0) + (withAction ? 1 : 0),
          });
          map[alertComponentKey(variant, withIcon, content, withAction)] = comp;
        }
      }
    }
  }

  if (comps.length) {
    var set = figma.combineAsVariants(comps, figma.currentPage);
    set.name = "Alert";
    set.fills = [];
    set.strokes = [{ type: "SOLID", color: { r: 0.6, g: 0.4, b: 1 } }];
    set.strokeWeight = 2;
    set.dashPattern = [8, 4];
    set.strokeAlign = "INSIDE";

    // combineAsVariants can squeeze variants; restore their sizing first.
    for (var ck = 0; ck < comps.length; ck++) {
      comps[ck].primaryAxisSizingMode = "AUTO";
      comps[ck].counterAxisSizingMode = "FIXED";
    }

    var pad = 32;
    var gapX = 24;
    var gapY = 24;
    var cellW = 320;
    var rows = ALERT_ICONS.length * ALERT_ACTIONS.length;
    var rowHeights: number[] = [];
    for (var r = 0; r < rows; r++) rowHeights.push(0);
    for (var mi = 0; mi < metas.length; mi++) {
      if (metas[mi].comp.height > rowHeights[metas[mi].row]) {
        rowHeights[metas[mi].row] = metas[mi].comp.height;
      }
    }
    var rowY: number[] = [];
    var cursorY = pad;
    for (var r2 = 0; r2 < rows; r2++) {
      rowY.push(cursorY);
      cursorY += rowHeights[r2] + gapY;
    }
    for (var m2 = 0; m2 < metas.length; m2++) {
      metas[m2].comp.x = pad + metas[m2].col * (cellW + gapX);
      metas[m2].comp.y = rowY[metas[m2].row];
    }
    var setW =
      pad * 2 +
      cellW * ALERT_CONTENTS.length * 2 +
      gapX * (ALERT_CONTENTS.length * 2 - 1);
    var setH = cursorY - gapY + pad;
    set.resize(setW, setH);

    var frameAlert = makeSectionFrame(
      "Alert",
      "Alert",
      "Inline messages bound to the design tokens",
    );
    frameAlert.appendChild(set);
    ctx.root.appendChild(frameAlert);
  }

  return { comps: comps, map: map };
}
