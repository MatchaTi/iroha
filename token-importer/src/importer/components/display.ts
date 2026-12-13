// Component builders, grouped by documentation section.

import { tokenPaint, fade } from "../../lib/color";
import { makeComponent } from "../../lib/components";

import { makeFrame } from "../../lib/nodes";
import { makeBox } from "../../lib/shapes";
import { makeShadows } from "../../lib/shadows";
import { makeTokenText } from "../../lib/text";
import type { UiKit } from "../ui-kit";

export function createDisplayComponents(kit: UiKit) {
  var varMap = kit.varMap;
  var rad = kit.rad;
  var sansFamily = kit.sansFamily;
  var uiMediumFamily = kit.uiMediumFamily;
  var uiMediumStyle = kit.uiMediumStyle;
  var shadow = kit.shadow;
  var miniButton = kit.miniButton;
  // Display
  function buildCardComponent(size: string): ComponentNode {
    var small = size === "Sm";
    var pad = small ? 16 : 24;
    var c = makeComponent("Card", "VERTICAL", 12, pad, pad);
    c.resize(320, 200);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";
    c.cornerRadius = rad(2.6);
    c.fills = tokenPaint("card", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.effects = makeShadows(shadow, 0.8);

    var header = makeFrame("Header", "VERTICAL", 4);
    header.fills = [];
    header.appendChild(
      makeTokenText(
        "Card Title",
        small ? 14 : 16,
        uiMediumStyle,
        "card-foreground",
        varMap,
        "Title",
        uiMediumFamily,
      ),
    );
    header.appendChild(
      makeTokenText(
        "Card description goes here.",
        13,
        "Regular",
        "muted-foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    c.appendChild(header);

    var content = makeFrame("Content", "VERTICAL", 0);
    content.fills = [];
    content.appendChild(
      makeTokenText(
        "Card content with supporting text.",
        13,
        "Regular",
        "card-foreground",
        varMap,
        "Body",
        sansFamily,
      ),
    );
    c.appendChild(content);

    var footer = makeFrame("Footer", "HORIZONTAL", 8);
    footer.resize(320 - pad * 2, 1);
    footer.primaryAxisSizingMode = "FIXED";
    footer.counterAxisSizingMode = "AUTO";
    footer.fills = [];
    footer.primaryAxisAlignItems = "MAX";
    footer.counterAxisAlignItems = "CENTER";
    footer.appendChild(miniButton("Cancel", "outline"));
    footer.appendChild(miniButton("Continue", "default"));
    c.appendChild(footer);
    return c;
  }

  function buildAlertComponent(variant: string): ComponentNode {
    var destructive = variant === "Destructive";
    var c = makeComponent("Alert", "VERTICAL", 4, 16, 14);
    c.resize(320, 80);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";
    c.cornerRadius = rad(1.8);
    c.fills = tokenPaint("card", varMap);
    c.strokes = tokenPaint(destructive ? "destructive" : "border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.appendChild(
      makeTokenText(
        "Alert Title",
        14,
        uiMediumStyle,
        destructive ? "destructive" : "card-foreground",
        varMap,
        "Title",
        uiMediumFamily,
      ),
    );
    c.appendChild(
      makeTokenText(
        "This is an alert description.",
        13,
        "Regular",
        destructive ? "destructive" : "muted-foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    return c;
  }

  function buildAvatarComponent(
    sizeName: string,
    px: number,
    fontSize: number,
  ): ComponentNode {
    var c = makeComponent("Avatar", "HORIZONTAL", 0);
    c.resize(px, px);
    c.primaryAxisSizingMode = "FIXED";
    c.counterAxisSizingMode = "FIXED";
    c.primaryAxisAlignItems = "CENTER";
    c.counterAxisAlignItems = "CENTER";
    c.cornerRadius = px / 2;
    c.fills = tokenPaint("muted", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.appendChild(
      makeTokenText(
        "IR",
        fontSize,
        uiMediumStyle,
        "muted-foreground",
        varMap,
        "Fallback",
        uiMediumFamily,
      ),
    );
    return c;
  }

  function buildTableComponent(striped: boolean): ComponentNode {
    function cell(
      text: string,
      width: number,
      header: boolean,
      colorToken: string,
    ) {
      var cellFrame = makeFrame("Cell", "HORIZONTAL", 0);
      cellFrame.resize(width, 24);
      cellFrame.primaryAxisSizingMode = "FIXED";
      cellFrame.counterAxisSizingMode = "FIXED";
      cellFrame.primaryAxisAlignItems = "MIN";
      cellFrame.counterAxisAlignItems = "CENTER";
      cellFrame.appendChild(
        makeTokenText(
          text,
          13,
          header ? uiMediumStyle : "Regular",
          colorToken,
          varMap,
          "Text",
          header ? uiMediumFamily : sansFamily,
        ),
      );
      return cellFrame;
    }

    function tableRow(cells: string[], header: boolean, bg: Paint[] | null) {
      var row = makeFrame("Row", "HORIZONTAL", 0);
      row.paddingLeft = row.paddingRight = 16;
      row.paddingTop = row.paddingBottom = 12;
      row.resize(480, 44);
      row.primaryAxisSizingMode = "FIXED";
      row.counterAxisSizingMode = "AUTO";
      row.counterAxisAlignItems = "CENTER";
      if (bg && bg.length) row.fills = bg;
      row.strokes = tokenPaint("border", varMap);
      row.strokeWeight = 1;
      row.strokeAlign = "INSIDE";
      row.strokeTopWeight = 0;
      row.strokeLeftWeight = 0;
      row.strokeRightWeight = 0;
      row.strokeBottomWeight = 1;
      row.appendChild(
        cell(cells[0], 180, header, header ? "card-foreground" : "foreground"),
      );
      row.appendChild(
        cell(
          cells[1],
          140,
          header,
          header ? "card-foreground" : "muted-foreground",
        ),
      );
      row.appendChild(
        cell(
          cells[2],
          128,
          header,
          header ? "card-foreground" : "muted-foreground",
        ),
      );
      return row;
    }

    var c = makeComponent("Table", "VERTICAL", 0);
    c.resize(480, 200);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";
    c.cornerRadius = rad(1.2);
    c.fills = tokenPaint("card", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.clipsContent = true;

    c.appendChild(
      tableRow(["Name", "Status", "Role"], true, tokenPaint("muted", varMap)),
    );
    var rows = [
      ["Alice Johnson", "Active", "Admin"],
      ["Bob Smith", "Pending", "Editor"],
      ["Carol Lee", "Active", "Viewer"],
    ];
    for (var ri = 0; ri < rows.length; ri++) {
      var rowBg =
        striped && ri % 2 === 1 ? fade(tokenPaint("muted", varMap), 0.5) : null;
      c.appendChild(tableRow(rows[ri], false, rowBg));
    }
    return c;
  }

  function buildProgressComponent(value: number): ComponentNode {
    var c = makeComponent("Progress", "HORIZONTAL", 0);
    c.resize(240, 12);
    c.primaryAxisSizingMode = "FIXED";
    c.counterAxisSizingMode = "FIXED";
    c.cornerRadius = 999;
    c.clipsContent = true;
    c.fills = tokenPaint("muted", varMap);
    var width = Math.max(1, Math.round((240 * value) / 100));
    c.appendChild(
      makeBox("Indicator", width, 12, tokenPaint("primary", varMap), 999),
    );
    return c;
  }

  function buildSkeletonComponent(type: string): ComponentNode {
    var c = makeComponent("Skeleton", "HORIZONTAL", 0);
    c.fills = tokenPaint("muted", varMap);
    if (type === "Text") {
      c.resize(240, 12);
      c.cornerRadius = rad(1.8);
    } else if (type === "Circle") {
      c.resize(40, 40);
      c.cornerRadius = 20;
    } else {
      c.resize(280, 160);
      c.cornerRadius = rad(2.6);
    }
    c.primaryAxisSizingMode = "FIXED";
    c.counterAxisSizingMode = "FIXED";
    return c;
  }

  function buildSeparatorComponent(orientation: string): ComponentNode {
    var c = makeComponent("Separator", "HORIZONTAL", 0);
    c.fills = tokenPaint("border", varMap);
    if (orientation === "Vertical") {
      c.resize(1, 80);
    } else {
      c.resize(240, 1);
    }
    c.primaryAxisSizingMode = "FIXED";
    c.counterAxisSizingMode = "FIXED";
    return c;
  }
  return {
    buildCardComponent,
    buildAlertComponent,
    buildAvatarComponent,
    buildTableComponent,
    buildProgressComponent,
    buildSkeletonComponent,
    buildSeparatorComponent,
  };
}
