// Overview sections: cover, colors, typography, corner radius, and shadow.

import { solid, tokenPaint } from "../../lib/color";
import {
  makeFrame,
  makeSectionFrame,
  makeText,
  makeWrappedText,
} from "../../lib/nodes";
import { makeTokenText } from "../../lib/text";
import { makeShadows } from "../../lib/shadows";
import type { ImportContext } from "../types";

export function buildCoverSection(ctx: ImportContext): void {
  var tokenNames = ctx.tokenNames;
  var typography = ctx.typography;
  var radiusPx = ctx.radiusPx;
  var shadow = ctx.shadow;
  var projectName = ctx.projectName;
  var projectDescription = ctx.projectDescription;
  var root = ctx.root;
  var varMap = ctx.varMap;
  var sansFamily = ctx.sansFamily;
  var sansSemiboldFamily = ctx.sansSemiboldFamily;
  var sansSemiboldStyle = ctx.sansSemiboldStyle;
  var rad = ctx.rad;
  {
    var cover = makeFrame("Cover", "VERTICAL", 20, 48);
    cover.resize(1024, 1);
    cover.primaryAxisSizingMode = "AUTO";
    cover.counterAxisSizingMode = "FIXED";
    cover.counterAxisAlignItems = "MIN";
    cover.fills = tokenPaint("card", varMap);
    cover.strokes = tokenPaint("border", varMap);
    cover.strokeWeight = 1;
    cover.strokeAlign = "INSIDE";
    cover.cornerRadius = Math.max(radiusPx * 2.6, 12);

    var eyebrow = makeTokenText(
      "DESIGN SYSTEM",
      10,
      "Medium",
      "muted-foreground",
      varMap,
      "Eyebrow",
      sansFamily,
    );
    eyebrow.letterSpacing = { unit: "PIXELS", value: 1.6 };
    cover.appendChild(eyebrow);

    cover.appendChild(
      makeWrappedText(
        projectName,
        40,
        sansSemiboldStyle,
        "foreground",
        varMap,
        928,
        "Title",
        sansSemiboldFamily,
      ),
    );
    if (projectDescription) {
      cover.appendChild(
        makeWrappedText(
          projectDescription,
          14,
          "Regular",
          "muted-foreground",
          varMap,
          720,
          "Description",
          sansFamily,
        ),
      );
    }

    // Full palette strip — one chip per color token.
    var paletteStrip = makeFrame("Palette", "HORIZONTAL", 4);
    paletteStrip.fills = [];
    for (var pName of tokenNames) {
      var chip = figma.createRectangle();
      chip.name = pName;
      chip.resize(24, 24);
      chip.cornerRadius = 6;
      chip.fills = tokenPaint(pName, varMap);
      chip.strokes = tokenPaint("border", varMap);
      chip.strokeWeight = 1;
      chip.strokeAlign = "INSIDE";
      paletteStrip.appendChild(chip);
    }
    cover.appendChild(paletteStrip);

    var statRow = makeFrame("Summary", "HORIZONTAL", 12);
    statRow.fills = [];

    function coverStat(label: string, value: string) {
      var card = makeFrame("Stat · " + label, "VERTICAL", 4, 16, 14);
      card.resize(223, 1);
      card.primaryAxisSizingMode = "AUTO";
      card.counterAxisSizingMode = "FIXED";
      card.counterAxisAlignItems = "MIN";
      card.cornerRadius = rad(1.8);
      card.fills = tokenPaint("muted", varMap);
      card.appendChild(
        makeTokenText(
          label,
          10,
          "Medium",
          "muted-foreground",
          varMap,
          "Label",
          sansFamily,
        ),
      );
      card.appendChild(
        makeTokenText(
          value,
          16,
          sansSemiboldStyle,
          "foreground",
          varMap,
          "Value",
          sansSemiboldFamily,
        ),
      );
      return card;
    }

    var families: string[] = [];
    if (typography.sans) families.push("Sans");
    if (typography.serif) families.push("Serif");
    if (typography.mono) families.push("Mono");
    statRow.appendChild(coverStat("COLORS", tokenNames.length + " tokens"));
    statRow.appendChild(
      coverStat("TYPOGRAPHY", families.length ? families.join(" · ") : "Inter"),
    );
    statRow.appendChild(
      coverStat("RADIUS", String(Number(radiusPx.toFixed(2))) + " px"),
    );
    statRow.appendChild(
      coverStat("ELEVATION", shadow ? "4 shadow tiers" : "No shadow"),
    );
    cover.appendChild(statRow);

    root.appendChild(cover);
  }
}

