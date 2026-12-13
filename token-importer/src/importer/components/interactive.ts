// Component builders, grouped by documentation section.

import { tokenPaint, fade, solid, tokenHex } from "../../lib/color";
import { makeComponent } from "../../lib/components";
import { makeIcon } from "../../lib/icons";
import { makeFrame } from "../../lib/nodes";
import { makeBox } from "../../lib/shapes";
import { makeShadows } from "../../lib/shadows";
import { makeTokenText } from "../../lib/text";
import type { UiKit } from "../ui-kit";

export function createInteractiveComponents(kit: UiKit) {
  var varMap = kit.varMap;
  var rad = kit.rad;
  var sansFamily = kit.sansFamily;
  var uiMediumFamily = kit.uiMediumFamily;
  var uiMediumStyle = kit.uiMediumStyle;
  var shadow = kit.shadow;
  // Interactive
  function buildToggleComponent(variant: string, state: string): ComponentNode {
    var outline = variant === "Outline";
    var on = state === "On";
    var c = makeComponent("Toggle", "HORIZONTAL", 6, 14, 0);
    c.resize(90, 36);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.primaryAxisAlignItems = "CENTER";
    c.counterAxisAlignItems = "CENTER";
    c.cornerRadius = rad(3.0);
    if (on) {
      c.fills = tokenPaint("muted", varMap);
    } else {
      c.fills = [];
    }
    if (outline) {
      c.strokes = tokenPaint("input", varMap);
      c.strokeWeight = 1;
      c.strokeAlign = "INSIDE";
    }
    c.appendChild(
      makeTokenText(
        "Toggle",
        13,
        uiMediumStyle,
        on ? "foreground" : "muted-foreground",
        varMap,
        "Label",
        uiMediumFamily,
      ),
    );
    return c;
  }

  function buildSliderComponent(value: number): ComponentNode {
    var c = makeComponent("Slider", "NONE");
    c.resize(240, 24);
    c.fills = [];
    var track = makeBox(
      "Track",
      240,
      8,
      fade(tokenPaint("input", varMap, "#E5E5E5"), 0.9),
      999,
    );
    track.x = 0;
    track.y = 8;
    c.appendChild(track);
    var rangeW = Math.round((240 * value) / 100);
    if (rangeW > 0) {
      var range = makeBox(
        "Range",
        rangeW,
        8,
        tokenPaint("primary", varMap),
        999,
      );
      range.x = 0;
      range.y = 8;
      c.appendChild(range);
    }
    var thumb = makeBox(
      "Thumb",
      24,
      16,
      solid(tokenHex("background", "#FFFFFF")),
      999,
      tokenPaint("border", varMap),
    );
    thumb.x = Math.max(
      0,
      Math.min(216, Math.round(((240 - 24) * value) / 100)),
    );
    thumb.y = 4;
    c.appendChild(thumb);
    return c;
  }

  function buildScrollAreaComponent(vertical: boolean): ComponentNode {
    var c = makeComponent("Scroll Area", "NONE");
    c.resize(240, 120);
    c.fills = tokenPaint("card", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.cornerRadius = rad(1.4);
    c.clipsContent = true;
    for (var li = 0; li < 5; li++) {
      var line = makeBox("Line", 180, 8, tokenPaint("muted", varMap), 4);
      line.x = 12;
      line.y = 12 + li * 20;
      c.appendChild(line);
    }
    if (vertical) {
      var vbar = makeBox(
        "Scrollbar",
        8,
        100,
        fade(tokenPaint("muted", varMap), 0.8),
        4,
      );
      vbar.x = 224;
      vbar.y = 10;
      c.appendChild(vbar);
      var vthumb = makeBox("Thumb", 8, 44, tokenPaint("border", varMap), 4);
      vthumb.x = 224;
      vthumb.y = 10;
      c.appendChild(vthumb);
    } else {
      var hbar = makeBox(
        "Scrollbar",
        220,
        8,
        fade(tokenPaint("muted", varMap), 0.8),
        4,
      );
      hbar.x = 10;
      hbar.y = 104;
      c.appendChild(hbar);
      var hthumb = makeBox("Thumb", 96, 8, tokenPaint("border", varMap), 4);
      hthumb.x = 10;
      hthumb.y = 104;
      c.appendChild(hthumb);
    }
    return c;
  }

  function buildCalendarComponent(selectedDay: number | null): ComponentNode {
    var c = makeComponent("Calendar", "VERTICAL", 12, 16, 16);
    c.resize(280, 300);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "CENTER";
    c.cornerRadius = rad(2.2);
    c.fills = tokenPaint("card", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.effects = makeShadows(shadow, 0.8);

    var header = makeFrame("Header", "HORIZONTAL", 8);
    header.resize(248, 24);
    header.primaryAxisSizingMode = "FIXED";
    header.counterAxisSizingMode = "AUTO";
    header.counterAxisAlignItems = "CENTER";
    header.appendChild(
      makeIcon("chevron-left", tokenHex("muted-foreground", "#737373"), 16),
    );
    var month = makeTokenText(
      "November 2026",
      14,
      uiMediumStyle,
      "foreground",
      varMap,
      "Month",
      uiMediumFamily,
    );
    month.layoutGrow = 1;
    month.textAlignHorizontal = "CENTER";
    header.appendChild(month);
    header.appendChild(
      makeIcon("chevron-right", tokenHex("muted-foreground", "#737373"), 16),
    );
    c.appendChild(header);

    var weekdays = makeFrame("Weekdays", "HORIZONTAL", 0);
    weekdays.fills = [];
    var dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    for (var wi = 0; wi < dayNames.length; wi++) {
      var wd = makeFrame("Weekday", "HORIZONTAL", 0);
      wd.resize(32, 20);
      wd.primaryAxisSizingMode = "FIXED";
      wd.counterAxisSizingMode = "FIXED";
      wd.primaryAxisAlignItems = "CENTER";
      wd.counterAxisAlignItems = "CENTER";
      wd.appendChild(
        makeTokenText(
          dayNames[wi],
          10,
          "Regular",
          "muted-foreground",
          varMap,
          "Label",
          sansFamily,
        ),
      );
      weekdays.appendChild(wd);
    }
    c.appendChild(weekdays);

    var day = 1;
    for (var dr = 0; dr < 5; dr++) {
      var week = makeFrame("Week", "HORIZONTAL", 0);
      week.fills = [];
      for (var dc = 0; dc < 7; dc++) {
        var cellDay = makeFrame("Day", "HORIZONTAL", 0);
        cellDay.resize(32, 32);
        cellDay.primaryAxisSizingMode = "FIXED";
        cellDay.counterAxisSizingMode = "FIXED";
        cellDay.primaryAxisAlignItems = "CENTER";
        cellDay.counterAxisAlignItems = "CENTER";
        cellDay.cornerRadius = 16;
        if (day <= 30) {
          var selected = selectedDay !== null && day === selectedDay;
          if (selected) cellDay.fills = tokenPaint("primary", varMap);
          cellDay.appendChild(
            makeTokenText(
              String(day),
              12,
              selected ? uiMediumStyle : "Regular",
              selected ? "primary-foreground" : "foreground",
              varMap,
              "Date",
              selected ? uiMediumFamily : sansFamily,
            ),
          );
          day++;
        }
        week.appendChild(cellDay);
      }
      c.appendChild(week);
    }
    return c;
  }
  return {
    buildToggleComponent,
    buildSliderComponent,
    buildScrollAreaComponent,
    buildCalendarComponent,
  };
}
