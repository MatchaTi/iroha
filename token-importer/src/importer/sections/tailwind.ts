// Tailwind primitive variables: the full color palette and spacing scale.

import {
  TAILWIND_COLORS,
  TAILWIND_SHADES,
  TAILWIND_SPACING,
  tailwindVariableName,
} from "../../constants";
import { hexToRgb, parseColor, tokenPaint } from "../../lib/color";
import { makeFrame, makeSectionFrame, makeText } from "../../lib/nodes";
import { makeBox } from "../../lib/shapes";
import type { ImportContext } from "../types";

export function buildTailwindColorsSection(ctx: ImportContext): void {
  var root = ctx.root;
  var varMap = ctx.varMap;
  // ── Tailwind primitives: color palette + spacing scale ──
  var twColorCollection =
    figma.variables.createVariableCollection("Tailwind Colors");
  var twColorModeId = twColorCollection.modes[0].modeId;
  twColorCollection.renameMode(twColorModeId, "Light");
  var twColorVars: Record<string, Variable> = {};
  for (var twFamily of TAILWIND_COLORS) {
    for (
      var twShadeIndex = 0;
      twShadeIndex < TAILWIND_SHADES.length;
      twShadeIndex++
    ) {
      var twShadeName = twFamily.name + "/" + TAILWIND_SHADES[twShadeIndex];
      var twVariableName = tailwindVariableName(
        twFamily.name + "-" + TAILWIND_SHADES[twShadeIndex],
      );
      var twShadeVar = figma.variables.createVariable(
        twVariableName,
        twColorCollection,
        "COLOR",
      );
      twShadeVar.setValueForMode(
        twColorModeId,
        parseColor(twFamily.shades[twShadeIndex]),
      );
      var twShadeStyle = figma.createPaintStyle();
      twShadeStyle.name = "Tailwind/" + twShadeName;
      twShadeStyle.paints = [
        figma.variables.setBoundVariableForPaint(
          { type: "SOLID", color: hexToRgb(twFamily.shades[twShadeIndex]) },
          "color",
          twShadeVar,
        ),
      ] as Paint[];
      twColorVars[twShadeName] = twShadeVar;
    }
  }
  var twWhiteVar = figma.variables.createVariable(
    "white",
    twColorCollection,
    "COLOR",
  );
  twWhiteVar.setValueForMode(twColorModeId, parseColor("#FFFFFF"));
  var twWhiteStyle = figma.createPaintStyle();
  twWhiteStyle.name = "Tailwind/white";
  twWhiteStyle.paints = [
    figma.variables.setBoundVariableForPaint(
      { type: "SOLID", color: hexToRgb("#FFFFFF") },
      "color",
      twWhiteVar,
    ),
  ] as Paint[];
  var twBlackVar = figma.variables.createVariable(
    "black",
    twColorCollection,
    "COLOR",
  );
  twBlackVar.setValueForMode(twColorModeId, parseColor("#000000"));
  var twBlackStyle = figma.createPaintStyle();
  twBlackStyle.name = "Tailwind/black";
  twBlackStyle.paints = [
    figma.variables.setBoundVariableForPaint(
      { type: "SOLID", color: hexToRgb("#000000") },
      "color",
      twBlackVar,
    ),
  ] as Paint[];

  var frameTailwind = makeSectionFrame(
    "Tailwind Colors",
    "Tailwind Colors",
    "Tailwind v4 primitive palette · " +
      TAILWIND_COLORS.length +
      " families × " +
      TAILWIND_SHADES.length +
      " shades · bound to the Tailwind Colors variables",
  );
  var twFamilies = makeFrame("Palette", "VERTICAL", 16);
  twFamilies.fills = [];

  function addTailwindSwatch(
    rowNode: FrameNode,
    name: string,
    hex: string,
    variable: Variable,
  ) {
    var swatch = makeFrame(name, "VERTICAL", 4);
    swatch.fills = [];
    swatch.resize(60, 1);
    swatch.primaryAxisSizingMode = "AUTO";
    swatch.counterAxisSizingMode = "FIXED";
    swatch.counterAxisAlignItems = "MIN";

    var chip = figma.createRectangle();
    chip.name = name + " · " + hex.toUpperCase();
    chip.resize(60, 40);
    chip.cornerRadius = 6;
    chip.fills = [
      figma.variables.setBoundVariableForPaint(
        { type: "SOLID", color: hexToRgb(hex) },
        "color",
        variable,
      ),
    ] as Paint[];
    chip.strokes = tokenPaint("border", varMap);
    chip.strokeWeight = 1;
    chip.strokeAlign = "INSIDE";
    swatch.appendChild(chip);

    var labels = makeFrame("Label", "VERTICAL", 0);
    labels.fills = [];
    labels.appendChild(
      makeText(
        name.split("/")[1] || name,
        9,
        "Medium",
        "#1A1A1A",
        "Shade",
        "Source Code Pro",
      ),
    );
    labels.appendChild(
      makeText(
        hex.toUpperCase(),
        8,
        "Regular",
        "#7A7A7A",
        "Hex",
        "Source Code Pro",
      ),
    );
    swatch.appendChild(labels);
    rowNode.appendChild(swatch);
  }

  for (var twFam of TAILWIND_COLORS) {
    var twFamilyBlock = makeFrame(twFam.name, "VERTICAL", 6);
    twFamilyBlock.fills = [];
    twFamilyBlock.appendChild(
      makeText(
        twFam.name,
        12,
        "Medium",
        "#1A1A1A",
        "Family",
        "Source Code Pro",
      ),
    );
    var twShadeRow = makeFrame("Shades", "HORIZONTAL", 6);
    twShadeRow.fills = [];
    for (var twSi = 0; twSi < TAILWIND_SHADES.length; twSi++) {
      var twKey = twFam.name + "/" + TAILWIND_SHADES[twSi];
      addTailwindSwatch(
        twShadeRow,
        twKey,
        twFam.shades[twSi],
        twColorVars[twKey],
      );
    }
    twFamilyBlock.appendChild(twShadeRow);
    twFamilies.appendChild(twFamilyBlock);
  }

  var twBaseBlock = makeFrame("base", "VERTICAL", 6);
  twBaseBlock.fills = [];
  twBaseBlock.appendChild(
    makeText("base", 12, "Medium", "#1A1A1A", "Family", "Source Code Pro"),
  );
  var twBaseRow = makeFrame("Shades", "HORIZONTAL", 6);
  twBaseRow.fills = [];
  addTailwindSwatch(twBaseRow, "white", "#FFFFFF", twWhiteVar);
  addTailwindSwatch(twBaseRow, "black", "#000000", twBlackVar);
  twBaseBlock.appendChild(twBaseRow);
  twFamilies.appendChild(twBaseBlock);

  frameTailwind.appendChild(twFamilies);
  root.appendChild(frameTailwind);
}

