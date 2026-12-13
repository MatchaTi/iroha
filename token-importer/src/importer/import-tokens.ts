// Orchestrates a token import: variables, library sections, and docs.

import {
  currentLightHex,
  flushFadedFills,
  hexToRgb,
  parseColor,
  solid,
} from "../lib/color";
import { makeFrame } from "../lib/nodes";
import { loadFigmaFont } from "../lib/text";
import { buildBadgeSection } from "./components/badge";
import { buildButtonSection } from "./components/button";
import { buildAccordionSection } from "./components/accordion";
import { buildAlertSection } from "./components/alert";
import { buildAlertDialogSection } from "./components/alert-dialog";
import { createAccordionDocsPage } from "./docs/accordion-docs";
import { createAlertDocsPage } from "./docs/alert-docs";
import { createAlertDialogDocsPage } from "./docs/alert-dialog-docs";
import { createButtonDocsPage } from "./docs/button-docs";
import { createButtonGroupDocsPage } from "./docs/button-group-docs";
import { createSnapshotGallery } from "./docs/snapshot-gallery";
import { buildDisplaySection } from "./sections/display";
import { buildFormsSection } from "./sections/forms";
import { buildInteractiveSection } from "./sections/interactive";
import { buildNavigationSection } from "./sections/navigation";
import { buildOverlaysSection } from "./sections/overlays";
import {
  buildTailwindColorsSection,
  buildTailwindSpacingSection,
} from "./sections/tailwind";
import {
  buildColorsSection,
  buildCornerSection,
  buildCoverSection,
  buildShadowSection,
  buildTypographySection,
} from "./sections/tokens";
import type { ImportContext, TokenBundle, TypographyConfig } from "./types";
import { createUiKit } from "./ui-kit";