export function buildColorsSection(ctx: ImportContext): void {
  var tokens = ctx.tokens;
  var tokenNames = ctx.tokenNames;
  var root = ctx.root;
  var varMap = ctx.varMap;
  // ── Section: Colors ──
  var frameColors = makeSectionFrame(
    "Colors",
    "Colors",
    "Shadcn color tokens · bound to the Design Tokens variables",
  );
  var colorGrid = makeFrame("Tokens", "VERTICAL", 12);
  var PER_ROW = 3;
  for (var i = 0; i < tokenNames.length; i += PER_ROW) {
    var row = makeFrame("Row", "HORIZONTAL", 12);
    for (var j = i; j < Math.min(i + PER_ROW, tokenNames.length); j++) {
      var name3 = tokenNames[j];
      var entry3 = tokens[name3];
      var card = makeFrame("Token · " + name3, "VERTICAL", 8);
      card.resize(180, 116);
      card.primaryAxisSizingMode = "FIXED";
      card.counterAxisSizingMode = "FIXED";

      var box = figma.createRectangle();
      box.name = "Color";
      box.resize(180, 56);
      box.cornerRadius = 10;
      box.fills = tokenPaint(name3, varMap);
      card.appendChild(box);

      var labels = makeFrame("Labels", "VERTICAL", 2);
      labels.fills = [];
      labels.appendChild(
        makeText(name3, 11, "Medium", "#1A1A1A", "Name", "Source Code Pro"),
      );
      labels.appendChild(
        makeText(
          entry3.light.toUpperCase(),
          9,
          "Regular",
          "#7A7A7A",
          "Values",
          "Source Code Pro",
        ),
      );
      card.appendChild(labels);
      row.appendChild(card);
    }
    colorGrid.appendChild(row);
  }
  frameColors.appendChild(colorGrid);
  root.appendChild(frameColors);
}

export async function buildTypographySection(
  ctx: ImportContext,
): Promise<void> {
  var root = ctx.root;
  var typeStyleMap = ctx.typeStyleMap;
  var sansFamily = ctx.sansFamily;
  var sansSemiboldFamily = ctx.sansSemiboldFamily;
  var sansSemiboldStyle = ctx.sansSemiboldStyle;
  var serifFont = ctx.serifFont;
  var monoFont = ctx.monoFont;
  // ── Typography: text styles + preview section ──
  var typeStyleMap: Record<string, string> = {};
  var frameTypo: FrameNode | null = null;
  {
    var styles = [
      {
        key: "heading",
        label: "Heading",
        family: sansSemiboldFamily,
        style: sansSemiboldStyle,
        size: 24,
        lh: 32,
      },
      {
        key: "body",
        label: "Body",
        family: sansFamily,
        style: "Regular",
        size: 14,
        lh: 20,
      },
    ];
    if (serifFont) {
      styles.push({
        key: "serif",
        label: "Serif",
        family: serifFont.family,
        style: serifFont.style,
        size: 16,
        lh: 24,
      });
    }
    if (monoFont) {
      styles.push({
        key: "mono",
        label: "Mono",
        family: monoFont.family,
        style: monoFont.style,
        size: 13,
        lh: 20,
      });
    }

    frameTypo = makeSectionFrame(
      "Typography",
      "Typography",
      "Text styles generated from the design's font families",
    );
    var typoList = makeFrame("Styles", "VERTICAL", 24);

    // Find and update existing text styles, or create new ones. This ensures
    // that when typography changes (Inter → Geist), all text using these styles
    // updates automatically instead of staying stuck on the old font.
    var localStyles = await figma.getLocalTextStylesAsync();
    for (var st of styles) {
      var existing = localStyles.find((s) => s.name === st.label);
      var ts = existing || figma.createTextStyle();
      ts.name = st.label;
      ts.fontName = { family: st.family, style: st.style };
      ts.fontSize = st.size;
      ts.lineHeight = { unit: "PIXELS", value: st.lh };
      typeStyleMap[st.key] = ts.id;

      var tRow = makeFrame("Type · " + st.label, "VERTICAL", 6);
      tRow.fills = [];
      var preview = figma.createText();
      preview.name = "Preview";
      preview.fontName = { family: st.family, style: st.style };
      preview.fontSize = st.size;
      preview.characters = "The quick brown fox jumps over the lazy dog";
      preview.fills = solid("#1A1A1A");
      try {
        await preview.setTextStyleIdAsync(ts.id);
      } catch (e) {
        /* manual font stays */
      }
      tRow.appendChild(preview);
      tRow.appendChild(
        makeText(
          st.label +
            "  ·  " +
            st.family +
            " " +
            st.style +
            "  ·  " +
            st.size +
            "/" +
            st.lh,
          11,
          "Regular",
          "#7A7A7A",
          "Meta",
          "Source Code Pro",
        ),
      );
      typoList.appendChild(tRow);
    }
    frameTypo.appendChild(typoList);
    root.appendChild(frameTypo);
  }
}

