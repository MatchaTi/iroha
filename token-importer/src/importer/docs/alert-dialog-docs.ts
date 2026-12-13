// Alert Dialog documentation generated from native Button instances.
// Mirrors web/src/pages/designs/component-docs/alert-dialog.tsx exactly:
// the tiles show the closed trigger, and the open state uses the same static
// panel mock the website uses for documentation.

import { fade, solid, tintPaint, tokenHex, tokenPaint } from "../../lib/color";
import { makeIcon } from "../../lib/icons";
import { makeFrame } from "../../lib/nodes";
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

interface OpenPanelConfig {
  destructive?: boolean;
  title: string;
  description: string;
  cancelLabel: string;
  confirmLabel: string;
}

export function createAlertDialogDocsPage(kit: UiKit): FrameNode {
  var varMap = kit.varMap;
  var sansFamily = kit.sansFamily;
  var sansMediumFamily = kit.sansMediumFamily;
  var sansMediumStyle = kit.sansMediumStyle;
  var btns = createButtonElements(kit);

  function trigger(variant: string, label: string, icon?: string): SceneNode {
    return btns.buttonPreview(variant, "Default", {
      label: label,
      leftIcon: Boolean(icon),
      icon: icon,
    });
  }

  /**
   * Static stand-in for the open dialog used by the website's "Open state"
   * tiles (`DocDialogPanel`): 16px padding, 24px radius, 16px title, and
   * small footer buttons.
   */
  function openPanel(width: number, config: OpenPanelConfig): FrameNode {
    var panel = makeFrame("Doc Dialog Panel", "VERTICAL", 16, 16);
    panel.resize(width, 1);
    panel.primaryAxisSizingMode = "AUTO";
    panel.counterAxisSizingMode = "FIXED";
    panel.cornerRadius = 24;
    panel.fills = tokenPaint("popover", varMap);
    panel.strokes = fade(solid(tokenHex("foreground", "#0a0a0a")), 0.05);
    panel.strokeWeight = 1;
    panel.strokeAlign = "INSIDE";
    panel.effects = makeShadows(kit.shadow, 1.4);

    var header = makeFrame("Header", "VERTICAL", config.destructive ? 8 : 6);
    stretchX(header);
    header.counterAxisAlignItems = "CENTER";
    header.fills = [];

    if (config.destructive) {
      var media = makeFrame("Media", "HORIZONTAL", 0);
      media.resize(40, 40);
      media.primaryAxisSizingMode = "FIXED";
      media.counterAxisSizingMode = "FIXED";
      media.primaryAxisAlignItems = "CENTER";
      media.counterAxisAlignItems = "CENTER";
      media.cornerRadius = 20;
      media.fills = tintPaint("destructive", 0.1, "#e7000b", "popover");
      media.appendChild(
        makeIcon("trash-2", tokenHex("destructive", "#e7000b"), 20),
      );
      header.appendChild(media);
    }

    var title = makeTokenText(
      config.title,
      16,
      sansMediumStyle,
      "foreground",
      varMap,
      "Title",
      sansMediumFamily,
    );
    title.textAutoResize = "HEIGHT";
    title.textAlignHorizontal = "CENTER";
    title.layoutAlign = "STRETCH";
    header.appendChild(title);

    var description = makeTokenText(
      config.description,
      14,
      "Regular",
      "popover-foreground",
      varMap,
      "Description",
      sansFamily,
    );
    description.textAutoResize = "HEIGHT";
    description.textAlignHorizontal = "CENTER";
    description.layoutAlign = "STRETCH";
    header.appendChild(description);

    panel.appendChild(header);

    var footer = makeFrame("Footer", "HORIZONTAL", 8);
    stretchX(footer);
    footer.primaryAxisAlignItems = "MAX";
    footer.counterAxisAlignItems = "CENTER";
    footer.fills = [];

    var cancel = btns.buttonInstance("Outline", "Sm", config.cancelLabel);
    if (cancel) footer.appendChild(cancel);
    var confirm = btns.buttonInstance(
      config.destructive ? "Destructive" : "Default",
      "Sm",
      config.confirmLabel,
    );
    if (confirm) footer.appendChild(confirm);
    panel.appendChild(footer);

    return panel;
  }

  function docExample(): FrameNode {
    var card = makeFrame("Example", "HORIZONTAL", 0, 48, 48);
    stretchX(card);
    card.primaryAxisAlignItems = "CENTER";
    card.counterAxisAlignItems = "CENTER";
    card.cornerRadius = 32;
    card.fills = tokenPaint("secondary", varMap);
    card.clipsContent = true;

    var surface = makeFrame("Danger Zone", "VERTICAL", 0);
    surface.resize(512, 1);
    surface.primaryAxisSizingMode = "AUTO";
    surface.counterAxisSizingMode = "FIXED";
    surface.paddingLeft = surface.paddingRight = 24;
    surface.paddingTop = surface.paddingBottom = 24;
    surface.cornerRadius = 24;
    surface.fills = tokenPaint("background", varMap);
    surface.effects = makeShadows(kit.shadow, 1.4);
    card.appendChild(surface);

    var head = makeFrame("Header", "VERTICAL", 4);
    stretchX(head);
    head.fills = [];
    head.appendChild(
      makeTokenText(
        "Danger zone",
        16,
        sansMediumStyle,
        "foreground",
        varMap,
        "Title",
        sansMediumFamily,
      ),
    );
    head.appendChild(
      makeTokenText(
        "Irreversible actions live here.",
        14,
        "Regular",
        "foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    surface.appendChild(head);

    var sepWrap = makeFrame("Separator Wrap", "VERTICAL", 0);
    stretchX(sepWrap);
    sepWrap.paddingTop = sepWrap.paddingBottom = 20;
    sepWrap.fills = [];
    var sep = figma.createRectangle();
    sep.name = "Separator";
    sep.resize(100, 1);
    sep.layoutAlign = "STRETCH";
    sep.fills = tokenPaint("border", varMap);
    sepWrap.appendChild(sep);
    surface.appendChild(sepWrap);

    var row = makeFrame("Row", "HORIZONTAL", 16);
    stretchX(row);
    row.counterAxisAlignItems = "CENTER";
    row.fills = [];

    var copy = makeFrame("Copy", "VERTICAL", 4);
    copy.primaryAxisSizingMode = "AUTO";
    copy.counterAxisSizingMode = "FIXED";
    copy.layoutGrow = 1;
    copy.fills = [];

    var rowTitle = makeTokenText(
      "Delete workspace",
      14,
      sansMediumStyle,
      "foreground",
      varMap,
      "Title",
      sansMediumFamily,
    );
    rowTitle.textAutoResize = "HEIGHT";
    rowTitle.layoutAlign = "STRETCH";
    copy.appendChild(rowTitle);

    var rowDescription = makeTokenText(
      "Remove the workspace and every project inside it.",
      14,
      "Regular",
      "foreground",
      varMap,
      "Description",
      sansFamily,
    );
    rowDescription.textAutoResize = "HEIGHT";
    rowDescription.layoutAlign = "STRETCH";
    copy.appendChild(rowDescription);
    row.appendChild(copy);

    var deleteButton = btns.buttonInstance("Destructive", "Sm", "Delete");
    if (deleteButton) {
      deleteButton.name = "Delete Workspace";
      row.appendChild(deleteButton);
    }
    surface.appendChild(row);

    return card;
  }

  function buildAlertDialogDocsPage(): FrameNode {
    var page = createDocPage(kit, {
      breadcrumb: "Alert Dialog",
      title: "Alert Dialogs",
      description:
        "An alert dialog interrupts the user to confirm a critical action.",
      // The website hero shows the closed Delete trigger in a 192px card.
      preview: trigger("Default", "Delete"),
    });

    page.appendChild(docSeparator(kit));

    var tileSmall = 357.33;
    var tileInnerSmall = tileSmall - 48;

    var types = docGrid([
      docRow([
        docTile(kit, "Default", trigger("Outline", "Show alert"), tileSmall),
        docTile(
          kit,
          "Destructive",
          trigger("Destructive", "Delete", "trash-2"),
          tileSmall,
        ),
      ]),
    ]);

    var composition = docGrid([
      docRow([
        docTile(kit, "With media", trigger("Outline", "With media"), tileSmall),
        docTile(kit, "Text only", trigger("Outline", "Text only"), tileSmall),
        docTile(kit, "Compact size", trigger("Outline", "Compact"), tileSmall),
      ]),
    ]);

    var openStates = docGrid([
      docRow([
        docTile(
          kit,
          "Open",
          openPanel(tileInnerSmall, {
            title: "Save changes?",
            description: "Your edits will be visible to everyone.",
            cancelLabel: "Cancel",
            confirmLabel: "Save",
          }),
          tileSmall,
        ),
        docTile(
          kit,
          "Open destructive",
          openPanel(tileInnerSmall, {
            destructive: true,
            title: "Delete project?",
            description: "This permanently removes the project.",
            cancelLabel: "Cancel",
            confirmLabel: "Delete",
          }),
          tileSmall,
        ),
      ]),
    ]);

    var overviewGroups = makeFrame("Groups", "VERTICAL", 48);
    overviewGroups.fills = [];
    stretchX(overviewGroups);
    overviewGroups.appendChild(docGroup(kit, "Types", types));
    overviewGroups.appendChild(docGroup(kit, "Composition", composition));
    overviewGroups.appendChild(docGroup(kit, "Open state", openStates));
    page.appendChild(docSection(kit, "Overview", null, [overviewGroups]));

    page.appendChild(docSeparator(kit));
    page.appendChild(docSection(kit, "Example", null, [docExample()]));
    page.appendChild(docSeparator(kit));

    var specs = makeFrame("Specs", "VERTICAL", 0);
    stretchX(specs);
    specs.fills = [];
    specs.appendChild(docSeparator(kit));
    var specRows: Array<{ label: string; values: string[] }> = [
      { label: "Types", values: ["Default", "Destructive"] },
      {
        label: "Anatomy",
        values: [
          "Overlay",
          "Content",
          "Header",
          "Title",
          "Description",
          "Footer",
        ],
      },
      { label: "Actions", values: ["Cancel + Confirm", "Confirm only"] },
      { label: "Media", values: ["True", "False"] },
      { label: "Size", values: ["Default", "Small"] },
      { label: "State", values: ["Closed", "Open"] },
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

  return buildAlertDialogDocsPage();
}