export async function importTokens(t: TokenBundle): Promise<void> {
  var tokens = t.tokens || {};
  var tokenNames = Object.keys(tokens);
  if (!tokenNames.length) {
    throw new Error("No tokens found in the manifest.");
  }

  var typography: TypographyConfig = (t.typography as TypographyConfig) || {
    sans: null,
    serif: null,
    mono: null,
  };
  var radiusRem = typeof t.radius === "number" ? t.radius : 0.625;
  var radiusPx = Math.max(0, radiusRem * 16);
  var shadow = t.shadow || null;

  // The web export sends tokens only. Any legacy docs snapshot is ignored:
  // the Button page is generated from the native component set below.
  var docs: any[] = t.docs && Array.isArray(t.docs.pages) ? t.docs.pages : [];
  var hasDocs = false;

  // Fonts: labels/meta use Inter + Source Code Pro; previews use the design families.
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  await figma.loadFontAsync({ family: "Inter", style: "Medium" });
  await figma.loadFontAsync({ family: "Inter", style: "Bold" });
  try {
    await figma.loadFontAsync({ family: "Source Code Pro", style: "Regular" });
  } catch (e) {
    /* Source Code Pro is optional */
  }
  try {
    await figma.loadFontAsync({ family: "Source Code Pro", style: "Medium" });
  } catch (e) {
    /* Source Code Pro is optional */
  }

  var sansFont = await loadFigmaFont(typography.sans || "Inter", "Regular");
  var sansFamily = sansFont ? sansFont.family : "Inter";
  var sansLoaded = await loadFigmaFont(typography.sans || "Inter", "SemiBold");
  var sansSemiboldFamily = sansLoaded ? sansLoaded.family : sansFamily;
  var sansSemiboldStyle = sansLoaded ? sansLoaded.style : "Regular";
  var sansMediumFont = await loadFigmaFont(
    typography.sans || "Inter",
    "Medium",
  );
  var sansMediumFamily = sansMediumFont ? sansMediumFont.family : sansFamily;
  var sansMediumStyle = sansMediumFont ? sansMediumFont.style : "Regular";
  var serifFont = typography.serif
    ? await loadFigmaFont(typography.serif, "Regular")
    : null;
  var monoFont = typography.mono
    ? await loadFigmaFont(typography.mono, "Regular")
    : null;

  var projectName =
    (t.name || "Iroha Design System").trim() || "Iroha Design System";
  var projectDescription = (t.description || "").trim();

  // Root frame: stack every section so nothing overlaps on the canvas.
  var root = makeFrame(projectName + " · Documentation", "VERTICAL", 48);
  root.paddingLeft =
    root.paddingRight =
    root.paddingTop =
    root.paddingBottom =
      48;
  root.fills = solid("#F8FAFC");
  root.cornerRadius = 32;
  root.x = 0;
  root.y = 0;
  figma.currentPage.appendChild(root);

  // Variables: one collection, single mode (Light).
  var varMap: Record<string, Variable> = {};
  var collection = figma.variables.createVariableCollection("Design Tokens");
  var lightModeId = collection.modes[0].modeId;
  collection.renameMode(lightModeId, "Light");

  for (var name of tokenNames) {
    var entry = tokens[name];
    var v = figma.variables.createVariable(name, collection, "COLOR");
    v.setValueForMode(lightModeId, parseColor(entry.light));
    varMap[name] = v;
    currentLightHex[name] = entry.light;
  }

  // Paint styles: one per token, bound to its variable.
  for (var name2 of tokenNames) {
    try {
      var ps = figma.createPaintStyle();
      ps.name = name2;
      var base = hexToRgb(currentLightHex[name2]);
      ps.paints = [
        figma.variables.setBoundVariableForPaint(
          { type: "SOLID", color: base },
          "color",
          varMap[name2],
        ),
      ] as Paint[];
    } catch (e) {
      /* keep going without this style */
    }
  }

  var uiMediumFamily = sansFamily === "Inter" ? "Inter" : sansSemiboldFamily;
  var uiMediumStyle = sansFamily === "Inter" ? "Medium" : sansSemiboldStyle;

  var ctx: ImportContext = {
    tokens: tokens,
    tokenNames: tokenNames,
    typography: typography,
    radiusPx: radiusPx,
    shadow: shadow,
    projectName: projectName,
    projectDescription: projectDescription,
    root: root,
    varMap: varMap,
    collection: collection,
    lightModeId: lightModeId,
    typeStyleMap: {},
    sansFamily: sansFamily,
    sansSemiboldFamily: sansSemiboldFamily,
    sansSemiboldStyle: sansSemiboldStyle,
    sansMediumFamily: sansMediumFamily,
    sansMediumStyle: sansMediumStyle,
    serifFont: serifFont,
    monoFont: monoFont,
    uiMediumFamily: uiMediumFamily,
    uiMediumStyle: uiMediumStyle,
    btnComps: [],
    btnCompMap: {},
    accComps: [],
    accCompMap: {},
    altComps: [],
    altCompMap: {},
    adlgComps: [],
    adlgCompMap: {},
    docs: docs,
    rad: function (factor: number) {
      return Math.max(0, Math.round(radiusPx * factor));
    },
  };

  buildCoverSection(ctx);
  buildColorsSection(ctx);
  await buildTypographySection(ctx);
  buildCornerSection(ctx);
  buildShadowSection(ctx);
  buildTailwindColorsSection(ctx);
  buildTailwindSpacingSection(ctx);

  var accordionLibrary = buildAccordionSection(ctx);
  ctx.accComps = accordionLibrary.comps;
  ctx.accCompMap = accordionLibrary.map;
  var buttonLibrary = buildButtonSection(ctx);
  ctx.btnComps = buttonLibrary.comps;
  ctx.btnCompMap = buttonLibrary.map;
  var alertLibrary = buildAlertSection(ctx);
  ctx.altComps = alertLibrary.comps;
  ctx.altCompMap = alertLibrary.map;
  // Keep the library alphabetical: place Alert before Button.
  var rootKids = ctx.root.children;
  var buttonSectionIndex = -1;
  for (var rki = 0; rki < rootKids.length; rki++) {
    if (rootKids[rki].name === "Button") buttonSectionIndex = rki;
  }
  if (buttonSectionIndex >= 0) {
    var alertSection = rootKids[rootKids.length - 1] as FrameNode;
    ctx.root.insertChild(buttonSectionIndex, alertSection);
  }
  var alertDialogLibrary = buildAlertDialogSection(ctx);
  ctx.adlgComps = alertDialogLibrary.comps;
  ctx.adlgCompMap = alertDialogLibrary.map;
  // Keep the library alphabetical: Alert Dialog sits after Alert.
  var rootKids2 = ctx.root.children;
  var alertSectionIndex = -1;
  for (var rki2 = 0; rki2 < rootKids2.length; rki2++) {
    if (rootKids2[rki2].name === "Alert") alertSectionIndex = rki2;
  }
  if (alertSectionIndex >= 0) {
    var alertDialogSection = rootKids2[rootKids2.length - 1] as FrameNode;
    ctx.root.insertChild(alertSectionIndex + 1, alertDialogSection);
  }
  buildBadgeSection(ctx);

  buildFormsSection(ctx);
  buildDisplaySection(ctx);
  buildNavigationSection(ctx);
  buildOverlaysSection(ctx);
  buildInteractiveSection(ctx);

  // Resolve translucent component fills before the docs page clones them into
  // instances, otherwise the instances snapshot the un-faded fill.
  await flushFadedFills();

  var docsGallery: FrameNode | null = null;
  var buttonDocs: FrameNode | null = null;
  if (hasDocs) {
    docsGallery = await createSnapshotGallery(ctx);
  } else {
    // Token-only bundles: generate the component documentation from the native
    // component library instead of a DOM snapshot.
    var docsKit = createUiKit(ctx);

    var accordionDocs = createAccordionDocsPage(docsKit);
    figma.currentPage.appendChild(accordionDocs);
    accordionDocs.x = 0;
    accordionDocs.y = 0;

    var alertDocs = createAlertDocsPage(docsKit);
    figma.currentPage.appendChild(alertDocs);
    alertDocs.x = accordionDocs.width + 160;
    alertDocs.y = 0;

    var alertDialogDocs = createAlertDialogDocsPage(docsKit);
    figma.currentPage.appendChild(alertDialogDocs);
    alertDialogDocs.x = alertDocs.x + alertDocs.width + 160;
    alertDialogDocs.y = 0;

    buttonDocs = createButtonDocsPage(docsKit);
    figma.currentPage.appendChild(buttonDocs);
    buttonDocs.x = alertDialogDocs.x + alertDialogDocs.width + 160;
    buttonDocs.y = 0;

    var buttonGroupDocs = createButtonGroupDocsPage(docsKit);
    figma.currentPage.appendChild(buttonGroupDocs);
    buttonGroupDocs.x = buttonDocs.x + buttonDocs.width + 160;
    buttonGroupDocs.y = 0;

    root.name = projectName + " · Library";
    root.x = buttonGroupDocs.x + buttonGroupDocs.width + 160;
    root.y = 0;
  }

  // Re-apply translucent token fills after their variable bindings resolve.
  await flushFadedFills();

  // Canvas: paint the page background with the design's background token.
  try {
    figma.currentPage.backgrounds = [
      {
        type: "SOLID",
        color: hexToRgb(
          tokens.background ? tokens.background.light : "#FFFFFF",
        ),
      },
    ];
  } catch (e) {
    /* keep default background */
  }

  if (docsGallery) {
    figma.viewport.scrollAndZoomIntoView([docsGallery]);
  } else if (buttonDocs) {
    figma.viewport.scrollAndZoomIntoView([buttonDocs]);
  }
}
