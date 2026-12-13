// Alert Dialog component set + its library section.
// Mirrors web/src/components/ui/alert-dialog.tsx: an open-state dialog panel
// with a centered/left header, optional media, and a cancel/confirm footer.

import { fade, solid, tintPaint, tokenHex, tokenPaint } from "../../lib/color";
import { makeIcon } from "../../lib/icons";
import { makeFrame, makeSectionFrame } from "../../lib/nodes";
import { makeShadows } from "../../lib/shadows";
import { makeTokenText } from "../../lib/text";
import type { ImportContext } from "../types";

export var ALERT_DIALOG_VARIANTS = ["Default", "Destructive"];
export var ALERT_DIALOG_MEDIA = [false, true];
export var ALERT_DIALOG_SIZES = ["Default", "Small"];
export var ALERT_DIALOG_ACTIONS = ["Cancel + Confirm", "Confirm only"];

export var ALERT_DIALOG_WIDTHS: Record<string, number> = {
  Default: 448,
  Small: 320,
};

export interface AlertDialogLibrary {
  comps: ComponentNode[];
  map: Record<string, ComponentNode>;
}

export function alertDialogKey(
  variant: string,
  media: boolean,
  size: string,
  actions: string,
): string {
  return (
    variant + "|" + (media ? "Media" : "NoMedia") + "|" + size + "|" + actions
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

export function buildAlertDialogSection(
  ctx: ImportContext,
): AlertDialogLibrary {
  var varMap = ctx.varMap;
  var sansFamily = ctx.sansFamily;
  var sansMediumFamily = ctx.sansMediumFamily;
  var sansMediumStyle = ctx.sansMediumStyle;

  var comps: ComponentNode[] = [];
  var map: Record<string, ComponentNode> = {};
  var metas: Array<{ comp: ComponentNode; col: number; row: number }> = [];

  var cancelComp = ctx.btnCompMap["Outline|Default"] || null;
  var confirmComp = ctx.btnCompMap["Default|Default"] || null;
  var destructiveComp = ctx.btnCompMap["Destructive|Default"] || null;

  function mediaCircle(destructive: boolean): FrameNode {
    var media = makeFrame("Media", "VERTICAL", 0);
    media.resize(64, 64);
    media.primaryAxisSizingMode = "FIXED";
    media.counterAxisSizingMode = "FIXED";
    media.primaryAxisAlignItems = "CENTER";
    media.counterAxisAlignItems = "CENTER";
    media.cornerRadius = 32;
    if (destructive) {
      // bg-destructive/10: keep the tint opaque so Figma cannot drop it.
      media.fills = tintPaint("destructive", 0.1, "#e7000b", "popover");
    } else {
      media.fills = tokenPaint("muted", varMap);
    }
    media.appendChild(
      makeIcon(
        "trash-2",
        tokenHex(
          destructive ? "destructive" : "popover-foreground",
          destructive ? "#e7000b" : "#0a0a0a",
        ),
        32,
      ),
    );
    return media;
  }

  function button(
    comp: ComponentNode | null,
    name: string,
    label: string,
    grow: boolean,
  ): InstanceNode | null {
    if (!comp) return null;
    var inst = comp.createInstance();
    inst.name = name;
    setNestedText(inst, "Label", label);
    inst.layoutGrow = grow ? 1 : 0;
    return inst;
  }

  for (var vi = 0; vi < ALERT_DIALOG_VARIANTS.length; vi++) {
    var variant = ALERT_DIALOG_VARIANTS[vi];
    var destructive = variant === "Destructive";
    for (var mi = 0; mi < ALERT_DIALOG_MEDIA.length; mi++) {
      var withMedia = ALERT_DIALOG_MEDIA[mi];
      for (var ai = 0; ai < ALERT_DIALOG_ACTIONS.length; ai++) {
        var actions = ALERT_DIALOG_ACTIONS[ai];
        for (var si = 0; si < ALERT_DIALOG_SIZES.length; si++) {
          var size = ALERT_DIALOG_SIZES[si];
          var small = size === "Small";
          var width = ALERT_DIALOG_WIDTHS[size];

          var comp = figma.createComponent();
          comp.name =
            "Variant=" +
            variant +
            ", Media=" +
            (withMedia ? "True" : "False") +
            ", Size=" +
            size +
            ", Actions=" +
            actions;
          comp.layoutMode = "VERTICAL";
          // resize() resets auto-layout sizing to FIXED, so size first and then
          // restore the height mode.
          comp.resize(width, 1);
          comp.primaryAxisSizingMode = "AUTO";
          comp.counterAxisSizingMode = "FIXED";
          comp.counterAxisAlignItems = "MIN";
          comp.itemSpacing = 24;
          comp.paddingLeft = comp.paddingRight = 24;
          comp.paddingTop = comp.paddingBottom = 24;
          comp.cornerRadius = 32;
          comp.fills = tokenPaint("popover", varMap);
          // ring-1 ring-foreground/5: token-derived but unbound so the 5%
          // opacity survives (Figma drops opacity on variable-bound paints).
          comp.strokes = fade(solid(tokenHex("foreground", "#0a0a0a")), 0.05);
          comp.strokeWeight = 1;
          comp.strokeAlign = "INSIDE";
          comp.effects = makeShadows(ctx.shadow, 1.4);

          var header: FrameNode;
          if (!small && withMedia) {
            // sm+: media sits beside a two-line text column.
            header = makeFrame("Header", "HORIZONTAL", 24);
            header.primaryAxisSizingMode = "FIXED";
            header.counterAxisSizingMode = "AUTO";
            header.layoutAlign = "STRETCH";
            header.counterAxisAlignItems = "MIN";
            header.fills = [];
            // mb-2 still applies when the media sits beside the text.
            var mediaSlot = makeFrame("Media Slot", "VERTICAL", 0);
            mediaSlot.paddingBottom = 8;
            mediaSlot.fills = [];
            mediaSlot.appendChild(mediaCircle(destructive));
            header.appendChild(mediaSlot);

            var textCol = makeFrame("Text", "VERTICAL", 6);
            textCol.primaryAxisSizingMode = "AUTO";
            textCol.counterAxisSizingMode = "FIXED";
            textCol.layoutGrow = 1;
            textCol.fills = [];

            var mediaTitle = makeTokenText(
              "Alert Dialog Title",
              18,
              sansMediumStyle,
              "popover-foreground",
              varMap,
              "Title",
              sansMediumFamily,
            );
            mediaTitle.textAutoResize = "HEIGHT";
            mediaTitle.layoutAlign = "STRETCH";
            mediaTitle.lineHeight = { unit: "PIXELS", value: 28 };
            textCol.appendChild(mediaTitle);

            var mediaDescription = makeTokenText(
              "Supporting text that explains the consequence.",
              14,
              "Regular",
              "muted-foreground",
              varMap,
              "Description",
              sansFamily,
            );
            mediaDescription.textAutoResize = "HEIGHT";
            mediaDescription.layoutAlign = "STRETCH";
            mediaDescription.lineHeight = { unit: "PIXELS", value: 20 };
            textCol.appendChild(mediaDescription);

            header.appendChild(textCol);
          } else {
            // Small dialogs center the header; so does a media-free default.
            header = makeFrame("Header", "VERTICAL", 6);
            header.primaryAxisSizingMode = "AUTO";
            header.counterAxisSizingMode = "FIXED";
            header.layoutAlign = "STRETCH";
            header.counterAxisAlignItems = small ? "CENTER" : "MIN";
            header.fills = [];

            if (withMedia) {
              // mb-2: keep the circle off the title without stretching it.
              var mediaSlot = makeFrame("Media Slot", "VERTICAL", 0);
              mediaSlot.paddingBottom = 8;
              mediaSlot.fills = [];
              mediaSlot.appendChild(mediaCircle(destructive));
              header.appendChild(mediaSlot);
            }

            var title = makeTokenText(
              "Alert Dialog Title",
              18,
              sansMediumStyle,
              "popover-foreground",
              varMap,
              "Title",
              sansMediumFamily,
            );
            title.textAutoResize = "HEIGHT";
            title.layoutAlign = "STRETCH";
            title.lineHeight = { unit: "PIXELS", value: 28 };
            if (small) title.textAlignHorizontal = "CENTER";
            header.appendChild(title);

            var description = makeTokenText(
              "Supporting text that explains the consequence.",
              14,
              "Regular",
              "muted-foreground",
              varMap,
              "Description",
              sansFamily,
            );
            description.textAutoResize = "HEIGHT";
            description.layoutAlign = "STRETCH";
            description.lineHeight = { unit: "PIXELS", value: 20 };
            if (small) description.textAlignHorizontal = "CENTER";
            header.appendChild(description);
          }

          comp.appendChild(header);

          var footer = makeFrame("Footer", "HORIZONTAL", 8);
          footer.primaryAxisSizingMode = "FIXED";
          footer.counterAxisSizingMode = "AUTO";
          footer.layoutAlign = "STRETCH";
          footer.primaryAxisAlignItems = small ? "MIN" : "MAX";
          footer.counterAxisAlignItems = "CENTER";
          footer.fills = [];

          var withCancel = actions === "Cancel + Confirm";
          if (withCancel) {
            var cancel = button(
              cancelComp,
              "Alert Dialog Cancel",
              "Cancel",
              small,
            );
            if (cancel) footer.appendChild(cancel);
          }
          var confirm = button(
            destructive ? destructiveComp : confirmComp,
            "Alert Dialog Confirm",
            "Continue",
            small,
          );
          if (confirm) footer.appendChild(confirm);
          if (small && !withCancel) {
            // A lone confirm keeps the two-column grid's first cell.
            var spacer = makeFrame("Spacer", "VERTICAL", 0);
            spacer.fills = [];
            spacer.layoutGrow = 1;
            footer.appendChild(spacer);
          }

          comp.appendChild(footer);
          comps.push(comp);
          metas.push({
            comp: comp,
            col: si,
            row:
              vi * ALERT_DIALOG_MEDIA.length * ALERT_DIALOG_ACTIONS.length +
              mi * ALERT_DIALOG_ACTIONS.length +
              ai,
          });
          map[alertDialogKey(variant, withMedia, size, actions)] = comp;
        }
      }
    }
  }

  if (comps.length) {
    var set = figma.combineAsVariants(comps, figma.currentPage);
    set.name = "Alert Dialog";
    set.fills = [];
    set.strokes = [{ type: "SOLID", color: { r: 0.6, g: 0.4, b: 1 } }];
    set.strokeWeight = 2;
    set.dashPattern = [8, 4];
    set.strokeAlign = "INSIDE";

    // combineAsVariants can squeeze variants; restore each size and auto height.
    for (var ck = 0; ck < comps.length; ck++) {
      var meta = metas[ck];
      var compWidth = ALERT_DIALOG_WIDTHS[ALERT_DIALOG_SIZES[meta.col]];
      comps[ck].resize(compWidth, comps[ck].height);
      comps[ck].primaryAxisSizingMode = "AUTO";
      comps[ck].counterAxisSizingMode = "FIXED";
    }

    var pad = 32;
    var gapX = 24;
    var gapY = 24;
    var rows =
      ALERT_DIALOG_VARIANTS.length *
      ALERT_DIALOG_MEDIA.length *
      ALERT_DIALOG_ACTIONS.length;
    var rowHeights: number[] = [];
    for (var r = 0; r < rows; r++) rowHeights.push(0);
    for (var mi2 = 0; mi2 < metas.length; mi2++) {
      if (metas[mi2].comp.height > rowHeights[metas[mi2].row]) {
        rowHeights[metas[mi2].row] = metas[mi2].comp.height;
      }
    }

    var colX: number[] = [pad];
    for (var sci = 1; sci < ALERT_DIALOG_SIZES.length; sci++) {
      colX.push(
        colX[sci - 1] + ALERT_DIALOG_WIDTHS[ALERT_DIALOG_SIZES[sci - 1]] + gapX,
      );
    }
    var rowY: number[] = [];
    var cursorY = pad;
    for (var r2 = 0; r2 < rows; r2++) {
      rowY.push(cursorY);
      cursorY += rowHeights[r2] + gapY;
    }
    for (var m2 = 0; m2 < metas.length; m2++) {
      metas[m2].comp.x = colX[metas[m2].col];
      metas[m2].comp.y = rowY[metas[m2].row];
    }

    var setW =
      pad * 2 + ALERT_DIALOG_WIDTHS.Default + gapX + ALERT_DIALOG_WIDTHS.Small;
    var setH = cursorY - gapY + pad;
    set.resize(setW, setH);

    var frameAlertDialog = makeSectionFrame(
      "Alert Dialog",
      "Alert Dialog",
      "Confirmation dialogs bound to the design tokens",
    );
    frameAlertDialog.appendChild(set);
    ctx.root.appendChild(frameAlertDialog);
  }

  return { comps: comps, map: map };
}
