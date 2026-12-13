// Component builders, grouped by documentation section.

import { tokenPaint, fade, solid, tokenHex } from "../../lib/color";
import { makeComponent } from "../../lib/components";
import { makeIcon } from "../../lib/icons";
import { makeFrame } from "../../lib/nodes";
import { makeBox, makeCircle } from "../../lib/shapes";

import { makeTokenText } from "../../lib/text";
import type { UiKit } from "../ui-kit";

export function createFormComponents(kit: UiKit) {
  var varMap = kit.varMap;
  var rad = kit.rad;
  var sansFamily = kit.sansFamily;
  var uiMediumFamily = kit.uiMediumFamily;
  var uiMediumStyle = kit.uiMediumStyle;
  // Forms
  function buildInputComponent(state: string): ComponentNode {
    var c = makeComponent("Input", "VERTICAL", 6);
    c.resize(240, 1);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";

    var label = makeTokenText(
      "Email",
      13,
      uiMediumStyle,
      state === "Disabled" ? "muted-foreground" : "foreground",
      varMap,
      "Label",
      uiMediumFamily,
    );
    label.textAutoResize = "HEIGHT";
    label.resize(240, 18);
    c.appendChild(label);

    var field = makeFrame("Field", "HORIZONTAL", 0, 12);
    field.resize(240, 36);
    field.primaryAxisSizingMode = "FIXED";
    field.counterAxisSizingMode = "FIXED";
    field.primaryAxisAlignItems = "MIN";
    field.counterAxisAlignItems = "CENTER";
    field.cornerRadius = rad(2.2);
    field.fills = fade(tokenPaint("input", varMap, "#E5E5E5"), 0.5);
    if (state === "Focus") {
      field.strokes = tokenPaint("ring", varMap, "#A3A3A3");
      field.strokeWeight = 2;
      field.strokeAlign = "INSIDE";
    } else if (state === "Invalid") {
      field.strokes = tokenPaint("destructive", varMap, "#DC2626");
      field.strokeWeight = 1;
      field.strokeAlign = "INSIDE";
    } else if (state === "Disabled") {
      field.opacity = 0.5;
    }
    var inputToken =
      state === "Default" || state === "Disabled"
        ? "muted-foreground"
        : "foreground";
    var inputText =
      state === "Default" || state === "Disabled"
        ? "Placeholder"
        : "Input value";
    field.appendChild(
      makeTokenText(
        inputText,
        14,
        "Regular",
        inputToken,
        varMap,
        "Value",
        sansFamily,
      ),
    );
    c.appendChild(field);

    var helper = makeTokenText(
      "We'll never share your email.",
      12,
      "Regular",
      state === "Invalid" ? "destructive" : "muted-foreground",
      varMap,
      "Helper",
      sansFamily,
    );
    helper.textAutoResize = "HEIGHT";
    helper.resize(240, 16);
    c.appendChild(helper);
    return c;
  }

  function buildTextareaComponent(state: string): ComponentNode {
    var c = makeComponent("Textarea", "VERTICAL", 6);
    c.resize(260, 1);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";

    var label = makeTokenText(
      "Message",
      13,
      uiMediumStyle,
      state === "Disabled" ? "muted-foreground" : "foreground",
      varMap,
      "Label",
      uiMediumFamily,
    );
    label.textAutoResize = "HEIGHT";
    label.resize(260, 18);
    c.appendChild(label);

    var field = makeFrame("Field", "VERTICAL", 0, 12);
    field.resize(260, 96);
    field.primaryAxisSizingMode = "FIXED";
    field.counterAxisSizingMode = "FIXED";
    field.primaryAxisAlignItems = "MIN";
    field.counterAxisAlignItems = "MIN";
    field.cornerRadius = rad(1.8);
    field.fills = fade(tokenPaint("input", varMap, "#E5E5E5"), 0.5);
    if (state === "Focus") {
      field.strokes = tokenPaint("ring", varMap, "#A3A3A3");
      field.strokeWeight = 2;
      field.strokeAlign = "INSIDE";
    } else if (state === "Invalid") {
      field.strokes = tokenPaint("destructive", varMap, "#DC2626");
      field.strokeWeight = 1;
      field.strokeAlign = "INSIDE";
    } else if (state === "Disabled") {
      field.opacity = 0.5;
    }
    var taToken =
      state === "Default" || state === "Disabled"
        ? "muted-foreground"
        : "foreground";
    var taText =
      state === "Default" || state === "Disabled"
        ? "Write something..."
        : "Textarea value";
    var ta = makeTokenText(
      taText,
      14,
      "Regular",
      taToken,
      varMap,
      "Value",
      sansFamily,
    );
    ta.textAutoResize = "HEIGHT";
    ta.resize(236, 24);
    field.appendChild(ta);
    c.appendChild(field);

    var helper = makeTokenText(
      "You can write up to 500 characters.",
      12,
      "Regular",
      state === "Invalid" ? "destructive" : "muted-foreground",
      varMap,
      "Helper",
      sansFamily,
    );
    helper.textAutoResize = "HEIGHT";
    helper.resize(260, 16);
    c.appendChild(helper);
    return c;
  }

  function buildLabelComponent(state: string): ComponentNode {
    var c = makeComponent("Label", "HORIZONTAL", 0);
    c.fills = [];
    c.appendChild(
      makeTokenText(
        "Label",
        14,
        uiMediumStyle,
        state === "Disabled" ? "muted-foreground" : "foreground",
        varMap,
        "Label",
        uiMediumFamily,
      ),
    );
    if (state === "Disabled") c.opacity = 0.5;
    return c;
  }

  function buildCheckboxComponent(state: string): ComponentNode {
    var c = makeComponent("Checkbox", "HORIZONTAL", 0);
    c.resize(16, 16);
    c.primaryAxisSizingMode = "FIXED";
    c.counterAxisSizingMode = "FIXED";
    c.primaryAxisAlignItems = "CENTER";
    c.counterAxisAlignItems = "CENTER";
    c.cornerRadius = 5;
    var checked = state === "Checked" || state === "Indeterminate";
    c.fills = checked
      ? tokenPaint("primary", varMap)
      : fade(tokenPaint("input", varMap, "#E5E5E5"), 0.9);
    if (state === "Checked") {
      c.appendChild(
        makeIcon("check", tokenHex("primary-foreground", "#FFFFFF"), 14),
      );
    } else if (state === "Indeterminate") {
      c.appendChild(
        makeIcon("minus", tokenHex("primary-foreground", "#FFFFFF"), 14),
      );
    }
    if (state === "Disabled") c.opacity = 0.5;
    return c;
  }

  function buildRadioComponent(state: string): ComponentNode {
    var c = makeComponent("Radio Group", "HORIZONTAL", 10);
    c.fills = [];
    c.counterAxisAlignItems = "CENTER";
    var selected = state === "Selected";
    var control = makeFrame("Control", "NONE");
    control.resize(16, 16);
    control.clipsContent = false;
    var circle = makeCircle(
      "Circle",
      16,
      selected
        ? tokenPaint("primary", varMap)
        : fade(tokenPaint("input", varMap, "#E5E5E5"), 0.9),
    );
    circle.x = 0;
    circle.y = 0;
    control.appendChild(circle);
    if (selected) {
      var dot = makeCircle(
        "Indicator",
        8,
        solid(tokenHex("primary-foreground", "#FFFFFF")),
      );
      dot.x = 4;
      dot.y = 4;
      control.appendChild(dot);
    }
    c.appendChild(control);
    c.appendChild(
      makeTokenText(
        "Option",
        14,
        "Regular",
        "foreground",
        varMap,
        "Label",
        sansFamily,
      ),
    );
    if (state === "Disabled") c.opacity = 0.5;
    return c;
  }

  function buildSwitchComponent(state: string): ComponentNode {
    var on = state === "On";
    var c = makeComponent("Switch", "HORIZONTAL", 0, 2, 0);
    c.resize(44, 20);
    c.primaryAxisSizingMode = "FIXED";
    c.counterAxisSizingMode = "FIXED";
    c.primaryAxisAlignItems = on ? "MAX" : "MIN";
    c.counterAxisAlignItems = "CENTER";
    c.cornerRadius = 999;
    c.fills = on
      ? tokenPaint("primary", varMap)
      : fade(tokenPaint("input", varMap, "#E5E5E5"), 0.9);
    if (state === "Disabled") c.opacity = 0.5;
    c.appendChild(
      makeBox("Thumb", 24, 16, solid(tokenHex("background", "#FFFFFF")), 999),
    );
    return c;
  }

  function buildSelectComponent(state: string): ComponentNode {
    var c = makeComponent("Select", "VERTICAL", 6);
    c.resize(220, 1);
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "FIXED";
    c.counterAxisAlignItems = "MIN";

    var label = makeTokenText(
      "Country",
      13,
      uiMediumStyle,
      state === "Disabled" ? "muted-foreground" : "foreground",
      varMap,
      "Label",
      uiMediumFamily,
    );
    label.textAutoResize = "HEIGHT";
    label.resize(220, 18);
    c.appendChild(label);

    var field = makeFrame("Field", "HORIZONTAL", 8, 12);
    field.resize(220, 36);
    field.primaryAxisSizingMode = "FIXED";
    field.counterAxisSizingMode = "FIXED";
    field.primaryAxisAlignItems = "MIN";
    field.counterAxisAlignItems = "CENTER";
    field.cornerRadius = rad(2.2);
    field.fills = fade(tokenPaint("input", varMap, "#E5E5E5"), 0.5);
    if (state === "Focus") {
      field.strokes = tokenPaint("ring", varMap, "#A3A3A3");
      field.strokeWeight = 2;
      field.strokeAlign = "INSIDE";
    } else if (state === "Invalid") {
      field.strokes = tokenPaint("destructive", varMap, "#DC2626");
      field.strokeWeight = 1;
      field.strokeAlign = "INSIDE";
    } else if (state === "Disabled") {
      field.opacity = 0.5;
    }
    var value = makeTokenText(
      "Select an option",
      14,
      "Regular",
      "muted-foreground",
      varMap,
      "Value",
      sansFamily,
    );
    value.layoutGrow = 1;
    field.appendChild(value);
    field.appendChild(
      makeIcon("chevron-down", tokenHex("muted-foreground", "#737373"), 16),
    );
    c.appendChild(field);

    var helper = makeTokenText(
      "Select the country for shipping.",
      12,
      "Regular",
      state === "Invalid" ? "destructive" : "muted-foreground",
      varMap,
      "Helper",
      sansFamily,
    );
    helper.textAutoResize = "HEIGHT";
    helper.resize(220, 16);
    c.appendChild(helper);
    return c;
  }
  return {
    buildInputComponent,
    buildTextareaComponent,
    buildLabelComponent,
    buildCheckboxComponent,
    buildRadioComponent,
    buildSwitchComponent,
    buildSelectComponent,
  };
}
