// Component builders, grouped by documentation section.

import { tokenPaint, fade, tokenHex } from "../../lib/color";
import { makeComponent } from "../../lib/components";
import { makeGlyph, makeIcon } from "../../lib/icons";
import { makeFrame } from "../../lib/nodes";
import { makeBox } from "../../lib/shapes";
import { makeShadows } from "../../lib/shadows";
import { makeTokenText } from "../../lib/text";
import type { UiKit } from "../ui-kit";

export function createOverlayComponents(kit: UiKit) {
  var varMap = kit.varMap;
  var rad = kit.rad;
  var sansFamily = kit.sansFamily;
  var uiMediumFamily = kit.uiMediumFamily;
  var uiMediumStyle = kit.uiMediumStyle;
  var shadow = kit.shadow;
  var miniButton = kit.miniButton;
  var avatarCircle = kit.avatarCircle;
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
  return {
    buildDialogComponent,
    buildDropdownComponent,
    buildTooltipComponent,
    buildPopoverComponent,
    buildHoverCardComponent,
    buildSheetComponent,
  };
}
