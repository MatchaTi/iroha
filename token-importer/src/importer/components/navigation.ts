// Component builders, grouped by documentation section.

import { tokenPaint, tokenHex } from "../../lib/color";
import { makeComponent } from "../../lib/components";
import { makeIcon } from "../../lib/icons";
import { makeFrame } from "../../lib/nodes";

import { makeTokenText } from "../../lib/text";
import type { UiKit } from "../ui-kit";

export function createNavigationComponents(kit: UiKit) {
  var varMap = kit.varMap;
  var rad = kit.rad;
  var sansFamily = kit.sansFamily;
  var uiMediumFamily = kit.uiMediumFamily;
  var uiMediumStyle = kit.uiMediumStyle;
  // Navigation
  function buildBreadcrumbComponent(collapsed: boolean): ComponentNode {
    var c = makeComponent("Breadcrumb", "HORIZONTAL", 8);
    c.fills = [];
    c.counterAxisAlignItems = "CENTER";
    c.appendChild(
      makeTokenText(
        "Home",
        13,
        "Regular",
        "muted-foreground",
        varMap,
        "Link",
        sansFamily,
      ),
    );
    c.appendChild(
      makeIcon("chevron-right", tokenHex("muted-foreground", "#737373"), 14),
    );
    if (collapsed) {
      c.appendChild(
        makeIcon("ellipsis", tokenHex("muted-foreground", "#737373"), 16),
      );
    } else {
      c.appendChild(
        makeTokenText(
          "Library",
          13,
          "Regular",
          "muted-foreground",
          varMap,
          "Link",
          sansFamily,
        ),
      );
    }
    c.appendChild(
      makeIcon("chevron-right", tokenHex("muted-foreground", "#737373"), 14),
    );
    c.appendChild(
      makeTokenText(
        "Data",
        13,
        uiMediumStyle,
        "foreground",
        varMap,
        "Page",
        uiMediumFamily,
      ),
    );
    return c;
  }

  function buildPaginationComponent(compact: boolean): ComponentNode {
    function pageButton(
      label: string,
      active: boolean,
      icon?: string,
      iconAfter?: boolean,
    ) {
      var b = makeFrame("Page", "HORIZONTAL", icon ? 6 : 0);
      b.paddingLeft = b.paddingRight = 10;
      b.paddingTop = b.paddingBottom = 6;
      b.primaryAxisAlignItems = "CENTER";
      b.counterAxisAlignItems = "CENTER";
      b.cornerRadius = rad(0.8);
      if (active) {
        b.strokes = tokenPaint("border", varMap);
        b.strokeWeight = 1;
        b.strokeAlign = "INSIDE";
      }
      var iconColor = tokenHex(
        active ? "foreground" : "muted-foreground",
        "#737373",
      );
      if (icon && !iconAfter) b.appendChild(makeIcon(icon, iconColor, 16));
      if (label)
        b.appendChild(
          makeTokenText(
            label,
            13,
            active ? uiMediumStyle : "Regular",
            active ? "foreground" : "muted-foreground",
            varMap,
            "Label",
            active ? uiMediumFamily : sansFamily,
          ),
        );
      if (icon && iconAfter) b.appendChild(makeIcon(icon, iconColor, 16));
      return b;
    }

    var c = makeComponent("Pagination", "HORIZONTAL", 4);
    c.fills = [];
    c.counterAxisAlignItems = "CENTER";
    c.appendChild(pageButton("Previous", false, "chevron-left"));
    c.appendChild(pageButton("1", false));
    c.appendChild(pageButton("2", true));
    c.appendChild(pageButton("3", false));
    if (!compact) c.appendChild(pageButton("", false, "ellipsis"));
    c.appendChild(pageButton("Next", false, "chevron-right", true));
    return c;
  }

  function buildTabsComponent(variant: string): ComponentNode {
    var line = variant === "Line";
    var c = makeComponent("Tabs", "VERTICAL", 12);
    c.fills = [];
    c.counterAxisAlignItems = "MIN";

    var list = makeFrame("Tabs List", "HORIZONTAL", line ? 4 : 0);
    list.paddingLeft = list.paddingRight = line ? 0 : 4;
    list.paddingTop = list.paddingBottom = line ? 0 : 4;
    list.cornerRadius = line ? 0 : 999;
    list.fills = line ? [] : tokenPaint("muted", varMap);
    var labels = ["Account", "Password", "Settings"];
    for (var ti = 0; ti < labels.length; ti++) {
      var trigger = makeFrame("Trigger", "HORIZONTAL", 0);
      trigger.paddingLeft = trigger.paddingRight = 14;
      trigger.paddingTop = trigger.paddingBottom = 6;
      trigger.cornerRadius = 999;
      if (!line && ti === 0) {
        trigger.fills = tokenPaint("background", varMap);
        trigger.strokes = tokenPaint("border", varMap);
        trigger.strokeWeight = 1;
        trigger.strokeAlign = "INSIDE";
      } else if (line && ti === 0) {
        trigger.strokes = tokenPaint("foreground", varMap);
        trigger.strokeWeight = 1;
        trigger.strokeAlign = "INSIDE";
        trigger.strokeTopWeight = 0;
        trigger.strokeLeftWeight = 0;
        trigger.strokeRightWeight = 0;
        trigger.strokeBottomWeight = 2;
      }
      trigger.appendChild(
        makeTokenText(
          labels[ti],
          13,
          ti === 0 ? uiMediumStyle : "Regular",
          ti === 0 ? "foreground" : "muted-foreground",
          varMap,
          "Label",
          ti === 0 ? uiMediumFamily : sansFamily,
        ),
      );
      list.appendChild(trigger);
    }
    c.appendChild(list);

    var content = makeFrame("Tabs Content", "VERTICAL", 0);
    content.fills = [];
    content.paddingTop = 4;
    content.appendChild(
      makeTokenText(
        "Tab content goes here.",
        13,
        "Regular",
        "foreground",
        varMap,
        "Body",
        sansFamily,
      ),
    );
    c.appendChild(content);
    return c;
  }

  return {
    buildBreadcrumbComponent,
    buildPaginationComponent,
    buildTabsComponent,
  };
}
