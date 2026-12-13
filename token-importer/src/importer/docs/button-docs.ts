// Button documentation generated from the native Button component set.

import { setFadedFills, tokenPaint } from "../../lib/color";
import { makeFrame, makeWrappedText } from "../../lib/nodes";
import { makeShadows } from "../../lib/shadows";
import { makeTokenText } from "../../lib/text";
import { createButtonElements } from "./button-elements";
import {
  applyDocLineHeights,
  createDocPage,
  docGroup,
  docGrid,
  docRow,
  docSection,
  docSeparator,
  docSpecRow,
  docTile,
  stretchX,
} from "./scaffold";
import type { UiKit } from "../ui-kit";

export function createButtonDocsPage(kit: UiKit): FrameNode {
  var varMap = kit.varMap;
  var sansFamily = kit.sansFamily;
  var sansMediumFamily = kit.sansMediumFamily;
  var sansMediumStyle = kit.sansMediumStyle;
  var shadow = kit.shadow;
  var btns = createButtonElements(kit);

  function docExampleCard(): FrameNode {
    var card = makeFrame("Example", "HORIZONTAL", 0, 48, 48);
    stretchX(card);
    card.primaryAxisAlignItems = "CENTER";
    card.counterAxisAlignItems = "CENTER";
    card.cornerRadius = 32;
    card.fills = tokenPaint("secondary", varMap);
    card.clipsContent = true;

    var phone = makeFrame("Phone", "VERTICAL", 0);
    phone.resize(384, 1);
    phone.primaryAxisSizingMode = "AUTO";
    phone.counterAxisSizingMode = "FIXED";
    phone.paddingLeft = phone.paddingRight = 16;
    phone.paddingTop = phone.paddingBottom = 16;
    phone.cornerRadius = 32;
    phone.fills = tokenPaint("background", varMap);
    phone.effects = makeShadows(shadow, 3);
    card.appendChild(phone);

    var status = makeFrame("Status", "HORIZONTAL", 0);
    stretchX(status);
    status.primaryAxisAlignItems = "SPACE_BETWEEN";
    status.paddingLeft = status.paddingRight = 8;
    status.paddingBottom = 12;
    status.fills = [];
    status.appendChild(
      makeTokenText(
        "9:41",
        12,
        "Regular",
        "foreground",
        varMap,
        "Time",
        sansFamily,
      ),
    );
    status.appendChild(
      makeTokenText(
        "•••",
        12,
        "Regular",
        "foreground",
        varMap,
        "Menu",
        sansFamily,
      ),
    );
    phone.appendChild(status);

    var inner = makeFrame("Content", "VERTICAL", 24, 20);
    stretchX(inner);
    inner.counterAxisAlignItems = "CENTER";
    inner.cornerRadius = 24;
    setFadedFills(inner, tokenPaint("muted", varMap), 0.4);
    phone.appendChild(inner);

    var intro = makeFrame("Intro", "VERTICAL", 8);
    stretchX(intro);
    intro.counterAxisAlignItems = "CENTER";
    intro.fills = [];
    intro.appendChild(
      makeTokenText(
        "Title",
        24,
        sansMediumStyle,
        "foreground",
        varMap,
        "Title",
        sansMediumFamily,
      ),
    );
    intro.appendChild(
      makeWrappedText(
        "A short description of what happens next.",
        14,
        "Regular",
        "foreground",
        varMap,
        270,
        "Description",
        sansFamily,
      ),
    );
    inner.appendChild(intro);

    var glyph = makeFrame("Icon", "HORIZONTAL", 0);
    glyph.resize(80, 80);
    glyph.primaryAxisSizingMode = "FIXED";
    glyph.counterAxisSizingMode = "FIXED";
    glyph.primaryAxisAlignItems = "CENTER";
    glyph.counterAxisAlignItems = "CENTER";
    glyph.cornerRadius = 16;
    glyph.fills = tokenPaint("background", varMap);
    glyph.appendChild(
      makeTokenText(
        "✦",
        24,
        "Regular",
        "foreground",
        varMap,
        "Glyph",
        sansFamily,
      ),
    );
    inner.appendChild(glyph);

    var ready = makeFrame("Ready", "VERTICAL", 4);
    stretchX(ready);
    ready.counterAxisAlignItems = "CENTER";
    ready.fills = [];
    ready.appendChild(
      makeTokenText(
        "You're ready to go",
        16,
        sansMediumStyle,
        "foreground",
        varMap,
        "Ready Title",
        sansMediumFamily,
      ),
    );
    ready.appendChild(
      makeTokenText(
        "Tap the button below to continue.",
        12,
        "Regular",
        "muted-foreground",
        varMap,
        "Ready Description",
        sansFamily,
      ),
    );
    inner.appendChild(ready);

    var cta = btns.buttonInstance("Default", "Default", "Get started");
    if (cta) {
      try {
        cta.primaryAxisSizingMode = "FIXED";
        cta.resize(312, cta.height);
      } catch (e) {
        /* keep the natural width */
      }
      inner.appendChild(cta);
    }

    return card;
  }

  function buildButtonDocsPage(): FrameNode {
    var page = createDocPage(kit, {
      breadcrumb: "Button",
      title: "Buttons",
      description:
        "A button is an interactive element that triggers an action.",
      preview: btns.buttonPreview("Default", "Default", {
        label: "Button",
      }),
    });

    page.appendChild(docSeparator(kit));

    // Overview.
    var tileSmall = 357.33;
    var tileTiny = 262;
    var sizes = docGrid([
      docRow([
        docTile(kit, "Large", btns.buttonPreview("Default", "Lg"), tileSmall),
        docTile(
          kit,
          "Medium",
          btns.buttonPreview("Default", "Default"),
          tileSmall,
        ),
        docTile(kit, "Small", btns.buttonPreview("Default", "Sm"), tileSmall),
      ]),
    ]);
    var types = docGrid([
      docRow([
        docTile(
          kit,
          "Primary",
          btns.buttonPreview("Default", "Default"),
          tileSmall,
        ),
        docTile(
          kit,
          "Secondary",
          btns.buttonPreview("Secondary", "Default"),
          tileSmall,
        ),
        docTile(
          kit,
          "Outline",
          btns.buttonPreview("Outline", "Default"),
          tileSmall,
        ),
      ]),
      docRow([
        docTile(
          kit,
          "Ghost",
          btns.buttonPreview("Ghost", "Default"),
          tileSmall,
        ),
        docTile(
          kit,
          "Destructive",
          btns.buttonPreview("Destructive", "Default"),
          tileSmall,
        ),
        docTile(kit, "Link", btns.buttonPreview("Link", "Default"), tileSmall),
      ]),
    ]);
    var labels = docGrid([
      docRow([
        docTile(
          kit,
          "Text",
          btns.buttonPreview("Default", "Default"),
          tileTiny,
        ),
        docTile(
          kit,
          "Left icon + text",
          btns.buttonPreview("Default", "Default", { leftIcon: true }),
          tileTiny,
        ),
        docTile(
          kit,
          "Right icon + text",
          btns.buttonPreview("Default", "Default", { rightIcon: true }),
          tileTiny,
        ),
        docTile(
          kit,
          "Icon",
          btns.buttonPreview("Default", "Default", { iconOnly: true }),
          tileTiny,
        ),
      ]),
    ]);
    var statesHead = makeFrame("States", "VERTICAL", 16);
    statesHead.fills = [];
    statesHead.appendChild(
      makeTokenText(
        "States",
        14,
        sansMediumStyle,
        "foreground",
        varMap,
        "States",
        sansMediumFamily,
      ),
    );
    statesHead.appendChild(
      docGrid([
        docRow([
          docTile(
            kit,
            "Active",
            btns.buttonPreview("Default", "Default"),
            tileSmall,
          ),
          docTile(
            kit,
            "Hover",
            btns.buttonPreview("Default", "Default", { hover: true }),
            tileSmall,
          ),
          docTile(
            kit,
            "Disabled",
            btns.buttonPreview("Default", "Default", { disabled: true }),
            tileSmall,
          ),
        ]),
      ]),
    );
    var overviewGroups = makeFrame("Groups", "VERTICAL", 48);
    overviewGroups.fills = [];
    stretchX(overviewGroups);
    overviewGroups.appendChild(docGroup(kit, "Sizes", sizes));
    overviewGroups.appendChild(docGroup(kit, "Types", types));
    overviewGroups.appendChild(docGroup(kit, "Label Types", labels));
    overviewGroups.appendChild(docGroup(kit, "Interactions", statesHead));
    page.appendChild(docSection(kit, "Overview", null, [overviewGroups]));

    page.appendChild(docSeparator(kit));

    // Example · a real Button instance inside the phone mockup.
    page.appendChild(docSection(kit, "Example", null, [docExampleCard()]));

    // On surfaces.
    var surfacePrimary = makeFrame("Surface · Primary", "HORIZONTAL", 0);
    surfacePrimary.resize(tileSmall, tileSmall);
    surfacePrimary.primaryAxisSizingMode = "FIXED";
    surfacePrimary.counterAxisSizingMode = "FIXED";
    surfacePrimary.primaryAxisAlignItems = "CENTER";
    surfacePrimary.counterAxisAlignItems = "CENTER";
    surfacePrimary.cornerRadius = 24;
    surfacePrimary.fills = tokenPaint("primary", varMap);
    surfacePrimary.appendChild(btns.buttonPreview("Secondary", "Default"));

    var surfaceSecondary = makeFrame("Surface · Secondary", "HORIZONTAL", 0);
    surfaceSecondary.resize(tileSmall, tileSmall);
    surfaceSecondary.primaryAxisSizingMode = "FIXED";
    surfaceSecondary.counterAxisSizingMode = "FIXED";
    surfaceSecondary.primaryAxisAlignItems = "CENTER";
    surfaceSecondary.counterAxisAlignItems = "CENTER";
    surfaceSecondary.cornerRadius = 24;
    surfaceSecondary.fills = tokenPaint("secondary", varMap);
    surfaceSecondary.appendChild(btns.buttonPreview("Default", "Default"));

    var surfaceMuted = makeFrame("Surface · Muted", "HORIZONTAL", 0);
    surfaceMuted.resize(tileSmall, tileSmall);
    surfaceMuted.primaryAxisSizingMode = "FIXED";
    surfaceMuted.counterAxisSizingMode = "FIXED";
    surfaceMuted.primaryAxisAlignItems = "CENTER";
    surfaceMuted.counterAxisAlignItems = "CENTER";
    surfaceMuted.cornerRadius = 24;
    surfaceMuted.fills = tokenPaint("muted", varMap);
    surfaceMuted.appendChild(btns.buttonPreview("Outline", "Default"));

    var surfaces = makeFrame("Surfaces", "HORIZONTAL", 24);
    surfaces.fills = [];
    stretchX(surfaces);
    surfaces.appendChild(surfacePrimary);
    surfaces.appendChild(surfaceSecondary);
    surfaces.appendChild(surfaceMuted);
    page.appendChild(
      docSection(
        kit,
        "On surfaces",
        "The same button adapts to the surface it sits on.",
        [surfaces],
      ),
    );

    page.appendChild(docSeparator(kit));

    // Specs.
    var specs = makeFrame("Specs", "VERTICAL", 0);
    stretchX(specs);
    specs.fills = [];
    specs.appendChild(docSeparator(kit));
    var specRows: Array<{ label: string; values: string[] }> = [
      { label: "Sizes", values: ["Large", "Medium", "Small", "Icon"] },
      {
        label: "Variants",
        values: [
          "Primary",
          "Secondary",
          "Outline",
          "Ghost",
          "Destructive",
          "Link",
        ],
      },
      { label: "State", values: ["Rest", "Hover", "Disabled"] },
      {
        label: "Label Type",
        values: ["Text", "Left icon + Text", "Right icon + Text", "Icon"],
      },
      { label: "Text Value", values: ["Button (default text)"] },
      { label: "Icon", values: ["True", "False"] },
    ];
    for (var sri = 0; sri < specRows.length; sri++) {
      specs.appendChild(
        docSpecRow(kit, specRows[sri].label, specRows[sri].values),
      );
      specs.appendChild(docSeparator(kit));
    }
    page.appendChild(docSection(kit, "Specs", null, [specs]));

    applyDocLineHeights(page);
    return page;
  }
  return buildButtonDocsPage();
}