export function buildCornerSection(ctx: ImportContext): void {
  var radiusPx = ctx.radiusPx;
  var root = ctx.root;
  var varMap = ctx.varMap;
  var collection = ctx.collection;
  var lightModeId = ctx.lightModeId;
  // ── Corner: radius variable + preview tiers ──
  var frameCorner = makeSectionFrame(
    "Corner",
    "Corner",
    "Base radius of the design — rounded utilities derive from this value",
  );
  try {
    var rVar = figma.variables.createVariable("radius", collection, "FLOAT");
    rVar.setValueForMode(lightModeId, radiusPx);
  } catch (e) {
    /* continue without the variable */
  }

  var cornerRow = makeFrame("Corners", "HORIZONTAL", 24);
  cornerRow.counterAxisAlignItems = "MIN";
  var CORNER_TIERS = [
    { name: "sm", factor: 0.5 },
    { name: "md", factor: 1 },
    { name: "lg", factor: 1.5 },
    { name: "xl", factor: 2 },
  ];
  for (var tier of CORNER_TIERS) {
    var r = Math.round(radiusPx * tier.factor);
    var crGroup = makeFrame("Corner · " + tier.name, "VERTICAL", 10);
    crGroup.fills = [];
    var crBox = figma.createRectangle();
    crBox.name = "Preview";
    crBox.resize(80, 80);
    crBox.fills = tokenPaint("primary", varMap);
    crBox.cornerRadius = r;
    crGroup.appendChild(crBox);
    var crLabel = makeFrame("Label", "VERTICAL", 2);
    crLabel.fills = [];
    crLabel.appendChild(makeText(tier.name, 12, "Medium", "#1A1A1A", "Name"));
    crLabel.appendChild(
      makeText(r + "px", 11, "Regular", "#7A7A7A", "Value", "Source Code Pro"),
    );
    crGroup.appendChild(crLabel);
    cornerRow.appendChild(crGroup);
  }
  frameCorner.appendChild(cornerRow);
  root.appendChild(frameCorner);
}

export function buildShadowSection(ctx: ImportContext): void {
  var shadow = ctx.shadow;
  var root = ctx.root;
  // ── Shadow: effect styles for the Tailwind tiers + previews ──
  if (shadow) {
    var SHADOW_TIERS = [
      { name: "sm", factor: 0.5 },
      { name: "md", factor: 1 },
      { name: "lg", factor: 1.5 },
      { name: "xl", factor: 2 },
    ];

    for (var tier2 of SHADOW_TIERS) {
      try {
        var es = figma.createEffectStyle();
        es.name = "Shadow/" + tier2.name;
        es.effects = makeShadows(shadow, tier2.factor);
      } catch (e) {
        /* continue */
      }
    }

    var frameShadow = makeSectionFrame(
      "Shadow",
      "Shadow",
      "Elevation tiers derived from the design's shadow config",
    );
    var shadowRow = makeFrame("Shadows", "HORIZONTAL", 32);
    for (var tier3 of SHADOW_TIERS) {
      var shGroup = makeFrame("Shadow · " + tier3.name, "VERTICAL", 12);
      var shBox = figma.createRectangle();
      shBox.name = "Preview";
      shBox.resize(80, 80);
      shBox.cornerRadius = 12;
      shBox.fills = solid("#FFFFFF");
      shBox.effects = makeShadows(shadow, tier3.factor);
      shGroup.appendChild(shBox);
      var shLabel = makeFrame("Label", "VERTICAL", 2);
      shLabel.fills = [];
      shLabel.appendChild(
        makeText(tier3.name, 12, "Medium", "#1A1A1A", "Name"),
      );
      shLabel.appendChild(
        makeText(
          "x" + tier3.factor,
          11,
          "Regular",
          "#7A7A7A",
          "Value",
          "Source Code Pro",
        ),
      );
      shGroup.appendChild(shLabel);
      shadowRow.appendChild(shGroup);
    }
    frameShadow.appendChild(shadowRow);
    root.appendChild(frameShadow);
  }
}