export function buildTailwindSpacingSection(ctx: ImportContext): void {
  var root = ctx.root;
  var varMap = ctx.varMap;
  // ── Tailwind spacing scale ──
  var twSpacingCollection =
    figma.variables.createVariableCollection("Tailwind Spacing");
  var twSpacingModeId = twSpacingCollection.modes[0].modeId;
  twSpacingCollection.renameMode(twSpacingModeId, "Light");
  var twSpacingVars: Record<string, Variable> = {};
  for (var twSpace of TAILWIND_SPACING) {
    var twVariableName = tailwindVariableName("spacing-" + twSpace.name);
    var twSpaceVar = figma.variables.createVariable(
      twVariableName,
      twSpacingCollection,
      "FLOAT",
    );
    twSpaceVar.setValueForMode(twSpacingModeId, twSpace.px);
    try {
      twSpaceVar.scopes = ["WIDTH_HEIGHT", "GAP"];
    } catch (e) {
      /* keep default scopes */
    }
    twSpacingVars[twSpace.name] = twSpaceVar;
  }

  var frameSpacing = makeSectionFrame(
    "Tailwind Spacing",
    "Spacing",
    "Tailwind spacing scale · 4px base · bound to the Tailwind Spacing variables",
  );
  var twSpaceList = makeFrame("Scale", "VERTICAL", 8);
  twSpaceList.fills = [];
  for (var twStep of TAILWIND_SPACING) {
    var twStepRow = makeFrame("spacing/" + twStep.name, "HORIZONTAL", 12);
    twStepRow.fills = [];
    twStepRow.counterAxisAlignItems = "CENTER";

    var twStepKey = makeText(
      twStep.name,
      10,
      "Medium",
      "#1A1A1A",
      "Name",
      "Source Code Pro",
    );
    twStepKey.textAutoResize = "HEIGHT";
    twStepKey.resize(56, 14);
    twStepRow.appendChild(twStepKey);

    var twStepBar = makeBox(
      "Bar",
      Math.max(twStep.px, 1),
      12,
      tokenPaint("primary", varMap),
      3,
    );
    try {
      twStepBar.setBoundVariable("width", twSpacingVars[twStep.name]);
    } catch (e) {
      /* keep fixed preview */
    }
    twStepRow.appendChild(twStepBar);

    var twStepValue = makeText(
      twStep.px + " px",
      10,
      "Regular",
      "#7A7A7A",
      "Value",
      "Source Code Pro",
    );
    twStepValue.textAutoResize = "HEIGHT";
    twStepValue.resize(64, 14);
    twStepRow.appendChild(twStepValue);

    twSpaceList.appendChild(twStepRow);
  }
  frameSpacing.appendChild(twSpaceList);
  root.appendChild(frameSpacing);
}
